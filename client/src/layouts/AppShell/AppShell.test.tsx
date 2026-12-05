import { fireEvent, screen, within } from '@testing-library/react'
import { useLocation } from 'react-router-dom'
import { makeStore } from '../../app/store'
import { renderWithProviders } from '../../test/renderWithProviders'
import { AppShell } from './AppShell'

const MOBILE = 375
const DESKTOP = 1280
const defaultWidth = window.innerWidth

const Location = () => <p data-testid="location">{useLocation().pathname}</p>

const renderShell = (width: number, route = '/') => {
  window.innerWidth = width
  const auth = {
    ...makeStore().getState().auth,
    token: 't0k3n',
    user: { _id: 'u1', username: 'ankit', fullname: 'Ankit Singhania' },
  }
  return renderWithProviders(
    <>
      <AppShell />
      <Location />
    </>,
    { route, preloadedState: { auth } },
  )
}

afterEach(() => {
  window.innerWidth = defaultWidth
})

describe('mobile shell (T9)', () => {
  const bottomNav = () => screen.getByRole('navigation', { name: 'Primary' })

  test('1. bottom nav has exactly Home, Search, Create post and Profile', () => {
    renderShell(MOBILE)

    const names = within(bottomNav())
      .getAllByRole('link')
      .map((link) => link.getAttribute('aria-label') ?? link.textContent)
    expect(names).toEqual(['Home', 'Search', 'Create post', 'Profile'])
  })

  test('2. bottom nav links point at the existing routes', () => {
    renderShell(MOBILE)

    const nav = within(bottomNav())
    expect(nav.getByRole('link', { name: 'Home' })).toHaveAttribute('href', '/')
    expect(nav.getByRole('link', { name: 'Search' })).toHaveAttribute('href', '/search')
    expect(nav.getByRole('link', { name: 'Create post' })).toHaveAttribute('href', '/compose/tweet')
    expect(nav.getByRole('link', { name: 'Profile' })).toHaveAttribute('href', '/ankit')
  })

  test('3. the link for the current route is marked aria-current="page"', () => {
    renderShell(MOBILE, '/search')

    const nav = within(bottomNav())
    expect(nav.getByRole('link', { name: 'Search' })).toHaveAttribute('aria-current', 'page')
    expect(nav.getByRole('link', { name: 'Home' })).not.toHaveAttribute('aria-current')
  })

  test('4. top header shows logo, notifications link and avatar', () => {
    renderShell(MOBILE)

    const header = within(screen.getByRole('banner'))
    expect(header.getByText('CricoTweet')).toBeInTheDocument()
    expect(header.getByRole('link', { name: 'Notifications' })).toHaveAttribute('href', '/u1/notifications')
    expect(header.getByText('AS')).toBeInTheDocument()
  })

  test('5. no desktop sidebar', () => {
    renderShell(MOBILE)

    expect(screen.queryByRole('navigation', { name: 'Sidebar' })).not.toBeInTheDocument()
  })
})

describe('desktop shell (T10)', () => {
  test('1. sidebar has Home, Notifications, Bookmarks, Profile and Create Post', () => {
    renderShell(DESKTOP)

    const sidebar = within(screen.getByRole('navigation', { name: 'Sidebar' }))
    expect(sidebar.getByRole('link', { name: 'Home' })).toHaveAttribute('href', '/')
    expect(sidebar.getByRole('link', { name: 'Notifications' })).toHaveAttribute('href', '/u1/notifications')
    expect(sidebar.getByRole('link', { name: 'Bookmarks' })).toHaveAttribute('href', '/ankit/bookmarks')
    expect(sidebar.getByRole('link', { name: 'Profile' })).toHaveAttribute('href', '/ankit')
    expect(sidebar.getByRole('link', { name: 'Create Post' })).toHaveAttribute('href', '/compose/tweet')
  })

  test('2. typing in the top search bar goes to /search with the text in the store', () => {
    jest.useFakeTimers() // the search box debounces an API call; never let it fire
    const { store } = renderShell(DESKTOP)

    fireEvent.change(screen.getByPlaceholderText(/find your friends/i), { target: { value: 'virat' } })

    expect(screen.getByTestId('location')).toHaveTextContent('/search')
    expect(store.getState().user.searchedText).toBe('virat')
    jest.useRealTimers()
  })

  test('3. no mobile bottom nav', () => {
    renderShell(DESKTOP)

    expect(screen.queryByRole('navigation', { name: 'Primary' })).not.toBeInTheDocument()
  })
})

describe('settings menu (T11)', () => {
  const openSettings = () => fireEvent.click(screen.getByRole('button', { name: 'Settings' }))

  test('1. Settings opens a menu with Dark mode and Log out', () => {
    renderShell(MOBILE)
    openSettings()

    expect(screen.getByRole('menuitem', { name: 'Dark mode' })).toBeInTheDocument()
    expect(screen.getByRole('menuitem', { name: 'Log out' })).toBeInTheDocument()
  })

  test('2. Dark mode toggles the colour mode', () => {
    renderShell(MOBILE)
    openSettings()
    fireEvent.click(screen.getByRole('menuitem', { name: 'Dark mode' }))
    openSettings()

    expect(screen.getByRole('menuitem', { name: 'Light mode' })).toBeInTheDocument()
  })

  test('3. Log out clears the token and lands on /login', () => {
    const { store } = renderShell(MOBILE)
    openSettings()
    fireEvent.click(screen.getByRole('menuitem', { name: 'Log out' }))

    expect(store.getState().auth.token).toBeNull()
    expect(screen.getByTestId('location')).toHaveTextContent('/login')
  })
})
