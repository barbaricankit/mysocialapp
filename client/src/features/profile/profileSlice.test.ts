import { makeStore } from 'app/store'
import { userClickedLogOut, userUpdated } from 'features/old/auth/authSlice'
import { http } from 'lib/http'
import { loggedInState } from 'test/loggedInState'
import { makePost } from 'test/makePost'
import type { ProfileUser } from 'types/user'
import {
  fetchBookmarks,
  fetchProfile,
  incrementCommentCount,
  toggleFollower,
  togglePostLike,
} from './profileSlice'

const auth = { headers: { Authorization: 'Bearer t0k3n' } }
const bob: ProfileUser = { _id: 'u2', username: 'bob', fullname: 'Bob Jones', followers: ['u7'], following: [] }
const serverDown = { isAxiosError: true, response: { status: 500, data: { message: 'Server down' } } }

let get: jest.SpyInstance
beforeEach(() => {
  get = jest.spyOn(http, 'get')
})
afterEach(() => jest.restoreAllMocks())

const loadedStore = () =>
  makeStore({
    ...loggedInState(),
    profile: {
      ...makeStore().getState().profile,
      user: bob,
      posts: [makePost({ _id: 'p1' }), makePost({ _id: 'p2' })],
      bookmarks: [makePost({ _id: 'p1' }), makePost({ _id: 'p3' })],
    },
  })

describe('profile slice: fetchProfile (T31.1)', () => {
  test('requests /profile/posts/:username with the auth header, and is loading with nothing shown meanwhile', () => {
    get.mockReturnValue(new Promise(() => {}))
    const store = loadedStore()

    store.dispatch(fetchProfile('bob'))

    expect(get).toHaveBeenCalledWith('/profile/posts/bob', auth)
    expect(store.getState().profile).toMatchObject({ status: 'loading', user: null, posts: [] })
  })

  test('stores the user and posts on success', async () => {
    const posts = [makePost()]
    get.mockResolvedValue({ data: { success: true, user: bob, posts } })
    const store = makeStore(loggedInState())

    await store.dispatch(fetchProfile('bob'))

    expect(store.getState().profile).toMatchObject({ status: 'success', user: bob, posts })
  })

  test.each([
    ['the server answers success: false', () => get.mockResolvedValue({ data: { success: false } })],
    ['the request fails', () => get.mockRejectedValue(serverDown)],
  ])('is an error when %s', async (_, arrange) => {
    arrange()
    const store = makeStore(loggedInState())

    await store.dispatch(fetchProfile('bob'))

    expect(store.getState().profile.status).toBe('error')
    expect(store.getState().profile.error).not.toBe('')
  })
})

describe('profile slice: fetchBookmarks (T31.2)', () => {
  test('requests /bookmarks with the auth header and is loading meanwhile', () => {
    get.mockReturnValue(new Promise(() => {}))
    const store = makeStore(loggedInState())

    store.dispatch(fetchBookmarks())

    expect(get).toHaveBeenCalledWith('/bookmarks', auth)
    expect(store.getState().profile.bookmarksStatus).toBe('loading')
  })

  test('stores the posts on success', async () => {
    const posts = [makePost()]
    get.mockResolvedValue({ data: { success: true, posts } })
    const store = makeStore(loggedInState())

    await store.dispatch(fetchBookmarks())

    expect(store.getState().profile).toMatchObject({ bookmarksStatus: 'success', bookmarks: posts })
  })

  test.each([
    ['the server answers success: false', () => get.mockResolvedValue({ data: { success: false } })],
    ['the request fails', () => get.mockRejectedValue(serverDown)],
  ])('is an error when %s', async (_, arrange) => {
    arrange()
    const store = makeStore(loggedInState())

    await store.dispatch(fetchBookmarks())

    expect(store.getState().profile.bookmarksStatus).toBe('error')
    expect(store.getState().profile.bookmarksError).not.toBe('')
  })
})

describe('profile slice: keeping posts in step (T31.3)', () => {
  test('togglePostLike toggles the like on that post in both lists, and ignores unknown ids', () => {
    const store = loadedStore()

    store.dispatch(togglePostLike({ postId: 'p1', userId: 'u1' }))
    store.dispatch(togglePostLike({ postId: 'nope', userId: 'u1' }))

    const { posts, bookmarks } = store.getState().profile
    expect(posts.map((p) => p.likes)).toEqual([['u1'], []])
    expect(bookmarks.map((p) => p.likes)).toEqual([['u1'], []])
  })

  test('incrementCommentCount adds one to that post in both lists, and ignores unknown ids', () => {
    const store = loadedStore()

    store.dispatch(incrementCommentCount({ postId: 'p1' }))
    store.dispatch(incrementCommentCount({ postId: 'nope' }))

    const { posts, bookmarks } = store.getState().profile
    expect(posts.map((p) => p.comments)).toEqual([1, 0])
    expect(bookmarks.map((p) => p.comments)).toEqual([1, 0])
  })
})

describe('profile slice: toggleFollower (T31.4)', () => {
  test('adds, then removes, the follower on the profile being viewed', () => {
    const store = loadedStore()

    store.dispatch(toggleFollower({ profileId: 'u2', userId: 'u1' }))
    expect(store.getState().profile.user?.followers).toEqual(['u7', 'u1'])

    store.dispatch(toggleFollower({ profileId: 'u2', userId: 'u1' }))
    expect(store.getState().profile.user?.followers).toEqual(['u7'])
  })

  test('ignores a different profile', () => {
    const store = loadedStore()

    store.dispatch(toggleFollower({ profileId: 'u9', userId: 'u1' }))

    expect(store.getState().profile.user?.followers).toEqual(['u7'])
  })
})

describe('profile slice: userUpdated (T31.5)', () => {
  test("renames the author on that user's posts only, and on the open profile when it is theirs", () => {
    const store = loadedStore() // posts by u2 (makePost's author)
    const renamed = { _id: 'u2', username: 'bob', fullname: 'Robert Jones', firstname: 'Robert', lastname: 'Jones' }

    store.dispatch(userUpdated({ user: renamed }))

    const { user, posts, bookmarks } = store.getState().profile
    expect(user?.fullname).toBe('Robert Jones')
    expect(posts.map((p) => p.user.fullname)).toEqual(['Robert Jones', 'Robert Jones'])
    expect(bookmarks.map((p) => p.user.fullname)).toEqual(['Robert Jones', 'Robert Jones'])
  })

  test('leaves other authors alone', () => {
    const store = loadedStore()

    store.dispatch(userUpdated({ user: { _id: 'u9', username: 'x', fullname: 'X Y' } }))

    expect(store.getState().profile.posts.map((p) => p.user.fullname)).toEqual(['Virat Kohli', 'Virat Kohli'])
  })
})

describe('profile slice: log out (T31.6)', () => {
  test('userClickedLogOut empties it', () => {
    const store = loadedStore()

    store.dispatch(userClickedLogOut())

    expect(store.getState().profile).toEqual(makeStore().getState().profile)
  })
})
