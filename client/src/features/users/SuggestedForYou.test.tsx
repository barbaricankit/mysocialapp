import { fireEvent, screen, waitFor, within } from '@testing-library/react'
import { http } from 'lib/http'
import { bob, carol, dan, erin, frank, suggestionsResponse } from 'test/makePerson'
import { auth, defaultWidth, DESKTOP, renderApp, serverDown } from 'test/renderApp'

// The desktop right rail's "Suggested for you" card (Phase 8 Q3). The real app; only our server is faked.

let get: jest.SpyInstance
let post: jest.SpyInstance

type Reply = ReturnType<typeof suggestionsResponse> | 'fail'
// Answers GET /follow with `reply`; every other request (feed, profile, notifications) stays pending.
const serve = (reply: Reply = suggestionsResponse([carol, dan, erin, frank, bob])) => {
  get.mockImplementation((url: string) => {
    if (url !== '/follow') return new Promise(() => {})
    return reply === 'fail' ? Promise.reject(serverDown) : Promise.resolve(reply)
  })
  post.mockReturnValue(Promise.resolve({ data: { success: true } }))
}

const followCalls = () => get.mock.calls.filter(([url]) => url === '/follow')
const rail = () => within(screen.getByRole('complementary'))
const card = () => rail().findByRole('list', { name: 'Suggested for you' })
const rows = () => within(rail().getByRole('list', { name: 'Suggested for you' })).getAllByRole('listitem')

beforeEach(() => {
  get = jest.spyOn(http, 'get')
  post = jest.spyOn(http, 'post')
})

afterEach(() => {
  jest.restoreAllMocks()
  window.innerWidth = defaultWidth
})

describe('Right rail "Suggested for you" (T43)', () => {
  test.each(['/', '/ankit', '/notifications'])('1 · %s has the rail with "Suggested for you"', async (route) => {
    serve()
    renderApp(route, { width: DESKTOP })

    await card()
    expect(rail().getByRole('heading', { name: 'Suggested for you' })).toBeInTheDocument()
    expect(followCalls()).toEqual([['/follow', auth]])
  })

  test('2 · three people with Follow, no "@", then "See all"', async () => {
    serve()
    renderApp('/', { width: DESKTOP })

    await card()
    const items = rows()
    expect(items).toHaveLength(3)
    expect(items[0]).toHaveTextContent(/Carol White\s*carol/)
    items.forEach((item) => expect(within(item).getByRole('button', { name: 'Follow' })).toBeInTheDocument())
    expect(rail().getByRole('list', { name: 'Suggested for you' })).not.toHaveTextContent('@')
    expect(rail().getByRole('link', { name: 'See all' })).toHaveAttribute('href', '/discoverpeople')
  })

  test('3 · Follow flips to Following, posts the follow, and the row stays', async () => {
    serve()
    renderApp('/', { width: DESKTOP })
    await card()

    fireEvent.click(within(rows()[0]).getByRole('button', { name: 'Follow' }))

    const button = within(rows()[0]).getByRole('button', { name: 'Following' })
    expect(button).toHaveAttribute('aria-pressed', 'true')
    expect(post).toHaveBeenCalledWith('/follow', { followId: carol._id }, auth)
    expect(rows()[0]).toHaveTextContent('Carol White')
  })

  test.each<[string, Reply]>([
    ['the request fails', 'fail'],
    ['there is no one to suggest', suggestionsResponse([])],
  ])('4 · %s: no card and no error', async (_, reply) => {
    serve(reply)
    renderApp('/', { width: DESKTOP })

    await waitFor(() => expect(followCalls()).toHaveLength(1))
    await waitFor(() => expect(screen.queryByText('Suggested for you')).not.toBeInTheDocument())
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
  })

  test('5 · Find Friends has no card in the rail', async () => {
    serve()
    renderApp('/discoverpeople', { width: DESKTOP })

    await screen.findByRole('list', { name: 'People to follow' })
    expect(screen.queryByText('Suggested for you')).not.toBeInTheDocument()
  })

  test('6 · below 1200px there is no rail, and no request for it', () => {
    serve()
    renderApp('/', { width: 1100 })

    expect(screen.queryByRole('complementary')).not.toBeInTheDocument()
    expect(followCalls()).toHaveLength(0)
  })
})
