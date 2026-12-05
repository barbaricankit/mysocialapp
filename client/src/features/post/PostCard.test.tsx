import { fireEvent, screen, waitFor } from '@testing-library/react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { AppStore, makeStore, RootState } from 'app/store'
import { useAppSelector } from 'app/hooks'
import { http } from 'lib/http'
import { loggedInState } from 'test/loggedInState'
import { makePost } from 'test/makePost'
import { renderWithProviders } from 'test/renderWithProviders'
import type { Post } from 'types/post'
import type { User } from 'types/user'
import { PostCard } from './PostCard'

jest.mock('lib/http', () => ({ ...jest.requireActual('lib/http'), http: { get: jest.fn(), post: jest.fn() } }))
const post = http.post as jest.Mock
const auth = { headers: { Authorization: 'Bearer t0k3n' } }

// Reads the post back from the store, as the feed does, so optimistic updates show up.
const FeedPost = () => <PostCard post={useAppSelector((s) => s.feed.feeds[0])} />
const PostDetailStub = () => <p>detail from {(useLocation().state as { page?: string } | null)?.page}</p>

// The old auth and profile slices are untyped JS (TS infers `user: {}`, `posts: never[]`); read them typed here.
const currentUser = (store: AppStore) => store.getState().auth.user as User
const profilePosts = (store: AppStore) => store.getState().profile.posts as Post[]

// The post is in both the feed and the (old) profile slice, like a post of the user's own on their profile.
const renderCard = (p: Post = makePost(), { bookmarks = [] as string[] } = {}) => {
  const base = loggedInState()
  const auth = base.auth as RootState['auth']
  const profilePost = { ...p, likes: [...p.likes] }
  const state: Partial<RootState> = {
    ...base,
    auth: { ...auth, user: { ...(auth.user as User), bookmarks: [...bookmarks] } } as RootState['auth'],
    feed: { feeds: [p], status: 'success', error: '' },
    profile: { ...makeStore().getState().profile, posts: [profilePost] as never[], bookMarkStatus: 'success' },
  }
  return renderWithProviders(
    <Routes>
      <Route path="/" element={<FeedPost />} />
      <Route path=":username/status/:id" element={<PostDetailStub />} />
    </Routes>,
    { preloadedState: state },
  )
}

const likeButton = () => screen.getByRole('button', { name: 'Like' })

describe('PostCard', () => {
  afterEach(() => jest.resetAllMocks())

  test('shows author, handle, relative time and text, with the name linking to the profile', () => {
    renderCard()

    expect(screen.getByRole('link', { name: 'Virat Kohli' })).toHaveAttribute('href', '/virat')
    expect(screen.getByText('@virat')).toBeInTheDocument()
    expect(screen.getByText('2h')).toBeInTheDocument()
    expect(screen.getByText('What a match!')).toBeInTheDocument()
  })

  test('shows the attached image with its file name as alt text', () => {
    renderCard(makePost({ attachment: { secure_url: 'https://img.example.test/s.jpg', original_filename: 'stadium' } }))

    expect(screen.getByRole('img', { name: 'stadium' })).toHaveAttribute('src', 'https://img.example.test/s.jpg')
  })

  test('falls back to "Post image" alt text, and shows no image without an attachment', () => {
    const { unmount } = renderCard(makePost({ attachment: { secure_url: 'https://img.example.test/s.jpg' } }))
    expect(screen.getByRole('img', { name: 'Post image' })).toBeInTheDocument()
    unmount()

    const { container } = renderCard()
    expect(container.querySelector('img')).toBeNull()
  })

  test("the text opens the post detail with the router state page 'feeds'", () => {
    renderCard()

    fireEvent.click(screen.getByText('What a match!'))

    expect(screen.getByText('detail from feeds')).toBeInTheDocument()
  })

  test('the comment link shows the count and opens the post detail', () => {
    renderCard(makePost({ comments: 3 }))

    expect(screen.getByRole('link', { name: '3 comments' })).toHaveAttribute('href', '/virat/status/p1')
  })

  test('liking updates the button and count at once, calls the API and syncs the profile posts', async () => {
    post.mockResolvedValue({ data: { success: true } })
    const { store } = renderCard(makePost({ likes: ['u9'] }))
    expect(likeButton()).toHaveAttribute('aria-pressed', 'false')
    expect(likeButton()).toHaveTextContent('1')

    fireEvent.click(likeButton())

    expect(likeButton()).toHaveAttribute('aria-pressed', 'true')
    expect(likeButton()).toHaveTextContent('2')
    expect(post).toHaveBeenCalledWith('/liked/post/p1', undefined, auth)
    expect(profilePosts(store)[0].likes).toEqual(['u9', 'u1'])
    await waitFor(() => expect(post).toHaveBeenCalledTimes(1))
  })

  test('a failed like is undone and explained', async () => {
    post.mockRejectedValue(new Error('offline'))
    const { store } = renderCard()

    fireEvent.click(likeButton())

    expect(await screen.findByText("Couldn't like this post")).toBeInTheDocument()
    expect(likeButton()).toHaveAttribute('aria-pressed', 'false')
    expect(profilePosts(store)[0].likes).toEqual([])
  })

  test('bookmarking from the "More options" menu calls the API and refreshes the bookmarks list', async () => {
    post.mockResolvedValue({ data: { success: true } })
    const { store } = renderCard()

    fireEvent.click(screen.getByRole('button', { name: 'More options' }))
    fireEvent.click(await screen.findByRole('menuitem', { name: 'Bookmark' }))

    expect(post).toHaveBeenCalledWith('/bookmarks/post/p1', undefined, auth)
    expect(currentUser(store).bookmarks).toEqual(['p1'])
    await waitFor(() => expect(store.getState().profile.bookMarkStatus).toBe('idle'))
  })

  test('a bookmarked post offers "Remove bookmark"', async () => {
    renderCard(makePost(), { bookmarks: ['p1'] })

    fireEvent.click(screen.getByRole('button', { name: 'More options' }))

    expect(await screen.findByRole('menuitem', { name: 'Remove bookmark' })).toBeInTheDocument()
  })

  test('a failed bookmark is undone and explained', async () => {
    post.mockRejectedValue(new Error('offline'))
    const { store } = renderCard()

    fireEvent.click(screen.getByRole('button', { name: 'More options' }))
    fireEvent.click(await screen.findByRole('menuitem', { name: 'Bookmark' }))

    expect(await screen.findByText("Couldn't update bookmark")).toBeInTheDocument()
    expect(currentUser(store).bookmarks).toEqual([])
  })
})

describe('PostCard share', () => {
  const nav = navigator as Navigator & { share?: unknown; clipboard?: unknown }
  const url = 'http://localhost/virat/status/p1'

  afterEach(() => {
    Object.assign(nav, { share: undefined, clipboard: undefined })
  })

  test('uses the native share sheet when available', async () => {
    const share = jest.fn().mockResolvedValue(undefined)
    Object.assign(nav, { share })
    renderCard()

    fireEvent.click(screen.getByRole('button', { name: 'Share' }))

    await waitFor(() => expect(share).toHaveBeenCalledWith({ url }))
  })

  test('copies the link when there is no share sheet', async () => {
    const writeText = jest.fn().mockResolvedValue(undefined)
    Object.assign(nav, { clipboard: { writeText } })
    renderCard()

    fireEvent.click(screen.getByRole('button', { name: 'Share' }))

    expect(await screen.findByText('Link copied')).toBeInTheDocument()
    expect(writeText).toHaveBeenCalledWith(url)
  })

  test('says nothing when the user cancels the share sheet', async () => {
    const share = jest.fn().mockRejectedValue(new DOMException('cancelled', 'AbortError'))
    Object.assign(nav, { share })
    renderCard()

    fireEvent.click(screen.getByRole('button', { name: 'Share' }))

    await waitFor(() => expect(share).toHaveBeenCalled())
    expect(screen.queryByText(/couldn't share/i)).not.toBeInTheDocument()
  })
})
