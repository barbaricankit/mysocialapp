import { fireEvent, screen, waitFor, within } from '@testing-library/react'
import { Link } from 'react-router-dom'
import { http } from 'lib/http'
import { loggedInState } from 'test/loggedInState'
import { makeComment } from 'test/makeComment'
import { hoursAgo, makeNotification, notificationResponse } from 'test/makeNotification'
import { makePost } from 'test/makePost'
import { renderWithProviders } from 'test/renderWithProviders'
import type { User } from 'types/user'
import App from './App'
import { makeStore } from './store'

// T33 (Phase 6 CR3): pages people return to often keep their data and refresh in the background;
// pages rarely revisited show the loader each time. The real app; only our server is faked.

const DESKTOP = 1280
const defaultWidth = window.innerWidth
const ankitAuthor = { _id: 'u1', username: 'ankit', fullname: 'Ankit Singhania' }
const bobAuthor = { _id: 'u2', username: 'bob', fullname: 'Bob Jones' }
const ankit = { ...ankitAuthor, bio: 'Cricket fan', followers: [], following: [] }
const bob = { ...bobAuthor, bio: 'Leg spinner', followers: [], following: [] }
const ankitPost = makePost({ _id: 'p1', user: ankitAuthor, description: 'My first post' })
const bobPost = makePost({ _id: 'p5', user: bobAuthor, description: 'Bob was here' })
const savedPost = makePost({ _id: 'p9', description: 'A saved post' })
const feedPost = makePost({ _id: 'p7', description: 'From the feed' })
const oldNotification = makeNotification({ _id: 'n1', created_at: hoursAgo(3) })
const newNotification = makeNotification({
  _id: 'n2',
  user: { _id: 'u3', username: 'carol', fullname: 'Carol White' },
  created_at: hoursAgo(1),
})

type Answer = { data: unknown } | 'pending' | 'fail'
const serverDown = { isAxiosError: true, response: { status: 500, data: { message: 'Server down' } } }
let answers: Record<string, Answer[]> // per URL, used in order; the last one repeats
let get: jest.SpyInstance

const defaults: Record<string, Answer> = {
  '/profile/posts/ankit': { data: { success: true, user: ankit, posts: [ankitPost] } },
  '/profile/posts/bob': { data: { success: true, user: bob, posts: [bobPost] } },
  '/bookmarks': { data: { success: true, posts: [savedPost] } },
  '/feeds': { data: { success: true, feeds: [feedPost] } },
  '/posts/p7': { data: { success: true, post: feedPost } },
  '/comment/p7': { data: { success: true, comments: [makeComment({ _id: 'c1', description: 'Nice one' })] } },
  '/notification': notificationResponse([oldNotification]),
}

const reply = (url: string) => {
  const queue = answers[url]
  const answer = (queue && queue.length > 1 ? queue.shift() : queue?.[0]) ?? defaults[url]
  if (answer === 'pending') return new Promise(() => {})
  if (answer === 'fail' || !answer) return Promise.reject(serverDown)
  return Promise.resolve(answer)
}

// Links outside the app's own UI, standing in for the user moving around.
const Nav = () => (
  <nav aria-label="Test links">
    {['/', '/ankit', '/ankit/bookmarks', '/bob', '/virat/status/p7', '/search', '/notifications'].map((to) => (
      <Link key={to} to={to}>
        {`Go to ${to}`}
      </Link>
    ))}
  </nav>
)

const renderApp = (route: string) =>
  renderWithProviders(
    <>
      <App />
      <Nav />
    </>,
    {
      route,
      preloadedState: { ...loggedInState(), auth: { ...loggedInState().auth, user: { ...(loggedInState().auth?.user as User), bookmarks: ['p9'] } } as never },
    },
  )

const go = (to: string) => fireEvent.click(screen.getByRole('link', { name: `Go to ${to}` }))
const main = () => within(screen.getByRole('main'))
const loader = () => screen.queryByRole('status', { name: 'Loading' })
const calls = (url: string) => get.mock.calls.filter(([u]) => u === url).length

beforeEach(() => {
  window.innerWidth = DESKTOP
  answers = {}
  get = jest.spyOn(http, 'get').mockImplementation((url: string) => reply(url))
  jest.spyOn(http, 'post').mockResolvedValue({ data: { success: true } })
})

afterEach(() => {
  jest.restoreAllMocks()
  window.innerWidth = defaultWidth
})

describe('Keep and refresh (T33)', () => {
  test('1 · your profile shows at once on return, refreshes, and shows what the refresh brings', async () => {
    renderApp('/ankit')
    await main().findByText('My first post')
    go('/bob')
    await main().findByText('Bob was here')

    answers['/profile/posts/ankit'] = ['pending']
    go('/ankit')

    expect(main().getByRole('heading', { name: 'Ankit Singhania' })).toBeInTheDocument()
    expect(main().getByText('My first post')).toBeInTheDocument()
    expect(loader()).not.toBeInTheDocument()
    expect(calls('/profile/posts/ankit')).toBe(2)
  })

  test('1 · the background refresh updates the screen when it answers', async () => {
    answers['/profile/posts/ankit'] = [
      { data: { success: true, user: ankit, posts: [ankitPost] } },
      { data: { success: true, user: { ...ankit, bio: 'Opening batter' }, posts: [ankitPost] } },
    ]
    renderApp('/ankit')
    await main().findByText('Cricket fan')
    go('/bob')
    await main().findByText('Bob was here')

    go('/ankit')

    expect(await main().findByText('Opening batter')).toBeInTheDocument()
  })

  test('2 · a failed background refresh keeps your profile, with no error', async () => {
    answers['/profile/posts/ankit'] = [{ data: { success: true, user: ankit, posts: [ankitPost] } }, 'fail']
    renderApp('/ankit')
    await main().findByText('My first post')
    go('/bob')
    await main().findByText('Bob was here')

    go('/ankit')
    await waitFor(() => expect(calls('/profile/posts/ankit')).toBe(2))
    await new Promise((resolve) => setTimeout(resolve, 0)) // let the rejected refresh settle first

    expect(main().getByText('My first post')).toBeInTheDocument()
    expect(main().queryByText('Server down')).not.toBeInTheDocument()
    expect(main().queryByRole('button', { name: 'Try again' })).not.toBeInTheDocument()
  })

  test("3 · someone else's profile is not kept: the loader shows again, and never your data", async () => {
    renderApp('/bob')
    await main().findByText('Bob was here')
    go('/ankit')
    await main().findByText('My first post')

    answers['/profile/posts/bob'] = ['pending']
    go('/bob')

    expect(loader()).toBeInTheDocument()
    expect(main().queryByText('My first post')).not.toBeInTheDocument()
    expect(main().queryByText('Bob was here')).not.toBeInTheDocument()
  })

  test('4 · your bookmarks show at once on return, and refresh', async () => {
    renderApp('/ankit/bookmarks')
    await main().findByText('A saved post')
    fireEvent.click(main().getByRole('tab', { name: 'Posts' }))
    await main().findByText('My first post')

    answers['/bookmarks'] = ['pending']
    fireEvent.click(main().getByRole('tab', { name: 'Bookmarks' }))

    expect(main().getByText('A saved post')).toBeInTheDocument()
    expect(loader()).not.toBeInTheDocument()
    expect(calls('/bookmarks')).toBe(2)
  })

  test('5 · the feed shows at once on return, refreshes, and a new post appears first', async () => {
    const newPost = makePost({ _id: 'p8', description: 'Just in' })
    answers['/feeds'] = [{ data: { success: true, feeds: [feedPost] } }, { data: { success: true, feeds: [newPost, feedPost] } }]
    renderApp('/')
    await main().findByText('From the feed')
    go('/ankit')
    await main().findByText('My first post')

    go('/')

    expect(main().getByText('From the feed')).toBeInTheDocument()
    expect(loader()).not.toBeInTheDocument()
    expect(await main().findByText('Just in')).toBeInTheDocument()
    expect(within(main().getAllByRole('article')[0]).getByText('Just in')).toBeInTheDocument()
    expect(calls('/feeds')).toBe(2)
  })

  test('6 · a like on your profile still shows on return, before the refresh answers', async () => {
    renderApp('/ankit')
    const first = await main().findByRole('article')
    fireEvent.click(within(first).getByRole('button', { name: 'Like' }))
    go('/bob')
    await main().findByText('Bob was here')

    answers['/profile/posts/ankit'] = ['pending']
    go('/ankit')

    expect(within(main().getByRole('article')).getByRole('button', { name: 'Like' })).toHaveAttribute(
      'aria-pressed',
      'true',
    )
  })

  test('7 · a post page is not kept: its comments load again', async () => {
    renderApp('/virat/status/p7')
    const comments = () => within(screen.getByRole('region', { name: 'Comments' }))
    await screen.findByRole('region', { name: 'Comments' }) // the post loads first
    await comments().findByText('Nice one')
    go('/search')

    answers['/comment/p7'] = ['pending']
    go('/virat/status/p7')

    expect(comments().getByText('Loading comments')).toBeInTheDocument() // Chakra Spinner's hidden label
    expect(comments().queryByText('Nice one')).not.toBeInTheDocument()
  })

  test('8 · log out clears the feed, post and profile data', async () => {
    const { store } = renderApp('/')
    await main().findByText('From the feed')
    go('/ankit/bookmarks')
    await main().findByText('A saved post')

    fireEvent.click(main().getByRole('button', { name: 'Settings' }))
    fireEvent.click(await screen.findByRole('menuitem', { name: 'Log out' }))

    const initial = makeStore().getState()
    expect(store.getState().feed).toEqual(initial.feed)
    expect(store.getState().post).toEqual(initial.post)
    expect(store.getState().profile).toEqual(initial.profile)
  })
})

// T38 (Phase 7 Q7): notifications are kept between visits too.
describe('Keep and refresh: notifications (T38)', () => {
  // A row's full text, link included: the actor's name is its own link (T35.8), so findByText,
  // which reads only an element's own text, can't match the sentence across it.
  const notificationRows = () => within(main().getByRole('list', { name: 'Notifications' })).getAllByRole('listitem')
  const expectRow = (text: RegExp) => expect(notificationRows().some((row) => text.test(row.textContent ?? ''))).toBe(true)
  const bobsComment = /Bob Jones commented on your post/

  test('1 · notifications show at once on return, refresh, and a new one appears first', async () => {
    answers['/notification'] = [notificationResponse([oldNotification]), notificationResponse([oldNotification, newNotification])]
    renderApp('/notifications')
    await waitFor(() => expectRow(bobsComment))
    go('/')
    await main().findByText('From the feed')

    go('/notifications')

    expectRow(bobsComment)
    expect(loader()).not.toBeInTheDocument()
    expect(calls('/notification')).toBe(2)
    await waitFor(() => expect(notificationRows()[0]).toHaveTextContent(/Carol White/))
  })

  test('2 · a failed background refresh keeps the notifications, with no error', async () => {
    answers['/notification'] = [notificationResponse([oldNotification]), 'fail']
    renderApp('/notifications')
    await waitFor(() => expectRow(bobsComment))
    go('/')
    await main().findByText('From the feed')

    go('/notifications')

    await waitFor(() => expect(calls('/notification')).toBe(2))
    await new Promise((resolve) => setTimeout(resolve, 0)) // let the rejected refresh settle first

    expectRow(bobsComment)
    expect(main().queryByRole('button', { name: 'Try again' })).not.toBeInTheDocument()
  })

  test('3 · log out clears the notifications', async () => {
    const { store } = renderApp('/notifications')
    await waitFor(() => expectRow(bobsComment))
    go('/ankit')
    await main().findByText('My first post')

    fireEvent.click(main().getByRole('button', { name: 'Settings' }))
    fireEvent.click(await screen.findByRole('menuitem', { name: 'Log out' }))

    expect(store.getState().notifications).toEqual(makeStore().getState().notifications)
  })
})
