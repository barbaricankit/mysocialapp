import { fireEvent, screen, within } from '@testing-library/react'
import { useLocation } from 'react-router-dom'
import { loggedInState } from 'test/loggedInState'
import { renderWithProviders } from 'test/renderWithProviders'
import { AppShell } from './AppShell'

const MOBILE = 375
const DESKTOP = 1280
const defaultWidth = window.innerWidth

const Location = () => <p data-testid="location">{useLocation().pathname}</p>

const renderShell = (width: number, route = '/') => {
  window.innerWidth = width
  return renderWithProviders(
    <>
      <AppShell />
      <Location />
    </>,
    { route, preloadedState: loggedInState() },
  )
}

afterEach(() => {
  window.innerWidth = defaultWidth
})

describe('AppShell on mobile', () => {
  const bottomNav = () => screen.getByRole('navigation', { name: 'Primary' })

  test('bottom nav shows only Home, Search, Create post and Profile, in that order', () => {
    renderShell(MOBILE)

    const names = within(bottomNav())
      .getAllByRole('link')
      .map((link) => link.getAttribute('aria-label') ?? link.textContent)
    expect(names).toEqual(['Home', 'Search', 'Create post', 'Profile'])
  })

  test('bottom nav links point to the existing routes', () => {
    renderShell(MOBILE)

    const nav = within(bottomNav())
    expect(nav.getByRole('link', { name: 'Home' })).toHaveAttribute('href', '/')
    expect(nav.getByRole('link', { name: 'Search' })).toHaveAttribute('href', '/search')
    expect(nav.getByRole('link', { name: 'Create post' })).toHaveAttribute('href', '/compose/tweet')
    expect(nav.getByRole('link', { name: 'Profile' })).toHaveAttribute('href', '/ankit')
  })

  test('marks the link for the current route with aria-current="page"', () => {
    renderShell(MOBILE, '/search')

    const nav = within(bottomNav())
    expect(nav.getByRole('link', { name: 'Search' })).toHaveAttribute('aria-current', 'page')
    expect(nav.getByRole('link', { name: 'Home' })).not.toHaveAttribute('aria-current')
  })

  test('header shows the logo, a notifications link and the user avatar', () => {
    renderShell(MOBILE)

    const header = within(screen.getByRole('banner'))
    expect(header.getByText('CricoTweet')).toBeInTheDocument()
    expect(header.getByRole('link', { name: 'Notifications' })).toHaveAttribute('href', '/notifications')
    expect(header.getByText('AS')).toBeInTheDocument()
  })

  test('T40.1 · /notifications has no app header, but keeps the bottom nav', () => {
    renderShell(MOBILE, '/notifications')

    expect(screen.queryByRole('banner')).not.toBeInTheDocument()
    expect(screen.getByRole('navigation', { name: 'Primary' })).toBeInTheDocument()
  })

  test('T40.2 · the feed still has the app header', () => {
    renderShell(MOBILE, '/')

    expect(screen.getByRole('banner')).toBeInTheDocument()
  })

  test('does not render the desktop sidebar', () => {
    renderShell(MOBILE)

    expect(screen.queryByRole('navigation', { name: 'Sidebar' })).not.toBeInTheDocument()
  })

  test('a post detail page is full-screen: no bottom nav and no logo header', () => {
    renderShell(MOBILE, '/virat/status/p1')

    expect(screen.queryByRole('navigation', { name: 'Primary' })).not.toBeInTheDocument()
    expect(screen.queryByRole('banner')).not.toBeInTheDocument()
  })

  test('the Create post page is full-screen too', () => {
    renderShell(MOBILE, '/compose/tweet')

    expect(screen.queryByRole('navigation', { name: 'Primary' })).not.toBeInTheDocument()
    expect(screen.queryByRole('banner')).not.toBeInTheDocument()
  })
})

describe('AppShell on desktop', () => {
  test('sidebar links to Home, Notifications, Bookmarks, Profile and Create Post', () => {
    renderShell(DESKTOP)

    const sidebar = within(screen.getByRole('navigation', { name: 'Sidebar' }))
    expect(sidebar.getByRole('link', { name: 'Home' })).toHaveAttribute('href', '/')
    expect(sidebar.getByRole('link', { name: 'Notifications' })).toHaveAttribute('href', '/notifications')
    expect(sidebar.getByRole('link', { name: 'Bookmarks' })).toHaveAttribute('href', '/ankit/bookmarks')
    expect(sidebar.getByRole('link', { name: 'Profile' })).toHaveAttribute('href', '/ankit')
    expect(sidebar.getByRole('link', { name: 'Create Post' })).toHaveAttribute('href', '/compose/tweet')
  })

  test("on /notifications the sidebar's Notifications link is the current page", () => {
    renderShell(DESKTOP, '/notifications')

    const sidebar = within(screen.getByRole('navigation', { name: 'Sidebar' }))
    expect(sidebar.getByRole('link', { name: 'Notifications' })).toHaveAttribute('aria-current', 'page')
  })

  test.each(['/notifications', '/ankit', '/virat/status/p1'])(
    'T40.3 · %s has no top search bar, but keeps the sidebar',
    (route) => {
      renderShell(DESKTOP, route)

      expect(screen.queryByPlaceholderText(/find your friends/i)).not.toBeInTheDocument()
      expect(screen.getByRole('navigation', { name: 'Sidebar' })).toBeInTheDocument()
    },
  )

  test('T40.4 · the feed still has the top search bar', () => {
    renderShell(DESKTOP, '/')

    expect(screen.getByPlaceholderText(/find your friends/i)).toBeInTheDocument()
  })

  test('typing in the top search bar opens /search and saves the text in the store', () => {
    jest.useFakeTimers() // the search box debounces an API call; never let it fire
    const { store } = renderShell(DESKTOP)

    fireEvent.change(screen.getByPlaceholderText(/find your friends/i), { target: { value: 'virat' } })

    expect(screen.getByTestId('location')).toHaveTextContent('/search')
    expect(store.getState().user.searchedText).toBe('virat')
    jest.useRealTimers()
  })

  test('does not render the mobile bottom nav', () => {
    renderShell(DESKTOP)

    expect(screen.queryByRole('navigation', { name: 'Primary' })).not.toBeInTheDocument()
  })
})

// The ⚙ menu moved onto your own profile in Phase 6 (tested there, T29).
describe('Settings menu is no longer in the shell', () => {
  test('mobile header has no Settings button (T9.9)', () => {
    renderShell(MOBILE, '/ankit')

    expect(screen.getByRole('navigation', { name: 'Primary' })).toBeInTheDocument()
    expect(within(screen.getByRole('banner')).queryByRole('button', { name: 'Settings' })).not.toBeInTheDocument()
  })

  test('desktop sidebar has no Settings button (T10.5)', () => {
    renderShell(DESKTOP)

    expect(screen.queryByRole('button', { name: 'Settings' })).not.toBeInTheDocument()
  })
})
