import { fireEvent, screen, within } from '@testing-library/react'
import { http } from 'lib/http'
import { ankit, bob, carol, followersResponse, followingResponse, noSuchUser, viratKohli } from 'test/makePerson'
import { auth, defaultWidth, MOBILE, renderApp, serverDown } from 'test/renderApp'

// Followers and Following at /:username/followers and /:username/following (Phase 8 Q8).
// The real app; only our server is faked. Ankit (u1) follows Bob.

let get: jest.SpyInstance

type Reply = { data: unknown } | 'pending' | 'fail'
const serve = (replies: Record<string, Reply>) =>
  get.mockImplementation((url: string) => {
    const reply = replies[url]
    if (!reply || reply === 'pending') return new Promise(() => {})
    return reply === 'fail' ? Promise.reject(serverDown) : Promise.resolve(reply)
  })

const page = () => within(screen.getByRole('main'))
const list = (name: string) => page().findByRole('list', { name })
const rows = (name: string) => within(page().getByRole('list', { name })).getAllByRole('listitem')
const tab = (name: string) => page().getByRole('link', { name })
const location = () => screen.getByTestId('location')
const open = (route: string) => renderApp(route, { width: MOBILE, user: { following: [bob._id] } })

beforeEach(() => {
  get = jest.spyOn(http, 'get')
  jest.spyOn(http, 'post').mockReturnValue(new Promise(() => {}))
})

afterEach(() => {
  jest.restoreAllMocks()
  window.innerWidth = defaultWidth
})

describe('Followers and Following (T45)', () => {
  test('1 · /virat/followers: one request, their name as heading, the Followers tab, a row each', async () => {
    serve({ '/follower/virat': followersResponse(viratKohli, [carol, bob]) })
    open('/virat/followers')

    await list('Followers')
    expect(get.mock.calls).toEqual([['/follower/virat', auth]])
    expect(page().getByRole('heading', { level: 1, name: 'Virat Kohli' })).toBeInTheDocument()
    expect(screen.queryByRole('banner')).not.toBeInTheDocument() // its own header is the top bar
    expect(tab('Followers')).toHaveAttribute('aria-current', 'page')
    expect(tab('Following')).not.toHaveAttribute('aria-current')
    const items = rows('Followers')
    expect(items).toHaveLength(2)
    expect(items[0]).toHaveTextContent(/Carol White\s*carol/)
    expect(page().getByRole('list', { name: 'Followers' })).not.toHaveTextContent('@')
  })

  test('2 · the Following tab opens /virat/following and loads it', async () => {
    serve({
      '/follower/virat': followersResponse(viratKohli, [carol]),
      '/following/virat': followingResponse(viratKohli, [bob]),
    })
    open('/virat/followers')
    await list('Followers')

    fireEvent.click(tab('Following'))

    await list('Following')
    expect(location()).toHaveTextContent(/^\/virat\/following$/)
    expect(get).toHaveBeenLastCalledWith('/following/virat', auth)
    expect(tab('Following')).toHaveAttribute('aria-current', 'page')
    expect(rows('Following')[0]).toHaveTextContent('Bob Jones')
  })

  test("3 · your own row has no button; someone you follow reads Following", async () => {
    serve({ '/follower/virat': followersResponse(viratKohli, [ankit, bob]) })
    open('/virat/followers')
    await list('Followers')

    const [mine, bobs] = rows('Followers')
    expect(within(mine).queryByRole('button')).not.toBeInTheDocument()
    expect(within(bobs).getByRole('button', { name: 'Following' })).toHaveAttribute('aria-pressed', 'true')
  })

  test.each([
    ['/virat/followers', '/follower/virat', followersResponse(viratKohli, []), 'No followers yet'],
    ['/virat/following', '/following/virat', followingResponse(viratKohli, []), 'Not following anyone yet'],
  ])('4 · %s, empty', async (route, url, reply, text) => {
    serve({ [url]: reply })
    open(route)

    expect(await page().findByText(text)).toBeInTheDocument()
  })

  test('5 · an unknown user', async () => {
    serve({ '/follower/nobody': noSuchUser })
    open('/nobody/followers')

    expect(await page().findByText("This account doesn't exist")).toBeInTheDocument()
  })

  test('6a · a loading status while it loads', () => {
    serve({ '/follower/virat': 'pending' })
    open('/virat/followers')

    expect(page().getByRole('status', { name: 'Loading' })).toBeInTheDocument()
    expect(get.mock.calls).toEqual([['/follower/virat', auth]]) // the loader is ours, not another page's
  })

  test('6b · a failure shows an error, and "Try again" asks again', async () => {
    serve({ '/follower/virat': 'fail' })
    open('/virat/followers')

    fireEvent.click(await page().findByRole('button', { name: 'Try again' }))

    expect(get.mock.calls.filter(([url]) => url === '/follower/virat')).toHaveLength(2)
  })
})
