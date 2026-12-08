import { fireEvent, screen, within } from '@testing-library/react'
import { http } from 'lib/http'
import { defaultWidth, DESKTOP, MOBILE, renderApp } from 'test/renderApp'
import type { ProfileUser } from 'types/user'

// Phase 8 CR2 (Back on the profile cover) and CR3 (Profile nav item on your own profile).
// The real app; only our server is faked.

const ankit: ProfileUser = { _id: 'u1', username: 'ankit', fullname: 'Ankit Singhania', followers: [], following: [] }
const bob: ProfileUser = { _id: 'u2', username: 'bob', fullname: 'Bob Jones', followers: [], following: [] }
const profiles: Record<string, ProfileUser> = { ankit, bob }

// Answers GET /profile/posts/:username; everything else (feed, rail, follow lists) stays pending.
const serveProfiles = () =>
  jest.spyOn(http, 'get').mockImplementation((url: string) => {
    const user = profiles[url.replace('/profile/posts/', '')]
    return user ? Promise.resolve({ data: { success: true, user, posts: [] } }) : new Promise(() => {})
  })

const page = () => within(screen.getByRole('main'))
const profileLoaded = (name: string) => page().findByRole('heading', { level: 1, name })
const location = () => screen.getByTestId('location')
const bottomNav = () => within(screen.getByRole('navigation', { name: 'Primary' }))
const sidebar = () => within(screen.getByRole('navigation', { name: 'Sidebar' }))

beforeEach(() => {
  serveProfiles()
  jest.spyOn(http, 'post').mockReturnValue(new Promise(() => {}))
})

afterEach(() => {
  jest.restoreAllMocks()
  window.innerWidth = defaultWidth
})

describe('Back on the profile cover (T46)', () => {
  test.each([MOBILE, DESKTOP])("1 · at %ipx, someone's profile opened directly has Back", async (width) => {
    renderApp('/bob', { width })

    await profileLoaded('Bob Jones')
    expect(page().getByRole('button', { name: 'Back' })).toBeInTheDocument()
  })

  test('2 · your own profile, not opened from the nav, has Back too', async () => {
    renderApp('/ankit', { width: MOBILE })

    await profileLoaded('Ankit Singhania')
    expect(page().getByRole('button', { name: 'Back' })).toBeInTheDocument()
  })

  test('3 · opened from the bottom nav: no Back', async () => {
    renderApp('/', { width: MOBILE })

    fireEvent.click(bottomNav().getByRole('link', { name: 'Profile' }))

    await profileLoaded('Ankit Singhania')
    expect(page().queryByRole('button', { name: 'Back' })).not.toBeInTheDocument()
  })

  test("4 · opened from the sidebar: no Back", async () => {
    renderApp('/', { width: DESKTOP })

    fireEvent.click(sidebar().getByRole('link', { name: 'Profile' }))

    await profileLoaded('Ankit Singhania')
    expect(page().queryByRole('button', { name: 'Back' })).not.toBeInTheDocument()
  })

  test('5 · Back on a profile opened as the first page goes home', async () => {
    renderApp('/bob', { width: MOBILE })
    await profileLoaded('Bob Jones')

    fireEvent.click(page().getByRole('button', { name: 'Back' }))

    expect(location()).toHaveTextContent(/^\/$/)
  })
})

describe('Profile nav item on your own profile (T47)', () => {
  test.each(['/ankit', '/ankit/bookmarks', '/ankit/followers', '/ankit/following'])(
    "1 · at 375px, %s marks the bottom nav's Profile as current",
    (route) => {
      renderApp(route, { width: MOBILE })

      expect(bottomNav().getByRole('link', { name: 'Profile' })).toHaveAttribute('aria-current', 'page')
    },
  )

  test.each(['/ankit', '/ankit/followers', '/ankit/following'])(
    "2 · at 1280px, %s marks the sidebar's Profile as current",
    (route) => {
      renderApp(route, { width: DESKTOP })

      expect(sidebar().getByRole('link', { name: 'Profile' })).toHaveAttribute('aria-current', 'page')
    },
  )

  test("3 · at 1280px, /ankit/bookmarks marks only Bookmarks as current", () => {
    renderApp('/ankit/bookmarks', { width: DESKTOP })

    expect(sidebar().getByRole('link', { name: 'Bookmarks' })).toHaveAttribute('aria-current', 'page')
    expect(sidebar().getByRole('link', { name: 'Profile' })).not.toHaveAttribute('aria-current')
  })

  test.each(['/bob', '/bob/followers'])("4 · someone else's %s marks no Profile item", (route) => {
    renderApp(route, { width: MOBILE })

    expect(bottomNav().getByRole('link', { name: 'Profile' })).not.toHaveAttribute('aria-current')
  })
})

describe('No app header on profile pages on mobile (T48)', () => {
  test.each(['/ankit', '/ankit/bookmarks', '/bob'])('1 · at 375px, %s has no app header but keeps the bottom nav', (route) => {
    renderApp(route, { width: MOBILE })

    expect(screen.queryByRole('banner')).not.toBeInTheDocument()
    expect(screen.getByRole('navigation', { name: 'Primary' })).toBeInTheDocument()
  })

  test('2 · the feed keeps the app header', () => {
    renderApp('/', { width: MOBILE })

    expect(screen.getByRole('banner')).toBeInTheDocument()
  })
})
