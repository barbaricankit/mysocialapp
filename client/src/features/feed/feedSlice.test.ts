import { makeStore } from 'app/store'
import { http } from 'lib/http'
import { loggedInState } from 'test/loggedInState'
import { makePost } from 'test/makePost'
import {
  addNewFeed,
  fetchFeed,
  togglePostLike,
  updateCommentCountInFeeds,
} from './feedSlice'
import { userClickedLogOut, userUpdated } from 'features/old/auth/authSlice'

jest.mock('lib/http', () => ({ ...jest.requireActual('lib/http'), http: { get: jest.fn(), post: jest.fn() } }))
const get = http.get as jest.Mock

const storeWithFeed = (feeds = [makePost()]) =>
  makeStore({ ...loggedInState(), feed: { feeds, status: 'success', error: '' } })

describe('feed slice: fetchFeed', () => {
  afterEach(() => jest.resetAllMocks())

  test('requests /feeds with the auth header and is loading meanwhile', () => {
    get.mockReturnValue(new Promise(() => {}))
    const store = makeStore(loggedInState())

    store.dispatch(fetchFeed())

    expect(get).toHaveBeenCalledWith('/feeds', { headers: { Authorization: 'Bearer t0k3n' } })
    expect(store.getState().feed.status).toBe('loading')
  })

  test('stores the posts when the server reports success', async () => {
    const posts = [makePost({ _id: 'p1' }), makePost({ _id: 'p2' })]
    get.mockResolvedValue({ data: { success: true, feeds: posts } })
    const store = makeStore(loggedInState())

    await store.dispatch(fetchFeed())

    expect(store.getState().feed.status).toBe('success')
    expect(store.getState().feed.feeds).toEqual(posts)
  })

  test('is an error when the server answers success: false', async () => {
    get.mockResolvedValue({ data: { success: false } })
    const store = makeStore(loggedInState())

    await store.dispatch(fetchFeed())

    expect(store.getState().feed.status).toBe('error')
    expect(store.getState().feed.error).not.toBe('')
  })

  test('is an error with the server message when the request fails', async () => {
    get.mockRejectedValue({ isAxiosError: true, response: { status: 500, data: { message: 'Server down' } } })
    const store = makeStore(loggedInState())

    await store.dispatch(fetchFeed())

    expect(store.getState().feed.status).toBe('error')
    expect(store.getState().feed.error).toBe('Server down')
  })
})

// Old screens still dispatch these (see docs/REDESIGN_PLAN.md, Phase 3 Q2).
describe('feed slice: reducers kept for old screens', () => {
  test('addNewFeed puts a new post first and ignores one already in the feed', () => {
    const store = storeWithFeed([makePost({ _id: 'p1' })])

    store.dispatch(addNewFeed({ feed: makePost({ _id: 'p2' }) }))
    store.dispatch(addNewFeed({ feed: makePost({ _id: 'p2' }) }))

    expect(store.getState().feed.feeds.map((p) => p._id)).toEqual(['p2', 'p1'])
  })

  test('updateCommentCountInFeeds adds one to that post only', () => {
    const store = storeWithFeed([makePost({ _id: 'p1', comments: 2 }), makePost({ _id: 'p2', comments: 0 })])

    store.dispatch(updateCommentCountInFeeds({ postId: 'p1' }))

    expect(store.getState().feed.feeds.map((p) => p.comments)).toEqual([3, 0])
  })

  test("userUpdated (a saved profile) renames that user's posts only", () => {
    const other = { _id: 'u3', username: 'rohit', fullname: 'Rohit Sharma' }
    const store = storeWithFeed([makePost({ _id: 'p1' }), makePost({ _id: 'p2', user: other })])

    store.dispatch(userUpdated({ user: { _id: 'u2', username: 'virat', fullname: 'King Kohli' } }))

    expect(store.getState().feed.feeds.map((p) => p.user.fullname)).toEqual(['King Kohli', 'Rohit Sharma'])
  })
})

describe('feed slice: togglePostLike', () => {
  test("adds the user's like, and a second toggle removes it", () => {
    const store = storeWithFeed([makePost({ likes: ['u9'] })])
    const likes = () => store.getState().feed.feeds[0].likes

    store.dispatch(togglePostLike({ postId: 'p1', userId: 'u1' }))
    expect(likes()).toEqual(['u9', 'u1'])

    store.dispatch(togglePostLike({ postId: 'p1', userId: 'u1' }))
    expect(likes()).toEqual(['u9'])
  })
})

describe('feed slice: refresh and log out (Phase 6 CR3)', () => {
  test('a refresh keeps the loaded posts and success status while waiting, and when it fails', async () => {
    const feeds = [makePost()] // one object: two makePost() calls can differ in createdAt by a millisecond
    const store = storeWithFeed(feeds)
    get.mockRejectedValue({ isAxiosError: true, response: { status: 500, data: { message: 'Server down' } } })

    const request = store.dispatch(fetchFeed())
    expect(store.getState().feed.status).toBe('success')
    await request

    expect(store.getState().feed).toMatchObject({ status: 'success', feeds })
  })

  test('userClickedLogOut empties it, so the next user never sees this feed', () => {
    const store = storeWithFeed([makePost()])

    store.dispatch(userClickedLogOut())

    expect(store.getState().feed).toEqual(makeStore().getState().feed)
  })
})
