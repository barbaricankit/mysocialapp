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
    expect(header.getByRole('link', { name: 'Notifications' })).toHaveAttribute('href', '/u1/notifications')
    expect(header.getByText('AS')).toBeInTheDocument()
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
    expect(sidebar.getByRole('link', { name: 'Notifications' })).toHaveAttribute('href', '/u1/notifications')
    expect(sidebar.getByRole('link', { name: 'Bookmarks' })).toHaveAttribute('href', '/ankit/bookmarks')
    expect(sidebar.getByRole('link', { name: 'Profile' })).toHaveAttribute('href', '/ankit')
    expect(sidebar.getByRole('link', { name: 'Create Post' })).toHaveAttribute('href', '/compose/tweet')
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

describe('Settings menu', () => {
  // Chakra animates the menu open, so items become visible asynchronously.
  const openSettings = () => fireEvent.click(screen.getByRole('button', { name: 'Settings' }))

  test('opens with Dark mode and Log out options', async () => {
    renderShell(MOBILE)
    openSettings()

    expect(await screen.findByRole('menuitem', { name: 'Dark mode' })).toBeInTheDocument()
    expect(await screen.findByRole('menuitem', { name: 'Log out' })).toBeInTheDocument()
  })

  test('Dark mode switches the app to dark, and the option then reads Light mode', async () => {
    renderShell(MOBILE)
    openSettings()
    fireEvent.click(await screen.findByRole('menuitem', { name: 'Dark mode' }))
    openSettings()

    expect(await screen.findByRole('menuitem', { name: 'Light mode' })).toBeInTheDocument()
  })

  test('Log out clears the token and redirects to /login', async () => {
    const { store } = renderShell(MOBILE)
    openSettings()
    fireEvent.click(await screen.findByRole('menuitem', { name: 'Log out' }))

    expect(store.getState().auth.token).toBeNull()
    expect(screen.getByTestId('location')).toHaveTextContent('/login')
  })
})
