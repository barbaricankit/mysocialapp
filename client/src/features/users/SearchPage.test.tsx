import { act, fireEvent, screen, within } from '@testing-library/react'
import { http } from 'lib/http'
import { fanClub, searchResponse, virat } from 'test/makePerson'
import { auth, defaultWidth, MOBILE, renderApp, serverDown } from 'test/renderApp'
import type { Person } from 'types/user'

// The search page (Phase 8 Q6). The real app; only our server is faked. Every GET is left pending.

let post: jest.SpyInstance

type Answer = Person[] | 'fail' | Record<string, Promise<unknown>>
const serveSearch = (answer: Answer) =>
  post.mockImplementation((url: string, body: { searchedText: string }) => {
    if (url !== '/user/searchedUser') return new Promise(() => {})
    if (answer === 'fail') return Promise.reject(serverDown)
    if (Array.isArray(answer)) return Promise.resolve(searchResponse(answer))
    return answer[body.searchedText] ?? new Promise(() => {})
  })

const searchCalls = () => post.mock.calls.filter(([url]) => url === '/user/searchedUser')
const page = () => within(screen.getByRole('main'))
const box = () => page().getByRole('searchbox', { name: 'Search people' })
const type = (text: string) => fireEvent.change(box(), { target: { value: text } })
const wait = (ms: number) => act(async () => void jest.advanceTimersByTime(ms))
const results = () => page().findByRole('list', { name: 'Search results' })
const rows = () => within(page().getByRole('list', { name: 'Search results' })).getAllByRole('listitem')
const location = () => screen.getByTestId('location')

const deferred = () => {
  let resolve: (value: unknown) => void = () => {}
  const promise = new Promise((done) => (resolve = done))
  return { promise, resolve }
}

beforeEach(() => {
  jest.useFakeTimers()
  jest.spyOn(http, 'get').mockReturnValue(new Promise(() => {}))
  post = jest.spyOn(http, 'post')
})

afterEach(() => {
  jest.useRealTimers()
  jest.restoreAllMocks()
  window.innerWidth = defaultWidth
})

describe('Search page (T42)', () => {
  test('1 · on mobile: no app header, Search is the current tab, the box is focused', () => {
    renderApp('/search', { width: MOBILE })

    expect(screen.queryByRole('banner')).not.toBeInTheDocument()
    const nav = within(screen.getByRole('navigation', { name: 'Primary' }))
    expect(nav.getByRole('link', { name: 'Search' })).toHaveAttribute('aria-current', 'page')
    expect(box()).toHaveFocus()
  })

  test('2 · empty: a hint and a "Find friends" link, and no request', async () => {
    serveSearch([virat])
    renderApp('/search', { width: MOBILE })
    await wait(300)

    expect(page().getByText('Search for people by name or username')).toBeInTheDocument()
    expect(page().getByRole('link', { name: 'Find friends' })).toHaveAttribute('href', '/discoverpeople')
    expect(searchCalls()).toHaveLength(0)
  })

  test('3 · typing searches after 300ms, lists the people, and puts the text in the URL', async () => {
    serveSearch([virat, fanClub])
    renderApp('/search', { width: MOBILE })

    type('virat')
    await wait(300)
    await results()

    expect(searchCalls()).toEqual([['/user/searchedUser', { searchedText: 'virat' }, auth]])
    const items = rows()
    expect(items).toHaveLength(2)
    expect(items[0]).toHaveTextContent(/^V?Virat\s*vk18$/) // V = avatar initials
    expect(items[1]).toHaveTextContent(/^(VF)?Virat Fan Club\s*virat_fanclub$/)
    expect(location()).toHaveTextContent(/^\/search\?q=virat$/)
  })

  test('4 · results have no Follow button and no "@"', async () => {
    serveSearch([virat, fanClub])
    renderApp('/search', { width: MOBILE })

    type('virat')
    await wait(300)
    const list = await results()

    expect(within(list).queryByRole('button')).not.toBeInTheDocument()
    expect(list).not.toHaveTextContent('@')
  })

  test('5 · opening /search?q=virat fills the box and loads the results', async () => {
    serveSearch([virat, fanClub])
    renderApp('/search?q=virat', { width: MOBILE })

    expect(box()).toHaveValue('virat')
    await wait(300)
    await results()
    expect(searchCalls()).toHaveLength(1)
  })

  test('6 · "Clear search" empties and refocuses the box, and drops the results and the query', async () => {
    serveSearch([virat, fanClub])
    renderApp('/search?q=virat', { width: MOBILE })
    await wait(300)
    await results()

    fireEvent.click(page().getByRole('button', { name: 'Clear search' }))

    expect(box()).toHaveValue('')
    expect(box()).toHaveFocus()
    expect(page().queryByRole('list', { name: 'Search results' })).not.toBeInTheDocument()
    expect(page().queryByRole('button', { name: 'Clear search' })).not.toBeInTheDocument()
    expect(location()).toHaveTextContent(/^\/search$/)
  })

  test('7 · no matches', async () => {
    serveSearch([])
    renderApp('/search?q=zzz', { width: MOBILE })
    await wait(300)

    expect(await page().findByText("No people match 'zzz'")).toBeInTheDocument()
  })

  test('8 · a failure shows an error, and "Try again" asks again', async () => {
    serveSearch('fail')
    renderApp('/search?q=virat', { width: MOBILE })
    await wait(300)

    fireEvent.click(await page().findByRole('button', { name: 'Try again' }))
    await wait(0)

    expect(searchCalls()).toHaveLength(2)
  })

  test("9 · a row opens that person's profile", async () => {
    serveSearch([virat, fanClub])
    renderApp('/search?q=virat', { width: MOBILE })
    await wait(300)
    await results()

    fireEvent.click(within(rows()[0]).getByRole('link', { name: /Virat/ }))

    expect(location()).toHaveTextContent(/^\/vk18$/)
  })

  test('10 · an answer for older text never replaces newer results', async () => {
    const v = deferred()
    const vi = deferred()
    serveSearch({ v: v.promise, vi: vi.promise })
    renderApp('/search', { width: MOBILE })

    type('v')
    await wait(300)
    type('vi')
    await wait(300)
    await act(async () => vi.resolve(searchResponse([fanClub])))
    await act(async () => v.resolve(searchResponse([virat])))

    expect(rows()).toHaveLength(1)
    expect(rows()[0]).toHaveTextContent('Virat Fan Club')
  })

  test('11 · typing adds no history entries: Back leaves the search page', async () => {
    serveSearch([virat])
    renderApp('/', { width: MOBILE })
    fireEvent.click(within(screen.getByRole('navigation', { name: 'Primary' })).getByRole('link', { name: 'Search' }))

    for (const text of ['v', 'vi', 'vir']) {
      type(text)
      await wait(300)
    }
    fireEvent.click(screen.getByTestId('history-back'))

    expect(location()).toHaveTextContent(/^\/$/)
  })
})
