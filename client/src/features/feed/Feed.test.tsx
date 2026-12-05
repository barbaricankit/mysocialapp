import { fireEvent, screen, waitFor, within } from '@testing-library/react'
import { http } from 'lib/http'
import { loggedInState } from 'test/loggedInState'
import { makePost } from 'test/makePost'
import { renderWithProviders } from 'test/renderWithProviders'
import { Feed } from './Feed'

jest.mock('lib/http', () => ({ ...jest.requireActual('lib/http'), http: { get: jest.fn(), post: jest.fn() } }))
const get = http.get as jest.Mock

const renderFeed = (state = loggedInState()) => renderWithProviders(<Feed />, { preloadedState: state })

describe('Feed page', () => {
  afterEach(() => jest.resetAllMocks())

  test('shows a loading indicator while the feed loads', () => {
    get.mockReturnValue(new Promise(() => {}))
    renderFeed()

    expect(screen.getByRole('status', { name: 'Loading' })).toBeInTheDocument()
  })

  test('shows the error and fetches again on "Try again"', async () => {
    get.mockRejectedValue({ isAxiosError: true, response: { status: 500, data: { message: 'Server down' } } })
    renderFeed()

    expect(await screen.findByText('Server down')).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Try again' }))

    expect(get).toHaveBeenCalledTimes(2)
  })

  test('an empty feed suggests finding people to follow', async () => {
    get.mockResolvedValue({ data: { success: true, feeds: [] } })
    renderFeed()

    expect(await screen.findByRole('link', { name: /find people to follow/i })).toHaveAttribute(
      'href',
      '/discoverpeople',
    )
  })

  test('renders each post as an article, in server order', async () => {
    const rohit = { _id: 'u3', username: 'rohit', fullname: 'Rohit Sharma' }
    get.mockResolvedValue({
      data: { success: true, feeds: [makePost({ _id: 'p1' }), makePost({ _id: 'p2', user: rohit })] },
    })
    renderFeed()

    const articles = await screen.findAllByRole('article')
    expect(articles).toHaveLength(2)
    expect(within(articles[0]).getByText('Virat Kohli')).toBeInTheDocument()
    expect(within(articles[1]).getByText('Rohit Sharma')).toBeInTheDocument()
  })

  // T33.5 (Phase 6 CR3): a loaded feed shows at once and refreshes in the background.
  test('a feed already loaded shows at once, with no loader, and is fetched again in the background', () => {
    get.mockReturnValue(new Promise(() => {}))
    renderFeed({ ...loggedInState(), feed: { feeds: [makePost()], status: 'success', error: '' } })

    expect(screen.getAllByRole('article')).toHaveLength(1)
    expect(screen.queryByRole('status', { name: 'Loading' })).not.toBeInTheDocument()
    expect(get).toHaveBeenCalledTimes(1)
  })

  test('a failed background refresh keeps the posts, with no error', async () => {
    get.mockRejectedValue({ isAxiosError: true, response: { status: 500, data: { message: 'Server down' } } })
    renderFeed({ ...loggedInState(), feed: { feeds: [makePost()], status: 'success', error: '' } })

    await waitFor(() => expect(get).toHaveBeenCalledTimes(1))
    expect(screen.getAllByRole('article')).toHaveLength(1)
    expect(screen.queryByText('Server down')).not.toBeInTheDocument()
  })

  test('"What\'s on your mind?" opens the compose screen', () => {
    get.mockReturnValue(new Promise(() => {}))
    renderFeed()

    expect(screen.getByRole('link', { name: /what's on your mind\?/i })).toHaveAttribute('href', '/compose/tweet')
  })

  // A tab bar with a single tab is not rendered (Phase 6 Q12). Phase 11 adds "Following".
  test('shows no tab bar while "For You" is the only feed', () => {
    get.mockReturnValue(new Promise(() => {}))
    renderFeed()

    expect(screen.queryByRole('tablist')).not.toBeInTheDocument()
    expect(screen.queryByText('For You')).not.toBeInTheDocument()
  })
})
