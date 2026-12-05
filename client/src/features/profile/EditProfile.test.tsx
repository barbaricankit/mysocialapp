import { fireEvent, screen, waitFor, within } from '@testing-library/react'
import { useLocation } from 'react-router-dom'
import { AppRoutes } from 'app/routes'
import { http } from 'lib/http'
import { loggedInState } from 'test/loggedInState'
import { makePost } from 'test/makePost'
import { renderWithProviders } from 'test/renderWithProviders'
import type { User } from 'types/user'

// The real routes and app shell. Only our server is faked (spies on the app's axios instance).
// The logged-in user (loggedInState) is Ankit Singhania, email ankit@example.test, bio "Cricket fan".

const auth = { headers: { Authorization: 'Bearer t0k3n' } }
const ankitAuthor = { _id: 'u1', username: 'ankit', fullname: 'Ankit Singhania' }

let get: jest.SpyInstance
let post: jest.SpyInstance

const Location = () => <p data-testid="location">{useLocation().pathname}</p>

const renderAt = (route = '/settings/profile') =>
  renderWithProviders(
    <>
      <AppRoutes />
      <Location />
    </>,
    {
      route,
      preloadedState: {
        ...loggedInState(),
        feed: { feeds: [makePost({ _id: 'p1', user: ankitAuthor }), makePost({ _id: 'p2' })], status: 'success', error: '' },
      },
    },
  )

const page = () => within(screen.getByRole('main'))
const firstName = () => page().getByRole('textbox', { name: 'First name' })
const lastName = () => page().getByRole('textbox', { name: 'Last name' })
const bio = () => page().getByRole('textbox', { name: 'Bio' })
const save = () => page().getByRole('button', { name: 'Save Changes' })
const type = (field: HTMLElement, value: string) => fireEvent.change(field, { target: { value } })

beforeEach(() => {
  get = jest.spyOn(http, 'get').mockReturnValue(new Promise(() => {})) // the profile page after saving
  post = jest.spyOn(http, 'post')
})

afterEach(() => jest.restoreAllMocks())

describe('Edit Profile page (T30)', () => {
  test('1 · opens with your details, a bio counter and Save disabled, as a page (no dialog, no email)', () => {
    renderAt()

    expect(page().getByRole('heading', { name: 'Edit Profile' })).toBeInTheDocument()
    expect(page().getByRole('button', { name: 'Back' })).toBeInTheDocument()
    expect(firstName()).toHaveValue('Ankit')
    expect(lastName()).toHaveValue('Singhania')
    expect(bio()).toHaveValue('Cricket fan')
    expect(page().getByText('11/160')).toBeInTheDocument()
    expect(save()).toBeDisabled()
    expect(page().queryByRole('textbox', { name: /email/i })).not.toBeInTheDocument()
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  test('2 · editing the bio updates the counter and enables Save', () => {
    renderAt()

    type(bio(), 'Cricket fan!')

    expect(page().getByText('12/160')).toBeInTheDocument()
    expect(save()).toBeEnabled()
  })

  test('3 · a bio over 160 characters is invalid', () => {
    renderAt()

    type(bio(), 'a'.repeat(161))

    expect(page().getByText('161/160')).toBeInTheDocument()
    expect(bio()).toHaveAttribute('aria-invalid', 'true')
    expect(save()).toBeDisabled()
  })

  test.each([
    ['First name', ''],
    ['First name', '   '],
    ['Last name', ''],
    ['Last name', '   '],
  ])('4 · %s set to "%s" is invalid', (label, value) => {
    renderAt()
    const field = page().getByRole('textbox', { name: label })

    type(field, value)

    expect(field).toHaveAttribute('aria-invalid', 'true')
    expect(save()).toBeDisabled()
  })

  test('5 · a name over 50 characters is invalid', () => {
    renderAt()

    type(firstName(), 'a'.repeat(51))

    expect(firstName()).toHaveAttribute('aria-invalid', 'true')
    expect(save()).toBeDisabled()
  })

  test('6 · Save sends the trimmed values with the unchanged email, and is disabled while waiting', async () => {
    post.mockReturnValue(new Promise(() => {}))
    renderAt()

    type(firstName(), ' Mary Ann ')
    type(lastName(), ' Smith ')
    type(bio(), ' Hi ')
    fireEvent.click(save())

    expect(post).toHaveBeenCalledWith(
      '/user/details',
      { user: { firstname: 'Mary Ann', lastname: 'Smith', email: 'ankit@example.test', bio: 'Hi' } },
      auth,
    )
    expect(save()).toBeDisabled()
  })

  test('7 · after a successful save: your profile opens, and your name is updated everywhere', async () => {
    const saved = {
      _id: 'u1',
      username: 'ankit',
      firstname: 'Mary Ann',
      lastname: 'Smith',
      fullname: 'Mary Ann Smith',
      email: 'ankit@example.test',
      bio: 'Hi',
      following: [],
      followers: [],
      bookmarks: [],
    }
    post.mockResolvedValue({ data: { success: true, user: saved } })
    const { store } = renderAt()

    type(firstName(), 'Mary Ann')
    type(lastName(), 'Smith')
    fireEvent.click(save())

    await waitFor(() => expect(screen.getByTestId('location')).toHaveTextContent(/^\/ankit$/))
    expect((store.getState().auth.user as User).fullname).toBe('Mary Ann Smith')
    expect(store.getState().feed.feeds.map((p) => p.user.fullname)).toEqual(['Mary Ann Smith', 'Virat Kohli'])
  })

  test.each([
    ['the request fails', () => post.mockRejectedValue(new Error('offline'))],
    ['the server answers success: false', () => post.mockResolvedValue({ data: { success: false } })],
  ])('8 · when %s: stays on the page with the values kept, and explains', async (_, arrange) => {
    arrange()
    renderAt()

    type(bio(), 'New bio')
    fireEvent.click(save())

    expect(await screen.findByText("Couldn't save your profile")).toBeInTheDocument()
    expect(screen.getByTestId('location')).toHaveTextContent('/settings/profile')
    expect(bio()).toHaveValue('New bio')
    expect(save()).toBeEnabled()
  })

  test('9 · Back sends nothing', () => {
    renderAt()

    type(bio(), 'Unsaved')
    fireEvent.click(page().getByRole('button', { name: 'Back' }))

    expect(post).not.toHaveBeenCalled()
  })

  test('10 · "Edit Profile" on your profile opens this page', async () => {
    get.mockResolvedValue({
      data: {
        success: true,
        user: { ...ankitAuthor, bio: '', followers: [], following: [] },
        posts: [],
      },
    })
    renderAt('/ankit')

    fireEvent.click(await page().findByRole('link', { name: 'Edit Profile' }))

    expect(screen.getByTestId('location')).toHaveTextContent('/settings/profile')
    expect(page().getByRole('heading', { name: 'Edit Profile' })).toBeInTheDocument()
  })
})
