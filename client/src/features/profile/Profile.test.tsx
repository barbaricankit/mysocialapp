import { fireEvent, screen, waitFor, within } from '@testing-library/react'
import { Link, useLocation } from 'react-router-dom'
import App from 'app/App'
import type { RootState } from 'app/store'
import { http } from 'lib/http'
import { loggedInState } from 'test/loggedInState'
import { makePost } from 'test/makePost'
import { renderWithProviders } from 'test/renderWithProviders'
import type { Post } from 'types/post'
import type { ProfileUser, User } from 'types/user'

// The real app (routes, shell, old login screen), so tabs, redirects and the sidebar run as in the app.
// Only our server is faked (spies on the app's axios instance).

const DESKTOP = 1280
const defaultWidth = window.innerWidth
const auth = { headers: { Authorization: 'Bearer t0k3n' } }
const serverDown = { isAxiosError: true, response: { status: 500, data: { message: 'Server down' } } }

const ankitAuthor = { _id: 'u1', username: 'ankit', fullname: 'Ankit Singhania' }
const bobAuthor = { _id: 'u2', username: 'bob', fullname: 'Bob Jones' }
const ankit: ProfileUser = { ...ankitAuthor, bio: 'Cricket fan', followers: ['u5', 'u6'], following: ['a', 'b', 'c'] }
const bob: ProfileUser = { ...bobAuthor, bio: 'Leg spinner', followers: ['u3', 'u4', 'u5', 'u6', 'u7'], following: [] }
const ankitPosts = [
  makePost({ _id: 'p1', user: ankitAuthor, description: 'First post' }),
  makePost({ _id: 'p2', user: ankitAuthor, description: 'Second post' }),
]
const bobPosts = [makePost({ _id: 'p5', user: bobAuthor, description: 'Bob was here' })]
const savedPost = makePost({ _id: 'p9', description: 'A saved post' })

type Reply = { data: unknown } | Error | typeof serverDown | 'pending'
const profiles: Record<string, { user: ProfileUser; posts: Post[] }> = {
  ankit: { user: ankit, posts: ankitPosts },
  bob: { user: bob, posts: bobPosts },
}

let get: jest.SpyInstance
let post: jest.SpyInstance

// Answers GET /profile/posts/:username and GET /bookmarks. Either can be made to fail or hang.
const serve = ({ profile, bookmarks }: { profile?: Reply; bookmarks?: Reply } = {}) =>
  get.mockImplementation((url: string) => {
    const reply = (custom: Reply | undefined, fallback: () => unknown) => {
      if (custom === 'pending') return new Promise(() => {})
      if (custom && !('data' in custom)) return Promise.reject(custom)
      return Promise.resolve(custom ?? { data: fallback() })
    }
    if (url === '/bookmarks') return reply(bookmarks, () => ({ success: true, posts: [savedPost] }))
    const username = url.replace('/profile/posts/', '')
    return reply(profile, () => ({ success: true, ...profiles[username] }))
  })

const Location = () => <p data-testid="location">{useLocation().pathname}</p>

const renderAt = (route: string, user: Partial<User> = {}) => {
  const base = loggedInState()
  const authState = base.auth as RootState['auth']
  return renderWithProviders(
    <>
      <App />
      <Location />
      <Link to="/bob">Go to Bob</Link>
    </>,
    {
      route,
      preloadedState: {
        ...base,
        auth: { ...authState, user: { ...(authState.user as User), ...user } } as RootState['auth'],
        feed: { feeds: ankitPosts, status: 'success', error: '' },
      },
    },
  )
}

const page = () => within(screen.getByRole('main'))
const location = () => screen.getByTestId('location')
const profileCalls = () => get.mock.calls.filter(([url]) => String(url).startsWith('/profile/'))
const bookmarkCalls = () => get.mock.calls.filter(([url]) => url === '/bookmarks')

beforeEach(() => {
  window.innerWidth = DESKTOP
  get = jest.spyOn(http, 'get')
  post = jest.spyOn(http, 'post')
})

afterEach(() => {
  jest.restoreAllMocks()
  window.innerWidth = defaultWidth
})

describe('Profile page (T26)', () => {
  test('1 · your own profile: details, counts, Edit Profile, Settings, both tabs and your posts', async () => {
    serve()
    renderAt('/ankit')

    expect(await page().findByRole('heading', { name: 'Ankit Singhania' })).toBeInTheDocument()
    expect(profileCalls()).toEqual([['/profile/posts/ankit', auth]])
    const header = within(page().getByRole('heading', { name: 'Ankit Singhania' }).parentElement as HTMLElement)
    expect(header.getByText('@ankit')).toBeInTheDocument()
    expect(header.getByText('Cricket fan')).toBeInTheDocument()
    expect(page().getByRole('link', { name: '3 Following' })).toHaveAttribute('href', '/@ankit/following')
    expect(page().getByRole('link', { name: '2 Followers' })).toHaveAttribute('href', '/@ankit/followers')
    expect(page().getByRole('button', { name: 'Edit Profile' })).toBeInTheDocument()
    expect(page().getByRole('button', { name: 'Settings' })).toBeInTheDocument()
    expect(page().getByRole('tab', { name: 'Posts' })).toHaveAttribute('aria-selected', 'true')
    expect(page().getByRole('tab', { name: 'Bookmarks' })).toHaveAttribute('aria-selected', 'false')
    const articles = page().getAllByRole('article')
    expect(articles).toHaveLength(2)
    expect(within(articles[0]).getByText('First post')).toBeInTheDocument()
    expect(page().queryByText(/joined/i)).not.toBeInTheDocument()
  })

  test("2 · someone else's profile: Follow, no Edit Profile, no Settings and no tab bar", async () => {
    serve()
    renderAt('/bob')

    expect(await page().findByRole('heading', { name: 'Bob Jones' })).toBeInTheDocument()
    expect(page().getByRole('button', { name: 'Follow' })).toBeInTheDocument()
    expect(page().queryByRole('button', { name: 'Edit Profile' })).not.toBeInTheDocument()
    expect(page().queryByRole('button', { name: 'Settings' })).not.toBeInTheDocument()
    expect(page().queryByRole('tablist')).not.toBeInTheDocument()
    expect(page().getByText('Bob was here')).toBeInTheDocument()
  })

  test('3 · a user with no bio and no posts', async () => {
    serve({ profile: { data: { success: true, user: { ...bob, bio: '' }, posts: [] } } })
    renderAt('/bob')

    expect(await page().findByText('No posts yet')).toBeInTheDocument()
    expect(page().queryByText('Leg spinner')).not.toBeInTheDocument()
  })

  test('4 · shows a loading status while the profile loads', () => {
    serve({ profile: 'pending' })
    renderAt('/bob')

    expect(screen.getByRole('status', { name: 'Loading' })).toBeInTheDocument()
  })

  test('5 · a failed load shows the error, and "Try again" requests again', async () => {
    serve({ profile: serverDown })
    renderAt('/bob')

    expect(await page().findByText('Server down')).toBeInTheDocument()
    serve()
    fireEvent.click(page().getByRole('button', { name: 'Try again' }))

    expect(await page().findByRole('heading', { name: 'Bob Jones' })).toBeInTheDocument()
    expect(profileCalls()).toHaveLength(2)
  })

  test("6 · going from one profile to another never shows the first one's data", async () => {
    serve()
    renderAt('/ankit')
    await page().findByRole('heading', { name: 'Ankit Singhania' })

    let answerBob: (reply: unknown) => void = () => {}
    get.mockImplementation(() => new Promise((resolve) => (answerBob = resolve)))
    fireEvent.click(screen.getByRole('link', { name: 'Go to Bob' }))

    expect(page().queryByRole('heading', { name: 'Ankit Singhania' })).not.toBeInTheDocument()
    expect(page().queryByText('First post')).not.toBeInTheDocument()
    answerBob({ data: { success: true, ...profiles.bob } })
    expect(await page().findByRole('heading', { name: 'Bob Jones' })).toBeInTheDocument()
    expect(page().getByText('Bob was here')).toBeInTheDocument()
  })

  test('7 · liking a post on the profile updates its count', async () => {
    serve()
    post.mockResolvedValue({ data: { success: true } })
    renderAt('/ankit')

    const first = (await page().findAllByRole('article'))[0]
    fireEvent.click(within(first).getByRole('button', { name: 'Like' }))

    expect(within(first).getByRole('button', { name: 'Like' })).toHaveTextContent('1')
    await waitFor(() => expect(post).toHaveBeenCalledWith('/liked/post/p1', undefined, auth))
  })
})

describe('Bookmarks tab (T27)', () => {
  test('1 · clicking Bookmarks opens /:username/bookmarks and shows the bookmarked posts', async () => {
    serve()
    renderAt('/ankit', { bookmarks: ['p9'] })

    fireEvent.click(await page().findByRole('tab', { name: 'Bookmarks' }))

    expect(location()).toHaveTextContent('/ankit/bookmarks')
    expect(await page().findByText('A saved post')).toBeInTheDocument()
    expect(page().getByRole('tab', { name: 'Bookmarks' })).toHaveAttribute('aria-selected', 'true')
    expect(bookmarkCalls()).toHaveLength(1)
  })

  test('2 · opened directly, the tab is selected and the sidebar marks Bookmarks as the current page', async () => {
    serve()
    renderAt('/ankit/bookmarks', { bookmarks: ['p9'] })

    expect(await page().findByRole('tab', { name: 'Bookmarks' })).toHaveAttribute('aria-selected', 'true')
    const sidebar = within(screen.getByRole('navigation', { name: 'Sidebar' }))
    expect(sidebar.getByRole('link', { name: 'Bookmarks' })).toHaveAttribute('aria-current', 'page')
  })

  test('3 · no bookmarks', async () => {
    serve({ bookmarks: { data: { success: true, posts: [] } } })
    renderAt('/ankit/bookmarks')

    expect(await page().findByText('No bookmarks yet')).toBeInTheDocument()
  })

  test('4 · "Remove bookmark" takes the post off the list at once', async () => {
    serve()
    post.mockReturnValue(new Promise(() => {}))
    renderAt('/ankit/bookmarks', { bookmarks: ['p9'] })

    const saved = await page().findByRole('article')
    fireEvent.click(within(saved).getByRole('button', { name: 'More options' }))
    fireEvent.click(await screen.findByRole('menuitem', { name: 'Remove bookmark' }))

    await waitFor(() => expect(page().queryByText('A saved post')).not.toBeInTheDocument())
    expect(post).toHaveBeenCalledWith('/bookmarks/post/p9', undefined, auth)
  })

  test('4 · a failed "Remove bookmark" puts the post back and explains', async () => {
    serve()
    post.mockRejectedValue(new Error('offline'))
    renderAt('/ankit/bookmarks', { bookmarks: ['p9'] })

    const saved = await page().findByRole('article')
    fireEvent.click(within(saved).getByRole('button', { name: 'More options' }))
    fireEvent.click(await screen.findByRole('menuitem', { name: 'Remove bookmark' }))

    expect(await screen.findByText("Couldn't update bookmark")).toBeInTheDocument()
    expect(page().getByText('A saved post')).toBeInTheDocument()
  })

  test("5 · someone else's bookmarks redirect to their profile, without fetching bookmarks", async () => {
    serve()
    renderAt('/bob/bookmarks')

    expect(await page().findByRole('heading', { name: 'Bob Jones' })).toBeInTheDocument()
    expect(location()).toHaveTextContent(/^\/bob$/)
    expect(page().queryByRole('tablist')).not.toBeInTheDocument()
    expect(bookmarkCalls()).toHaveLength(0)
  })

  test('6 · a failed load shows the error with "Try again"', async () => {
    serve({ bookmarks: serverDown })
    renderAt('/ankit/bookmarks')

    expect(await page().findByText('Server down')).toBeInTheDocument()
    expect(page().getByRole('button', { name: 'Try again' })).toBeInTheDocument()
  })
})

describe('Follow (T28)', () => {
  test('1 · Follow switches to Following, adds a follower and calls the API', async () => {
    serve()
    post.mockResolvedValue({ data: { success: true, followId: 'u2' } })
    const { store } = renderAt('/bob', { following: [] })

    fireEvent.click(await page().findByRole('button', { name: 'Follow' }))

    const button = page().getByRole('button', { name: 'Following' })
    expect(button).toHaveAttribute('aria-pressed', 'true')
    expect(page().getByRole('link', { name: '6 Followers' })).toBeInTheDocument()
    expect(post).toHaveBeenCalledWith('/follow', { followId: 'u2' }, auth)
    expect((store.getState().auth.user as User).following).toEqual(['u2'])
  })

  test('2 · Following unfollows and removes the follower', async () => {
    serve({ profile: { data: { success: true, user: { ...bob, followers: [...bob.followers, 'u1'] }, posts: [] } } })
    post.mockResolvedValue({ data: { success: true, followId: 'u2' } })
    renderAt('/bob', { following: ['u2'] })

    fireEvent.click(await page().findByRole('button', { name: 'Following' }))

    expect(page().getByRole('button', { name: 'Follow' })).toHaveAttribute('aria-pressed', 'false')
    expect(page().getByRole('link', { name: '5 Followers' })).toBeInTheDocument()
  })

  test('3 · a failed follow is undone and explained', async () => {
    serve()
    post.mockRejectedValue(new Error('offline'))
    const { store } = renderAt('/bob', { following: [] })

    fireEvent.click(await page().findByRole('button', { name: 'Follow' }))

    expect(await screen.findByText("Couldn't follow @bob")).toBeInTheDocument()
    expect(page().getByRole('button', { name: 'Follow' })).toBeInTheDocument()
    expect(page().getByRole('link', { name: '5 Followers' })).toBeInTheDocument()
    expect((store.getState().auth.user as User).following).toEqual([])
  })
})

describe('Settings menu on your profile (T29)', () => {
  // Chakra animates the menu open, so items appear asynchronously.
  const openSettings = async () => fireEvent.click(await page().findByRole('button', { name: 'Settings' }))

  test('1 · opens with Dark mode and Log out', async () => {
    serve()
    renderAt('/ankit')
    await openSettings()

    expect(await screen.findByRole('menuitem', { name: 'Dark mode' })).toBeInTheDocument()
    expect(await screen.findByRole('menuitem', { name: 'Log out' })).toBeInTheDocument()
  })

  test('2 · Dark mode switches the app to dark, and the item then reads Light mode', async () => {
    serve()
    renderAt('/ankit')
    await openSettings()
    fireEvent.click(await screen.findByRole('menuitem', { name: 'Dark mode' }))
    await openSettings()

    expect(await screen.findByRole('menuitem', { name: 'Light mode' })).toBeInTheDocument()
  })

  test('3 · Log out clears the token and the profile, and goes to /login', async () => {
    serve()
    const { store } = renderAt('/ankit')
    await openSettings()
    fireEvent.click(await screen.findByRole('menuitem', { name: 'Log out' }))

    expect(store.getState().auth.token).toBeNull()
    expect(store.getState().profile.user).toBeNull()
    expect(store.getState().profile.posts).toEqual([])
    expect(location()).toHaveTextContent('/login')
  })
})
