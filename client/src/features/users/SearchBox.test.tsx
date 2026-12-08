import { act, fireEvent, screen, within } from '@testing-library/react'
import { http } from 'lib/http'
import { fanClub, makePerson, searchResponse, virat } from 'test/makePerson'
import { auth, defaultWidth, DESKTOP, renderApp, TABLET } from 'test/renderApp'
import type { Person } from 'types/user'

// The desktop search box above the feed, with its typeahead dropdown (Phase 8 Q2, Q5).
// The real app at `/`; only our server is faked. Every GET (feed, suggestions) is left pending.

let post: jest.SpyInstance

// Answers each search with `results`, or with what `answers` holds for that exact text.
const serveSearch = (results: Person[] | Record<string, Promise<unknown>>) =>
  post.mockImplementation((url: string, body: { searchedText: string }) => {
    if (url !== '/user/searchedUser') return new Promise(() => {})
    if (Array.isArray(results)) return Promise.resolve(searchResponse(results))
    return results[body.searchedText] ?? new Promise(() => {})
  })

const searchCalls = () => post.mock.calls.filter(([url]) => url === '/user/searchedUser')
const box = () => screen.getByRole('combobox', { name: 'Search people' })
const type = (text: string) => fireEvent.change(box(), { target: { value: text } })
const wait = (ms: number) => act(async () => void jest.advanceTimersByTime(ms))
const listbox = () => screen.getByRole('listbox')
const options = () => within(listbox()).getAllByRole('option')
const location = () => screen.getByTestId('location')

const searchFor = async (text: string) => {
  type(text)
  await wait(300)
  return screen.findByRole('listbox')
}

// A promise the test settles later, to answer requests out of order.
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

describe('Desktop search dropdown (T41)', () => {
  test.each([DESKTOP, TABLET])('1 · at %ipx the feed has a closed "Search people" combobox', (width) => {
    renderApp('/', { width })

    expect(box()).toHaveAttribute('aria-expanded', 'false')
    expect(box()).toHaveAttribute('placeholder', 'Search people')
  })

  test.each(['/ankit', '/notifications'])('2 · %s has no search box', (route) => {
    renderApp(route)

    expect(screen.queryByRole('combobox', { name: 'Search people' })).not.toBeInTheDocument()
  })

  test('3 · no request before 300ms', async () => {
    serveSearch([virat, fanClub])
    renderApp('/')

    type('virat')
    await wait(299)

    expect(searchCalls()).toHaveLength(0)
  })

  test('4 · after 300ms, one request and a listbox of people, then "Search for"', async () => {
    serveSearch([virat, fanClub])
    renderApp('/')

    await searchFor('virat')

    expect(searchCalls()).toEqual([['/user/searchedUser', { searchedText: 'virat' }, auth]])
    expect(box()).toHaveAttribute('aria-expanded', 'true')
    expect(box()).toHaveAttribute('aria-controls', listbox().id)
    const items = options()
    expect(items).toHaveLength(3)
    expect(items[0]).toHaveTextContent(/^V?Virat\s*vk18$/) // V = avatar initials
    expect(items[1]).toHaveTextContent(/^(VF)?Virat Fan Club\s*virat_fanclub$/)
    expect(items[2]).toHaveTextContent("Search for 'virat'")
  })

  test('5 · no "@" and no buttons in the list', async () => {
    serveSearch([virat, fanClub])
    renderApp('/')

    await searchFor('virat')

    expect(listbox()).not.toHaveTextContent('@')
    expect(within(listbox()).queryByRole('button')).not.toBeInTheDocument()
  })

  test('6 · shows at most 5 people', async () => {
    serveSearch(Array.from({ length: 8 }, (_, i) => makePerson(`v${i}`, `virat${i}`, `Virat ${i}`)))
    renderApp('/')

    await searchFor('virat')

    expect(options()).toHaveLength(6)
    expect(options()[5]).toHaveTextContent("Search for 'virat'")
  })

  test('7 · an answer for older text never replaces newer results', async () => {
    const v = deferred()
    const vi = deferred()
    serveSearch({ v: v.promise, vi: vi.promise })
    renderApp('/')

    type('v')
    await wait(300)
    type('vi')
    await wait(300)
    await act(async () => vi.resolve(searchResponse([fanClub])))
    await act(async () => v.resolve(searchResponse([virat])))

    expect(options()[0]).toHaveTextContent('Virat Fan Club')
    expect(listbox()).not.toHaveTextContent('vk18')
  })

  test('8 · ↓ and ↑ move the highlighted option', async () => {
    serveSearch([virat, fanClub])
    renderApp('/')
    await searchFor('virat')

    fireEvent.keyDown(box(), { key: 'ArrowDown' })
    fireEvent.keyDown(box(), { key: 'ArrowDown' })

    expect(box()).toHaveAttribute('aria-activedescendant', options()[1].id)
    expect(options()[1]).toHaveAttribute('aria-selected', 'true')
    expect(options()[0]).toHaveAttribute('aria-selected', 'false')

    fireEvent.keyDown(box(), { key: 'ArrowUp' })

    expect(box()).toHaveAttribute('aria-activedescendant', options()[0].id)
  })

  test('9 · Enter on a highlighted person opens their profile', async () => {
    serveSearch([virat, fanClub])
    renderApp('/')
    await searchFor('virat')

    fireEvent.keyDown(box(), { key: 'ArrowDown' })
    fireEvent.keyDown(box(), { key: 'Enter' })

    expect(location()).toHaveTextContent(/^\/vk18$/)
  })

  test('10 · clicking a person opens their profile', async () => {
    serveSearch([virat, fanClub])
    renderApp('/')
    await searchFor('virat')

    fireEvent.click(options()[1])

    expect(location()).toHaveTextContent(/^\/virat_fanclub$/)
  })

  test('11a · "Search for" opens the search page with the text', async () => {
    serveSearch([virat, fanClub])
    renderApp('/')
    await searchFor('virat')

    fireEvent.click(options()[2])

    expect(location()).toHaveTextContent(/^\/search\?q=virat$/)
  })

  test('11b · Enter with nothing highlighted acts as "Search for"', async () => {
    serveSearch([virat, fanClub])
    renderApp('/')
    await searchFor('virat')

    fireEvent.keyDown(box(), { key: 'Enter' })

    expect(location()).toHaveTextContent(/^\/search\?q=virat$/)
  })

  test('12 · Escape closes the list and keeps the text', async () => {
    serveSearch([virat, fanClub])
    renderApp('/')
    await searchFor('virat')

    fireEvent.keyDown(box(), { key: 'Escape' })

    expect(screen.queryByRole('listbox')).not.toBeInTheDocument()
    expect(box()).toHaveAttribute('aria-expanded', 'false')
    expect(box()).toHaveValue('virat')
  })

  test('13 · a click outside closes the list', async () => {
    serveSearch([virat, fanClub])
    renderApp('/')
    await searchFor('virat')

    fireEvent.mouseDown(document.body)

    expect(screen.queryByRole('listbox')).not.toBeInTheDocument()
  })

  test('14 · no matches: "No people found", and "Search for" stays', async () => {
    serveSearch([])
    renderApp('/')

    await searchFor('zzz')

    expect(listbox()).toHaveTextContent('No people found')
    expect(options()).toHaveLength(1)
    expect(options()[0]).toHaveTextContent("Search for 'zzz'")
  })

  test('15 · blank text sends nothing and opens nothing', async () => {
    serveSearch([virat])
    renderApp('/')

    type('   ')
    await wait(300)

    expect(searchCalls()).toHaveLength(0)
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument()
  })

  test('16 · regex characters are sent escaped (Phase 8 Q1)', async () => {
    serveSearch([])
    renderApp('/')

    await searchFor('vi.rat(')

    expect(searchCalls()[0][1]).toEqual({ searchedText: 'vi\\.rat\\(' })
  })

  test('17 · "Clear search" empties the box and closes the list', async () => {
    serveSearch([virat])
    renderApp('/')
    await searchFor('virat')

    fireEvent.click(screen.getByRole('button', { name: 'Clear search' }))

    expect(box()).toHaveValue('')
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument()
  })
})
