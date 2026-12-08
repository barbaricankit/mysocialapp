import { fireEvent, screen, within } from '@testing-library/react'
import { http } from 'lib/http'
import { carol, dan, suggestionsResponse } from 'test/makePerson'
import { auth, defaultWidth, MOBILE, renderApp, serverDown } from 'test/renderApp'

// Find Friends at /discoverpeople (Phase 8 Q7). The real app; only our server is faked.

let get: jest.SpyInstance
let post: jest.SpyInstance

type Reply = ReturnType<typeof suggestionsResponse> | 'pending' | 'fail'
const serve = (reply: Reply = suggestionsResponse([carol, dan])) =>
  get.mockImplementation((url: string) => {
    if (url !== '/follow' || reply === 'pending') return new Promise(() => {})
    return reply === 'fail' ? Promise.reject(serverDown) : Promise.resolve(reply)
  })

const followCalls = () => get.mock.calls.filter(([url]) => url === '/follow')
const page = () => within(screen.getByRole('main'))
const loaded = () => page().findByRole('list', { name: 'People to follow' })
const rows = () => within(page().getByRole('list', { name: 'People to follow' })).getAllByRole('listitem')
const location = () => screen.getByTestId('location')

beforeEach(() => {
  get = jest.spyOn(http, 'get')
  post = jest.spyOn(http, 'post')
})

afterEach(() => {
  jest.restoreAllMocks()
  window.innerWidth = defaultWidth
})

describe('Find Friends (T44)', () => {
  test('1 · one request, the heading, the subtitle, and a row per person with Follow', async () => {
    serve()
    renderApp('/discoverpeople', { width: MOBILE })

    await loaded()
    expect(followCalls()).toEqual([['/follow', auth]])
    expect(page().getByRole('heading', { level: 1, name: 'Find Friends' })).toBeInTheDocument()
    expect(screen.queryByRole('banner')).not.toBeInTheDocument() // its own header is the top bar
    expect(page().getByText('Discover cricket lovers to follow')).toBeInTheDocument()
    const items = rows()
    expect(items).toHaveLength(2)
    expect(items[0]).toHaveTextContent(/Carol White\s*carol/)
    expect(items[1]).toHaveTextContent(/Dan Brown\s*dan/)
    expect(page().getByRole('list', { name: 'People to follow' })).not.toHaveTextContent('@')
    items.forEach((item) => expect(within(item).getByRole('button', { name: 'Follow' })).toBeInTheDocument())
  })

  test("2 · the header's Search opens the search page", async () => {
    serve()
    renderApp('/discoverpeople', { width: MOBILE })
    await loaded()

    fireEvent.click(page().getByRole('button', { name: 'Search' }))

    expect(location()).toHaveTextContent(/^\/search$/)
  })

  test('3 · Follow flips to Following, posts the follow, and the row stays', async () => {
    serve()
    post.mockResolvedValue({ data: { success: true } })
    renderApp('/discoverpeople', { width: MOBILE })
    await loaded()

    fireEvent.click(within(rows()[0]).getByRole('button', { name: 'Follow' }))

    expect(within(rows()[0]).getByRole('button', { name: 'Following' })).toHaveAttribute('aria-pressed', 'true')
    expect(post).toHaveBeenCalledWith('/follow', { followId: carol._id }, auth)
    expect(rows()).toHaveLength(2)
  })

  test('4 · a failed follow goes back to Follow with a toast', async () => {
    serve()
    post.mockRejectedValue(serverDown)
    renderApp('/discoverpeople', { width: MOBILE })
    await loaded()

    fireEvent.click(within(rows()[0]).getByRole('button', { name: 'Follow' }))

    expect(await screen.findByText("Couldn't follow carol")).toBeInTheDocument()
    expect(within(rows()[0]).getByRole('button', { name: 'Follow' })).toHaveAttribute('aria-pressed', 'false')
  })

  test('5 · nobody left to follow', async () => {
    serve(suggestionsResponse([]))
    renderApp('/discoverpeople', { width: MOBILE })

    expect(await page().findByText("You're following everyone")).toBeInTheDocument()
  })

  test('6a · a loading status while it loads', () => {
    serve('pending')
    renderApp('/discoverpeople', { width: MOBILE })

    expect(page().getByRole('status', { name: 'Loading' })).toBeInTheDocument()
    expect(followCalls()).toHaveLength(1) // the loader is ours, not another page's
  })

  test('6b · a failure shows an error, and "Try again" asks again', async () => {
    serve('fail')
    renderApp('/discoverpeople', { width: MOBILE })

    fireEvent.click(await page().findByRole('button', { name: 'Try again' }))

    expect(followCalls()).toHaveLength(2)
  })
})
