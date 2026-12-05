import { screen, within } from '@testing-library/react'
import App from 'app/App'
import { makeStore } from 'app/store'
import { http } from 'lib/http'
import { loggedInState } from 'test/loggedInState'
import { renderWithProviders } from 'test/renderWithProviders'

// Where the loader appears (Phase 6 CR2): in the area that is loading, never over the sidebar.
// The exact centring is visual and is checked in the browser.

const DESKTOP = 1280
const defaultWidth = window.innerWidth
const loader = () => screen.getByRole('status', { name: 'Loading' })
const profile = { _id: 'u1', username: 'ankit', fullname: 'Ankit Singhania', bio: '', followers: [], following: [] }

beforeEach(() => {
  window.innerWidth = DESKTOP
})

afterEach(() => {
  jest.restoreAllMocks()
  localStorage.clear()
  window.innerWidth = defaultWidth
})

describe('Loader placement (T32)', () => {
  test('1 · while the feed loads, it is inside the main column', () => {
    jest.spyOn(http, 'get').mockReturnValue(new Promise(() => {}))
    renderWithProviders(<App />, { route: '/', preloadedState: loggedInState() })

    expect(screen.getByRole('main')).toContainElement(loader())
  })

  test('2 · while bookmarks load, it is inside the Bookmarks tab, under the profile header', async () => {
    jest
      .spyOn(http, 'get')
      .mockImplementation((url: string) =>
        url === '/bookmarks' ? new Promise(() => {}) : Promise.resolve({ data: { success: true, user: profile, posts: [] } }),
      )
    renderWithProviders(<App />, { route: '/ankit/bookmarks', preloadedState: loggedInState() })

    const main = within(screen.getByRole('main'))
    expect(await main.findByRole('heading', { name: 'Ankit Singhania' })).toBeInTheDocument()
    expect(main.getByRole('tabpanel')).toContainElement(loader())
  })

  test('3 · while a post loads, it is inside the main column', () => {
    jest.spyOn(http, 'get').mockReturnValue(new Promise(() => {}))
    renderWithProviders(<App />, { route: '/virat/status/p1', preloadedState: loggedInState() })

    expect(screen.getByRole('main')).toContainElement(loader())
  })

  test('4 · while a saved login is checked, it covers the screen and no shell is shown', () => {
    localStorage.setItem('token', JSON.stringify({ token: 'saved' }))
    const auth = { ...makeStore().getState().auth, status: 'loading' }
    renderWithProviders(<App />, { route: '/', preloadedState: { auth } })

    expect(loader()).toBeInTheDocument()
    expect(screen.queryByRole('main')).not.toBeInTheDocument()
    expect(screen.queryByRole('navigation')).not.toBeInTheDocument()
  })
})
