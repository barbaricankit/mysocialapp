import { screen } from '@testing-library/react'
import { http } from 'lib/http'
import { loggedInState } from 'test/loggedInState'
import { renderWithProviders } from 'test/renderWithProviders'
import App from './App'
import { makeStore } from './store'

// Old private pages are stubbed: they fetch data on mount, and these tests only check routing.
jest.mock('features/feed/Feed', () => ({ Feed: () => 'Feed page' }))
jest.mock('features/old/user/SearchPage', () => ({ __esModule: true, default: () => 'Search page' }))
jest.mock('features/old/user/DiscoverPeople', () => ({ __esModule: true, default: () => 'Discover page' }))
jest.mock('features/post/PostDetail', () => ({ PostDetail: () => 'Post page' }))
jest.mock('features/old/user/followers/Followers', () => ({ __esModule: true, default: () => 'Followers page' }))
jest.mock('features/old/user/following/Following', () => ({ __esModule: true, default: () => 'Following page' }))

const expectLoginScreen = async () => expect(await screen.findByText('Welcome Back')).toBeInTheDocument()

describe('App routes and auth guard', () => {
  test.each(['/', '/search', '/ankit'])('redirects a logged-out user from %s to /login', async (route) => {
    renderWithProviders(<App />, { route })

    await expectLoginScreen()
  })

  test('shows a private page inside the app shell when the user is logged in', () => {
    renderWithProviders(<App />, { route: '/', preloadedState: loggedInState() })

    expect(screen.getByText('Feed page')).toBeInTheDocument()
    expect(screen.getByRole('navigation', { name: 'Sidebar' })).toBeInTheDocument()
  })

  test('redirects to /login when the saved token fails verification', async () => {
    localStorage.setItem('token', JSON.stringify({ token: 'expired' }))
    const auth = { ...makeStore().getState().auth, status: 'error' }

    renderWithProviders(<App />, { route: '/', preloadedState: { auth } })

    await expectLoginScreen()
  })

  test.each([
    ['/login', () => screen.getByText('Welcome Back')],
    ['/signin', () => screen.getByPlaceholderText('Username or email')],
    ['/signup', () => screen.getByPlaceholderText('Username')],
  ])('renders %s without the app shell', (route, findPageContent) => {
    renderWithProviders(<App />, { route })

    expect(findPageContent()).toBeInTheDocument()
    expect(screen.queryByRole('navigation')).not.toBeInTheDocument()
    expect(screen.queryByRole('banner')).not.toBeInTheDocument()
  })

  test.each([
    ['/', 'Feed page'],
    ['/search', 'Search page'],
    ['/discoverpeople', 'Discover page'],
    ['/compose/tweet', 'Create a Post'], // the real page: it makes no request on open
    ['/ankit/status/p1', 'Post page'],
    ['/ankit/followers', 'Followers page'],
    ['/ankit/following', 'Following page'],
  ])('renders the matching page for %s', (route, page) => {
    renderWithProviders(<App />, { route, preloadedState: loggedInState() })

    expect(screen.getByText(page)).toBeInTheDocument()
  })

  // The real profile and notifications pages; their requests are held so nothing reaches the network.
  test.each([
    ['/ankit', '/profile/posts/ankit'],
    ['/ankit/bookmarks', '/profile/posts/ankit'],
    ['/notifications', '/notification'],
  ])('renders the real page for %s', (route, request) => {
    const get = jest.spyOn(http, 'get').mockReturnValue(new Promise(() => {}))
    renderWithProviders(<App />, { route, preloadedState: loggedInState() })

    expect(screen.getByRole('status', { name: 'Loading' })).toBeInTheDocument()
    expect(get.mock.calls[0][0]).toBe(request)
    jest.restoreAllMocks()
  })
})
