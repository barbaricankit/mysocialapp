import { act, fireEvent, screen, waitFor, within } from '@testing-library/react'
import { Route, Routes } from 'react-router-dom'
import { makeStore, RootState } from 'app/store'
import { http } from 'lib/http'
import { loggedInState } from 'test/loggedInState'
import { makeComment } from 'test/makeComment'
import { makePost } from 'test/makePost'
import { renderWithProviders } from 'test/renderWithProviders'
import type { Comment } from 'types/comment'
import type { Post } from 'types/post'
import { PostDetail } from './PostDetail'

jest.mock('lib/http', () => ({ ...jest.requireActual('lib/http'), http: { get: jest.fn(), post: jest.fn() } }))
const get = http.get as jest.Mock
const post = http.post as jest.Mock
const auth = { headers: { Authorization: 'Bearer t0k3n' } }
const serverDown = { isAxiosError: true, response: { status: 500, data: { message: 'Server down' } } }

type Reply<T> = () => Promise<T>
const ok = <T,>(data: T): Reply<{ data: T }> => () => Promise.resolve({ data })
const fails: Reply<never> = () => Promise.reject(serverDown)
const pending: Reply<never> = () => new Promise(() => {})

// Answers GET /posts/<id> and GET /comment/<id> separately, as the page loads both.
const serve = ({
  postReply = ok({ success: true, post: makePost() }) as Reply<unknown>,
  commentsReply = ok({ success: true, comments: [] as Comment[] }) as Reply<unknown>,
} = {}) => get.mockImplementation((url: string) => (url.startsWith('/comment/') ? commentsReply() : postReply()))

// Where the open post already sits in the store, if anywhere (the page looks there before fetching).
type Source = { inFeed?: Post; inProfile?: Post }

const renderDetail = ({ inFeed, inProfile }: Source = { inFeed: makePost() }) => {
  const initial = makeStore().getState()
  const state: Partial<RootState> = {
    ...loggedInState(),
    feed: { feeds: inFeed ? [inFeed] : [], status: inFeed ? 'success' : 'idle', error: '' },
    profile: { ...initial.profile, posts: (inProfile ? [inProfile] : []) as never[] },
  }
  return renderWithProviders(
    <Routes>
      <Route path=":username/status/:id" element={<PostDetail />} />
    </Routes>,
    { route: '/virat/status/p1', preloadedState: state },
  )
}

const postRequests = () => get.mock.calls.filter(([url]) => url === '/posts/p1')
const commentRequests = () => get.mock.calls.filter(([url]) => url === '/comment/p1')
const commentsSection = () => screen.getByRole('region', { name: 'Comments' })
const likeButton = () => screen.getByRole('button', { name: 'Like' })
const LIKED_CHIP = 'You liked this post'

afterEach(() => jest.resetAllMocks())

describe('Post detail: finding the post', () => {
  test('a post already in the feed shows at once, without fetching it', () => {
    serve()
    renderDetail({ inFeed: makePost() })

    expect(screen.getByText('What a match!')).toBeInTheDocument()
    expect(postRequests()).toHaveLength(0)
  })

  test('a post only in the profile list shows at once, without fetching it', () => {
    serve()
    renderDetail({ inProfile: makePost() })

    expect(screen.getByText('What a match!')).toBeInTheDocument()
    expect(postRequests()).toHaveLength(0)
  })

  test('a post in no list is fetched, with a loading indicator meanwhile', async () => {
    serve()
    renderDetail({})

    expect(screen.getByRole('status', { name: 'Loading' })).toBeInTheDocument()
    expect(await screen.findByText('What a match!')).toBeInTheDocument()
    expect(postRequests()).toHaveLength(1)
  })

  test('a failed fetch shows the error, and "Try again" fetches again', async () => {
    serve({ postReply: fails })
    renderDetail({})

    expect(await screen.findByText('Server down')).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Try again' }))

    await waitFor(() => expect(postRequests()).toHaveLength(2))
  })
})

describe('Post detail: content and header', () => {
  test('shows the author linking to the profile, the plain text, the time and the image', () => {
    serve()
    const attachment = { secure_url: 'https://img.example.test/s.jpg', original_filename: 'stadium' }
    renderDetail({ inFeed: makePost({ attachment }) })

    expect(screen.getByRole('link', { name: 'Virat Kohli' })).toHaveAttribute('href', '/virat')
    expect(screen.getByText('@virat')).toBeInTheDocument()
    expect(screen.getByText('What a match!').closest('a')).toBeNull()
    expect(screen.getByText('2h').tagName).toBe('TIME')
    expect(screen.getByRole('img', { name: 'stadium' })).toHaveAttribute('src', attachment.secure_url)
  })

  test('the header shows "Comments", Back and the only "More options" menu, holding Bookmark', async () => {
    serve()
    renderDetail()

    expect(screen.getByRole('heading', { name: 'Comments' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Back' })).toBeInTheDocument()
    expect(screen.getAllByRole('button', { name: 'More options' })).toHaveLength(1)

    fireEvent.click(screen.getByRole('button', { name: 'More options' }))
    expect(await screen.findByRole('menuitem', { name: 'Bookmark' })).toBeInTheDocument()
  })
})

describe('Post detail: liking and the "You liked this post" chip', () => {
  afterEach(() => jest.useRealTimers())

  const likeOnPage = () => {
    serve()
    post.mockResolvedValue({ data: { success: true } })
    renderDetail()
    fireEvent.click(likeButton())
  }

  test('liking flips the button and count, calls the API and shows the chip', () => {
    likeOnPage()

    expect(likeButton()).toHaveAttribute('aria-pressed', 'true')
    expect(likeButton()).toHaveTextContent('1')
    expect(post).toHaveBeenCalledWith('/liked/post/p1', undefined, auth)
    expect(screen.getByText(LIKED_CHIP)).toBeInTheDocument()
  })

  test('the chip hides after 3 seconds and the post stays liked', () => {
    jest.useFakeTimers()
    likeOnPage()

    act(() => {
      jest.advanceTimersByTime(3000)
    })

    expect(screen.queryByText(LIKED_CHIP)).not.toBeInTheDocument()
    expect(likeButton()).toHaveAttribute('aria-pressed', 'true')
  })

  test('unliking within 3 seconds hides the chip at once', () => {
    jest.useFakeTimers()
    likeOnPage()

    fireEvent.click(likeButton())

    expect(screen.queryByText(LIKED_CHIP)).not.toBeInTheDocument()
    expect(likeButton()).not.toHaveTextContent('1')
  })

  test('a post liked earlier opens without the chip', () => {
    serve()
    renderDetail({ inFeed: makePost({ likes: ['u1'] }) })

    expect(likeButton()).toHaveAttribute('aria-pressed', 'true')
    expect(screen.queryByText(LIKED_CHIP)).not.toBeInTheDocument()
  })
})

describe('Post detail: comment list', () => {
  test('renders each comment as an article, in server order', async () => {
    const virat = { _id: 'u2', username: 'virat', fullname: 'Virat Kohli' }
    const comments = [makeComment({ _id: 'c1' }), makeComment({ _id: 'c2', user: virat, description: 'Thanks!' })]
    serve({ commentsReply: ok({ success: true, comments }) })
    renderDetail()

    const articles = await within(commentsSection()).findAllByRole('article')
    expect(articles).toHaveLength(2)
    expect(within(articles[0]).getByText('Absolutely!')).toBeInTheDocument()
    expect(within(articles[1]).getByText('Thanks!')).toBeInTheDocument()
  })

  test('no comments shows "No comments yet"', async () => {
    serve()
    renderDetail()

    expect(await within(commentsSection()).findByText('No comments yet')).toBeInTheDocument()
  })

  test('a failed load shows the error, and "Try again" loads again', async () => {
    serve({ commentsReply: fails })
    renderDetail()

    expect(await within(commentsSection()).findByText('Server down')).toBeInTheDocument()
    fireEvent.click(within(commentsSection()).getByRole('button', { name: 'Try again' }))

    await waitFor(() => expect(commentRequests()).toHaveLength(2))
  })
})

describe('Post detail: adding a comment', () => {
  const box = () => screen.getByRole('textbox', { name: 'Add a comment' })
  const send = () => screen.getByRole('button', { name: 'Send' })
  const type = (text: string) => fireEvent.change(box(), { target: { value: text } })

  test('Send is disabled while the box is empty or only spaces', () => {
    serve()
    renderDetail()

    expect(send()).toBeDisabled()
    type('   ')
    expect(send()).toBeDisabled()
  })

  test('sends the trimmed text, and keeps the text with Send disabled while waiting', () => {
    serve()
    post.mockImplementation(pending)
    renderDetail()

    type('  Great knock  ')
    fireEvent.click(send())

    expect(post).toHaveBeenCalledWith('/comment/p1', { description: 'Great knock' }, auth)
    expect(send()).toBeDisabled()
    expect(box()).toHaveValue('  Great knock  ')
  })

  test('on success the comment shows first, the box clears and the feed count goes up', async () => {
    serve({ commentsReply: ok({ success: true, comments: [makeComment()] }) })
    const created = makeComment({ _id: 'c9', user: { _id: 'u1', username: 'ankit', fullname: 'Ankit Singhania' }, description: 'Great knock' })
    post.mockResolvedValue({ data: { success: true, comments: created } })
    const { store } = renderDetail()
    await within(commentsSection()).findByText('Absolutely!')

    type('Great knock')
    fireEvent.click(send())

    await waitFor(() => expect(box()).toHaveValue(''))
    const [first] = within(commentsSection()).getAllByRole('article')
    expect(within(first).getByText('Great knock')).toBeInTheDocument()
    expect(store.getState().feed.feeds[0].comments).toBe(1)
  })

  test('on failure the text stays, the count is unchanged and a toast explains', async () => {
    serve()
    post.mockImplementation(fails)
    const { store } = renderDetail()

    type('  Great knock  ')
    fireEvent.click(send())

    expect(await screen.findByText("Couldn't post your comment")).toBeInTheDocument()
    expect(box()).toHaveValue('  Great knock  ')
    expect(store.getState().feed.feeds[0].comments).toBe(0)
  })

  test('Enter sends, Shift+Enter does not', () => {
    serve()
    post.mockImplementation(pending)
    renderDetail()
    type('Great knock')

    fireEvent.keyDown(box(), { key: 'Enter', shiftKey: true })
    expect(post).not.toHaveBeenCalled()

    fireEvent.keyDown(box(), { key: 'Enter' })
    expect(post).toHaveBeenCalledWith('/comment/p1', { description: 'Great knock' }, auth)
  })
})
