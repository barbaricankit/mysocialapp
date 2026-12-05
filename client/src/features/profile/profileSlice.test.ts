import { makeStore } from 'app/store'
import { userClickedLogOut, userUpdated } from 'features/old/auth/authSlice'
import { http } from 'lib/http'
import { loggedInState } from 'test/loggedInState'
import { makePost } from 'test/makePost'
import type { ProfileUser } from 'types/user'
import {
  fetchBookmarks,
  fetchMyProfile,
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

describe('profile slice: fetchMyProfile, kept between visits (T31.7, Phase 6 CR3)', () => {
  const ankit: ProfileUser = { _id: 'u1', username: 'ankit', fullname: 'Ankit Singhania', followers: [], following: [] }

  test('first load: loading, then `mine` holds your user and posts', async () => {
    const posts = [makePost({ _id: 'p1' })]
    get.mockResolvedValue({ data: { success: true, user: ankit, posts } })
    const store = makeStore(loggedInState())

    const request = store.dispatch(fetchMyProfile('ankit'))
    expect(store.getState().profile.mineStatus).toBe('loading')
    await request

    expect(get).toHaveBeenCalledWith('/profile/posts/ankit', auth)
    expect(store.getState().profile).toMatchObject({ mineStatus: 'success', mine: { user: ankit, posts } })
  })

  test('a refresh keeps `mine` and its success status while waiting, and a failed refresh keeps both', async () => {
    const mine = { user: ankit, posts: [makePost({ _id: 'p1' })] }
    const store = makeStore({ ...loggedInState(), profile: { ...makeStore().getState().profile, mine, mineStatus: 'success' } })
    get.mockRejectedValue(serverDown)

    const request = store.dispatch(fetchMyProfile('ankit'))
    expect(store.getState().profile).toMatchObject({ mine, mineStatus: 'success' })
    await request

    expect(store.getState().profile).toMatchObject({ mine, mineStatus: 'success' })
  })

  test('a first load that fails is an error', async () => {
    get.mockRejectedValue(serverDown)
    const store = makeStore(loggedInState())

    await store.dispatch(fetchMyProfile('ankit'))

    expect(store.getState().profile).toMatchObject({ mine: null, mineStatus: 'error', mineError: 'Server down' })
  })

  test('likes, comment counts and renames reach your stored posts too', () => {
    const mine = { user: ankit, posts: [makePost({ _id: 'p1', user: ankit })] }
    const store = makeStore({ ...loggedInState(), profile: { ...makeStore().getState().profile, mine, mineStatus: 'success' } })

    store.dispatch(togglePostLike({ postId: 'p1', userId: 'u9' }))
    store.dispatch(incrementCommentCount({ postId: 'p1' }))
    store.dispatch(userUpdated({ user: { _id: 'u1', username: 'ankit', fullname: 'Mary Smith', bio: 'Hi' } }))

    const kept = store.getState().profile.mine
    expect(kept?.posts[0]).toMatchObject({ likes: ['u9'], comments: 1, user: { fullname: 'Mary Smith' } })
    expect(kept?.user).toMatchObject({ fullname: 'Mary Smith', bio: 'Hi' })
  })
})

describe('profile slice: bookmarks refresh (T31.8, Phase 6 CR3)', () => {
  test('a refresh keeps the loaded bookmarks and status, even when it fails', async () => {
    const bookmarks = [makePost({ _id: 'p9' })]
    const store = makeStore({
      ...loggedInState(),
      profile: { ...makeStore().getState().profile, bookmarks, bookmarksStatus: 'success' },
    })
    get.mockRejectedValue(serverDown)

    const request = store.dispatch(fetchBookmarks())
    expect(store.getState().profile.bookmarksStatus).toBe('success')
    await request

    expect(store.getState().profile).toMatchObject({ bookmarks, bookmarksStatus: 'success' })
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
