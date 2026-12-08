import { fireEvent, screen, waitFor, within } from '@testing-library/react'
import { useLocation } from 'react-router-dom'
import App from 'app/App'
import type { RootState } from 'app/store'
import { http } from 'lib/http'
import { loggedInState } from 'test/loggedInState'
import { hoursAgo, makeNotification, notificationResponse } from 'test/makeNotification'
import { renderWithProviders } from 'test/renderWithProviders'
import type { Notification } from 'types/notification'
import type { User } from 'types/user'

// The real app at /notifications. Only our server is faked (spies on the app's axios instance).

const DESKTOP = 1280
const defaultWidth = window.innerWidth
const auth = { headers: { Authorization: 'Bearer t0k3n' } }
const serverDown = { isAxiosError: true, response: { status: 500, data: { message: 'Server down' } } }

// Bob commented on your post (1h), Carol liked a post with an image (2h), Dan posted (3h), and
// Erin followed you (4h; the server can't send this one yet, Phase 7 Q1).
const comment = makeNotification()
const like = makeNotification({
  _id: 'n2',
  notification_type: 'LIKED_TYPE',
  user: { _id: 'u3', username: 'carol', fullname: 'Carol White' },
  post: {
    _id: 'p2',
    user: 'u9',
    description: 'Sunset at Eden',
    attachment: { secure_url: 'https://img.test/p2.jpg', original_filename: 'eden' },
  },
  created_at: hoursAgo(2),
})
const newPost = makeNotification({
  _id: 'n3',
  notification_type: 'POST_TYPE',
  user: { _id: 'u4', username: 'dan', fullname: 'Dan Brown' },
  post: { _id: 'p3', user: 'u4', description: 'Toss won, batting first' },
  created_at: hoursAgo(3),
})
const follow = makeNotification({
  _id: 'n4',
  notification_type: 'FOLLOWER_TYPE',
  user: { _id: 'u5', username: 'erin', fullname: 'Erin Gray' },
  post: null,
  created_at: hoursAgo(4),
})
// The server sends them oldest first (its sort is broken, Phase 7 Q2).
const all = [follow, newPost, like, comment]

let get: jest.SpyInstance
let post: jest.SpyInstance

type Reply = ReturnType<typeof notificationResponse> | 'pending' | 'fail'
// Answers GET /notification with `reply`; anything else (pages reached by clicking) never answers.
const serve = (reply: Reply = notificationResponse(all)) =>
  get.mockImplementation((url: string) => {
    if (url !== '/notification' || reply === 'pending') return new Promise(() => {})
    if (reply === 'fail') return Promise.reject(serverDown)
    return Promise.resolve(reply)
  })

const Location = () => <p data-testid="location">{useLocation().pathname}</p>

const renderPage = (user: Partial<User> = {}) => {
  const base = loggedInState()
  const authState = base.auth as RootState['auth']
  return renderWithProviders(
    <>
      <App />
      <Location />
    </>,
    {
      route: '/notifications',
      preloadedState: {
        ...base,
        auth: { ...authState, user: { ...(authState.user as User), ...user } } as RootState['auth'],
      },
    },
  )
}

const page = () => within(screen.getByRole('main'))
const location = () => screen.getByTestId('location')
const rows = () => within(page().getByRole('list', { name: 'Notifications' })).getAllByRole('listitem')
const row = (text: RegExp) => {
  const match = rows().find((item) => text.test(item.textContent ?? ''))
  if (!match) throw new Error(`No notification row matches ${text}`)
  return within(match)
}
const notificationCalls = () => get.mock.calls.filter(([url]) => url === '/notification')
const loaded = () => page().findByRole('list', { name: 'Notifications' })

beforeEach(() => {
  window.innerWidth = DESKTOP
  get = jest.spyOn(http, 'get')
  post = jest.spyOn(http, 'post')
})

afterEach(() => {
  jest.restoreAllMocks()
  window.innerWidth = defaultWidth
})

describe('Notifications page (T35)', () => {
  test('1 · one request, a heading, and the rows newest first with their times', async () => {
    serve()
    renderPage()

    await loaded()
    expect(notificationCalls()).toEqual([['/notification', auth]])
    expect(page().getByRole('heading', { level: 1, name: 'Notifications' })).toBeInTheDocument()
    const items = rows()
    expect(items).toHaveLength(4)
    expect(items[0]).toHaveTextContent(/Bob Jones commented on your post/)
    expect(items[1]).toHaveTextContent(/Carol White liked a post/)
    expect(items[2]).toHaveTextContent(/Dan Brown posted/)
    expect(items[3]).toHaveTextContent(/Erin Gray started following you/)
    expect(items.map((item) => within(item).getByText(/^\dh$/).textContent)).toEqual(['1h', '2h', '3h', '4h'])
  })

  test("2 · the like row shows the post's text and image; the comment row shows the post, no quoted comment", async () => {
    serve()
    renderPage()

    await loaded()
    expect(row(/Carol White/).getByText('Sunset at Eden')).toBeInTheDocument()
    expect(row(/Carol White/).getByRole('img', { name: 'eden' })).toHaveAttribute('src', 'https://img.test/p2.jpg')
    expect(row(/Bob Jones/).getByText('My century knock')).toBeInTheDocument()
    expect(row(/Bob Jones/).queryByRole('img', { name: /eden|post image/i })).not.toBeInTheDocument()
  })

  test('3 · no notifications yet (the server sends null)', async () => {
    serve(notificationResponse(null))
    renderPage()

    expect(await page().findByText('No notifications yet')).toBeInTheDocument()
  })

  test('4 · shows a loading status inside main while it loads', () => {
    serve('pending')
    renderPage()

    expect(page().getByRole('status', { name: 'Loading' })).toBeInTheDocument()
    expect(notificationCalls()).toEqual([['/notification', auth]]) // the desktop rail also asks for /follow
  })

  test('5 · a failed load shows the error, and "Try again" requests again', async () => {
    serve('fail')
    renderPage()

    fireEvent.click(await page().findByRole('button', { name: 'Try again' }))

    await waitFor(() => expect(notificationCalls()).toHaveLength(2))
  })

  test("6 · clicking a comment row opens that post's page", async () => {
    serve()
    renderPage()

    await loaded()
    fireEvent.click(row(/Bob Jones/).getByText('My century knock'))

    expect(location()).toHaveTextContent('/ankit/status/p1')
  })

  test('7 · a like whose post is gone: no post text and no link to a post', async () => {
    const orphan: Notification = { ...like, post: null }
    serve(notificationResponse([orphan]))
    renderPage()

    await loaded()
    expect(rows()[0]).toHaveTextContent(/Carol White liked a post/)
    expect(row(/Carol White/).queryByText('Sunset at Eden')).not.toBeInTheDocument()
    const links = row(/Carol White/).getAllByRole('link')
    expect(links.map((link) => link.getAttribute('href'))).toEqual(['/carol'])
  })

  test("8 · the actor's name opens their profile", async () => {
    serve()
    renderPage()

    await loaded()
    fireEvent.click(row(/Bob Jones/).getByRole('link', { name: 'Bob Jones' }))

    expect(location()).toHaveTextContent('/bob')
  })
})

describe('Filter tabs (T36)', () => {
  test('1 · All (selected), Likes and Comments; no Follows tab', async () => {
    serve()
    renderPage()

    await loaded()
    expect(page().getByRole('tab', { name: 'All' })).toHaveAttribute('aria-selected', 'true')
    expect(page().getByRole('tab', { name: 'Likes' })).toBeInTheDocument()
    expect(page().getByRole('tab', { name: 'Comments' })).toBeInTheDocument()
    expect(page().queryByRole('tab', { name: 'Follows' })).not.toBeInTheDocument()
  })

  test('2 · Likes shows only likes, with no new request', async () => {
    serve()
    renderPage()

    await loaded()
    fireEvent.click(page().getByRole('tab', { name: 'Likes' }))

    expect(rows()).toHaveLength(1)
    expect(rows()[0]).toHaveTextContent(/Carol White liked a post/)
    expect(notificationCalls()).toHaveLength(1)
  })

  test('3 · Comments shows only comments', async () => {
    serve()
    renderPage()

    await loaded()
    fireEvent.click(page().getByRole('tab', { name: 'Comments' }))

    expect(rows()).toHaveLength(1)
    expect(rows()[0]).toHaveTextContent(/Bob Jones commented on your post/)
  })

  test('4 · an empty filter says so', async () => {
    serve(notificationResponse([like, follow]))
    renderPage()

    await loaded()
    fireEvent.click(page().getByRole('tab', { name: 'Comments' }))

    expect(page().getByText('No comments yet')).toBeInTheDocument()
  })
})

describe('Follow row and "Follow back" (T37)', () => {
  test('1 · a follower you don\'t follow has "Follow back"', async () => {
    serve()
    renderPage({ following: [] })

    await loaded()
    expect(row(/Erin Gray/).getByRole('button', { name: 'Follow back' })).toHaveAttribute('aria-pressed', 'false')
  })

  test('2 · "Follow back" follows: Following, and the API is called', async () => {
    serve()
    post.mockResolvedValue({ data: { success: true, followId: 'u5' } })
    const { store } = renderPage({ following: [] })

    await loaded()
    fireEvent.click(row(/Erin Gray/).getByRole('button', { name: 'Follow back' }))

    expect(row(/Erin Gray/).getByRole('button', { name: 'Following' })).toHaveAttribute('aria-pressed', 'true')
    expect(post).toHaveBeenCalledWith('/follow', { followId: 'u5' }, auth)
    expect((store.getState().auth.user as User).following).toEqual(['u5'])
  })

  test('3 · a failed follow back is undone and explained', async () => {
    serve()
    post.mockRejectedValue(new Error('offline'))
    renderPage({ following: [] })

    await loaded()
    fireEvent.click(row(/Erin Gray/).getByRole('button', { name: 'Follow back' }))

    expect(await screen.findByText("Couldn't follow erin")).toBeInTheDocument()
    expect(row(/Erin Gray/).getByRole('button', { name: 'Follow back' })).toHaveAttribute('aria-pressed', 'false')
  })

  test('4 · a follower you already follow shows "Following"', async () => {
    serve()
    renderPage({ following: ['u5'] })

    await loaded()
    expect(row(/Erin Gray/).getByRole('button', { name: 'Following' })).toBeInTheDocument()
  })

  test("5 · clicking the row (not the button) opens the follower's profile", async () => {
    serve()
    renderPage()

    await loaded()
    fireEvent.click(row(/Erin Gray/).getByText(/started following you/))

    expect(location()).toHaveTextContent('/erin')
  })
})
