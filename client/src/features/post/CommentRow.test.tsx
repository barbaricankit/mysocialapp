import { fireEvent, screen, waitFor } from '@testing-library/react'
import { useAppSelector } from 'app/hooks'
import { makeStore, RootState } from 'app/store'
import { http } from 'lib/http'
import { loggedInState } from 'test/loggedInState'
import { makeComment } from 'test/makeComment'
import { renderWithProviders } from 'test/renderWithProviders'
import { CommentRow } from './CommentRow'

jest.mock('lib/http', () => ({ ...jest.requireActual('lib/http'), http: { get: jest.fn(), post: jest.fn() } }))
const post = http.post as jest.Mock
const auth = { headers: { Authorization: 'Bearer t0k3n' } }

// Reads the comment back from the store, as the comment list does, so optimistic updates show up.
const StoredComment = () => <CommentRow comment={useAppSelector((s) => s.post.comments[0])} />

const TWELVE_LIKES = Array.from({ length: 12 }, (_, i) => `liker${i}`)

const renderRow = () => {
  const postState: RootState['post'] = {
    ...makeStore().getState().post,
    comments: [makeComment({ likes: [...TWELVE_LIKES] })],
    commentsStatus: 'success',
  }
  return renderWithProviders(<StoredComment />, { preloadedState: { ...loggedInState(), post: postState } })
}

const likeButton = () => screen.getByRole('button', { name: 'Like comment' })

describe('CommentRow', () => {
  afterEach(() => jest.resetAllMocks())

  test('shows the author linking to the profile, handle, time, text and like count, with no reply button', () => {
    renderRow()

    expect(screen.getByRole('link', { name: 'Rohit Sharma' })).toHaveAttribute('href', '/rohit')
    expect(screen.getByText('@rohit')).toBeInTheDocument()
    expect(screen.getByText('1h')).toBeInTheDocument()
    expect(screen.getByText('Absolutely!')).toBeInTheDocument()
    expect(likeButton()).toHaveTextContent('12')
    expect(screen.queryByRole('button', { name: /reply/i })).not.toBeInTheDocument()
  })

  test('liking flips the button and count at once and calls the API', async () => {
    post.mockResolvedValue({ data: { success: true } })
    renderRow()
    expect(likeButton()).toHaveAttribute('aria-pressed', 'false')

    fireEvent.click(likeButton())

    expect(likeButton()).toHaveAttribute('aria-pressed', 'true')
    expect(likeButton()).toHaveTextContent('13')
    expect(post).toHaveBeenCalledWith('/liked/comment/c1', undefined, auth)
    await waitFor(() => expect(post).toHaveBeenCalledTimes(1))
  })

  test('a failed like is undone and explained', async () => {
    post.mockRejectedValue(new Error('offline'))
    renderRow()

    fireEvent.click(likeButton())

    expect(await screen.findByText("Couldn't like this comment")).toBeInTheDocument()
    expect(likeButton()).toHaveAttribute('aria-pressed', 'false')
    expect(likeButton()).toHaveTextContent('12')
  })
})
