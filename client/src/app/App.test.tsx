import { screen } from '@testing-library/react'
import { loggedInState } from 'test/loggedInState'
import { renderWithProviders } from 'test/renderWithProviders'
import App from './App'
import { makeStore } from './store'

// Old private pages are stubbed: they fetch data on mount, and these tests only check routing.
jest.mock('features/old/feed/Feeds', () => ({ __esModule: true, default: () => 'Feed page' }))
jest.mock('features/old/user/SearchPage', () => ({ __esModule: true, default: () => 'Search page' }))
jest.mock('features/old/user/DiscoverPeople', () => ({ __esModule: true, default: () => 'Discover page' }))
jest.mock('features/old/tweet/AddNewTweet', () => ({ __esModule: true, default: () => 'Compose page' }))
jest.mock('features/old/profile/Profile', () => ({ __esModule: true, default: () => 'Profile page' }))
jest.mock('features/old/posts/PostPage', () => ({ __esModule: true, default: () => 'Post page' }))
jest.mock('features/old/notification/Notifications', () => ({ __esModule: true, default: () => 'Notifications page' }))
jest.mock('features/old/user/followers/Followers', () => ({ __esModule: true, default: () => 'Followers page' }))
jest.mock('features/old/user/following/Following', () => ({ __esModule: true, default: () => 'Following page' }))
jest.mock('features/old/profile/BookMarksPage', () => ({ __esModule: true, default: () => 'Bookmarks page' }))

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
    ['/compose/tweet', 'Compose page'],
    ['/ankit', 'Profile page'],
    ['/ankit/status/p1', 'Post page'],
    ['/u1/notifications', 'Notifications page'],
    ['/ankit/followers', 'Followers page'],
    ['/ankit/following', 'Following page'],
    ['/ankit/bookmarks', 'Bookmarks page'],
  ])('renders the matching page for %s', (route, page) => {
    renderWithProviders(<App />, { route, preloadedState: loggedInState() })

    expect(screen.getByText(page)).toBeInTheDocument()
  })
})
