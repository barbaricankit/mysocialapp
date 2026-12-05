import { userClickedLogOut } from 'features/old/auth/authSlice'
import { makeStore, RootState } from 'app/store'
import { http } from 'lib/http'
import { loggedInState } from 'test/loggedInState'
import { makeComment } from 'test/makeComment'
import { makePost } from 'test/makePost'
import { addComment, fetchComments, fetchPost, toggleCommentLike, togglePostLike } from './postSlice'

jest.mock('lib/http', () => ({ ...jest.requireActual('lib/http'), http: { get: jest.fn(), post: jest.fn() } }))
const get = http.get as jest.Mock
const post = http.post as jest.Mock
const auth = { headers: { Authorization: 'Bearer t0k3n' } }
const serverDown = { isAxiosError: true, response: { status: 500, data: { message: 'Server down' } } }

// A store where post p1 is open on the detail page, with the given comments.
const storeWithPost = (comments = [makeComment({ _id: 'c1' }), makeComment({ _id: 'c2' })]) => {
  const initial = makeStore().getState().post
  const postState: RootState['post'] = {
    ...initial,
    post: makePost({ comments: comments.length }),
    status: 'success',
    comments,
    commentsStatus: 'success',
  }
  return makeStore({ ...loggedInState(), post: postState })
}

describe('post slice: fetchPost', () => {
  afterEach(() => jest.resetAllMocks())

  test('requests /posts/<id> with the auth header and is loading meanwhile', () => {
    get.mockReturnValue(new Promise(() => {}))
    const store = makeStore(loggedInState())

    store.dispatch(fetchPost('p1'))

    expect(get).toHaveBeenCalledWith('/posts/p1', auth)
    expect(store.getState().post.status).toBe('loading')
  })

  test('stores the post when the server reports success', async () => {
    const p1 = makePost()
    get.mockResolvedValue({ data: { success: true, post: p1 } })
    const store = makeStore(loggedInState())

    await store.dispatch(fetchPost('p1'))

    expect(store.getState().post.status).toBe('success')
    expect(store.getState().post.post).toEqual(p1)
  })

  test('is an error when the server answers success: false', async () => {
    get.mockResolvedValue({ data: { success: false } })
    const store = makeStore(loggedInState())

    await store.dispatch(fetchPost('p1'))

    expect(store.getState().post.status).toBe('error')
    expect(store.getState().post.error).not.toBe('')
  })

  test('is an error with the server message when the request fails', async () => {
    get.mockRejectedValue(serverDown)
    const store = makeStore(loggedInState())

    await store.dispatch(fetchPost('p1'))

    expect(store.getState().post.status).toBe('error')
    expect(store.getState().post.error).toBe('Server down')
  })
})

describe('post slice: fetchComments', () => {
  afterEach(() => jest.resetAllMocks())

  test('requests /comment/<postId> and replaces the comments, in server order', async () => {
    const comments = [makeComment({ _id: 'c9' }), makeComment({ _id: 'c8' })]
    get.mockResolvedValue({ data: { success: true, comments } })
    const store = storeWithPost()

    await store.dispatch(fetchComments('p1'))

    expect(get).toHaveBeenCalledWith('/comment/p1', auth)
    expect(store.getState().post.commentsStatus).toBe('success')
    expect(store.getState().post.comments.map(({ _id }) => _id)).toEqual(['c9', 'c8'])
  })

  test('is an error when the request fails', async () => {
    get.mockRejectedValue(serverDown)
    const store = makeStore(loggedInState())

    await store.dispatch(fetchComments('p1'))

    expect(store.getState().post.commentsStatus).toBe('error')
    expect(store.getState().post.commentsError).toBe('Server down')
  })
})

describe('post slice: addComment', () => {
  afterEach(() => jest.resetAllMocks())

  test('posts the text, puts the new comment first and counts it on the open post', async () => {
    const created = makeComment({ _id: 'c3', description: 'Nice' })
    // The server sends the new comment under the key `comments` (singular object).
    post.mockResolvedValue({ data: { success: true, comments: created } })
    const store = storeWithPost()

    await store.dispatch(addComment({ postId: 'p1', description: 'Nice' }))

    expect(post).toHaveBeenCalledWith('/comment/p1', { description: 'Nice' }, auth)
    expect(store.getState().post.comments.map(({ _id }) => _id)).toEqual(['c3', 'c1', 'c2'])
    expect(store.getState().post.post?.comments).toBe(3)
  })

  test('changes nothing when the request fails', async () => {
    post.mockRejectedValue(serverDown)
    const store = storeWithPost()

    await store.dispatch(addComment({ postId: 'p1', description: 'Nice' }))

    expect(store.getState().post.comments.map(({ _id }) => _id)).toEqual(['c1', 'c2'])
    expect(store.getState().post.post?.comments).toBe(2)
  })
})

describe('post slice: likes', () => {
  test('toggleCommentLike adds the user to the comment, and a second call removes them', () => {
    const store = storeWithPost()

    store.dispatch(toggleCommentLike({ commentId: 'c2', userId: 'u1' }))
    expect(store.getState().post.comments[1].likes).toEqual(['u1'])
    expect(store.getState().post.comments[0].likes).toEqual([])

    store.dispatch(toggleCommentLike({ commentId: 'c2', userId: 'u1' }))
    expect(store.getState().post.comments[1].likes).toEqual([])
  })

  test('togglePostLike adds the user to the open post, and a second call removes them', () => {
    const store = storeWithPost()

    store.dispatch(togglePostLike({ postId: 'p1', userId: 'u1' }))
    expect(store.getState().post.post?.likes).toEqual(['u1'])

    store.dispatch(togglePostLike({ postId: 'p1', userId: 'u1' }))
    expect(store.getState().post.post?.likes).toEqual([])
  })
})

describe('post slice: log out (Phase 6 CR3)', () => {
  test('userClickedLogOut empties it', () => {
    const store = storeWithPost()

    store.dispatch(userClickedLogOut())

    expect(store.getState().post).toEqual(makeStore().getState().post)
  })
})
