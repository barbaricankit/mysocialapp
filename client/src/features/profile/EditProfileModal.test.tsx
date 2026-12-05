import { fireEvent, screen, waitFor, within } from '@testing-library/react'
import { useLocation, useNavigate } from 'react-router-dom'
import App from 'app/App'
import { http } from 'lib/http'
import { loggedInState } from 'test/loggedInState'
import { makePost } from 'test/makePost'
import { renderWithProviders } from 'test/renderWithProviders'
import type { User } from 'types/user'

// Edit Profile is a dialog over your profile (Phase 6 CR1). The real app; only our server is faked.
// The logged-in user (loggedInState) is Ankit Singhania, email ankit@example.test, bio "Cricket fan".

const MOBILE = 375
const DESKTOP = 1280
const defaultWidth = window.innerWidth
const auth = { headers: { Authorization: 'Bearer t0k3n' } }
const ankitAuthor = { _id: 'u1', username: 'ankit', fullname: 'Ankit Singhania' }
const ankitProfile = { ...ankitAuthor, bio: 'Cricket fan', followers: [], following: [] }

let post: jest.SpyInstance

const Location = () => <p data-testid="location">{useLocation().pathname}</p>
// Stands in for the browser's Back button.
const BrowserBack = () => {
  const navigate = useNavigate()
  return <button onClick={() => navigate(-1)}>Browser back</button>
}

const renderProfile = (width = DESKTOP) => {
  window.innerWidth = width
  return renderWithProviders(
    <>
      <App />
      <Location />
      <BrowserBack />
    </>,
    {
      route: '/ankit',
      preloadedState: {
        ...loggedInState(),
        feed: { feeds: [makePost({ _id: 'p1', user: ankitAuthor }), makePost({ _id: 'p2' })], status: 'success', error: '' },
      },
    },
  )
}

// Chakra animates the dialog in and out, so both happen asynchronously.
const openEditor = async () => {
  fireEvent.click(await screen.findByRole('button', { name: 'Edit Profile' }))
  return within(await screen.findByRole('dialog'))
}
const dialogClosed = () => waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument())
const type = (field: HTMLElement, value: string) => fireEvent.change(field, { target: { value } })

beforeEach(() => {
  jest.spyOn(http, 'get').mockResolvedValue({ data: { success: true, user: ankitProfile, posts: [] } })
  post = jest.spyOn(http, 'post')
})

afterEach(() => {
  jest.restoreAllMocks()
  window.innerWidth = defaultWidth
})

describe('Edit Profile dialog (T30)', () => {
  test('1 · "Edit Profile" opens a dialog with your details; the URL stays on your profile', async () => {
    renderProfile()
    const dialog = await openEditor()

    expect(dialog.getByRole('heading', { name: 'Edit Profile' })).toBeInTheDocument()
    expect(dialog.getByRole('textbox', { name: 'First name' })).toHaveValue('Ankit')
    expect(dialog.getByRole('textbox', { name: 'Last name' })).toHaveValue('Singhania')
    expect(dialog.getByRole('textbox', { name: 'Bio' })).toHaveValue('Cricket fan')
    expect(dialog.getByText('11/160')).toBeInTheDocument()
    expect(dialog.getByRole('button', { name: 'Save' })).toBeDisabled()
    expect(dialog.queryByRole('textbox', { name: /email/i })).not.toBeInTheDocument()
    expect(screen.getByTestId('location')).toHaveTextContent(/^\/ankit$/)
  })

  test('2 · editing the bio updates the counter and enables Save', async () => {
    renderProfile()
    const dialog = await openEditor()

    type(dialog.getByRole('textbox', { name: 'Bio' }), 'Cricket fan!')

    expect(dialog.getByText('12/160')).toBeInTheDocument()
    expect(dialog.getByRole('button', { name: 'Save' })).toBeEnabled()
  })

  test('3 · a bio over 160 characters is invalid', async () => {
    renderProfile()
    const dialog = await openEditor()
    const bio = dialog.getByRole('textbox', { name: 'Bio' })

    type(bio, 'a'.repeat(161))

    expect(dialog.getByText('161/160')).toBeInTheDocument()
    expect(bio).toHaveAttribute('aria-invalid', 'true')
    expect(dialog.getByRole('button', { name: 'Save' })).toBeDisabled()
  })

  test.each([
    ['First name', ''],
    ['First name', '   '],
    ['Last name', ''],
    ['Last name', '   '],
    ['First name', 'a'.repeat(51)],
  ])('4–5 · %s set to "%s" is invalid', async (label, value) => {
    renderProfile()
    const dialog = await openEditor()
    const field = dialog.getByRole('textbox', { name: label })

    type(field, value)

    expect(field).toHaveAttribute('aria-invalid', 'true')
    expect(dialog.getByRole('button', { name: 'Save' })).toBeDisabled()
  })

  test('6 · Save sends the trimmed values with the unchanged email, and is disabled while waiting', async () => {
    post.mockReturnValue(new Promise(() => {}))
    renderProfile()
    const dialog = await openEditor()

    type(dialog.getByRole('textbox', { name: 'First name' }), ' Mary Ann ')
    type(dialog.getByRole('textbox', { name: 'Last name' }), ' Smith ')
    type(dialog.getByRole('textbox', { name: 'Bio' }), ' Hi ')
    fireEvent.click(dialog.getByRole('button', { name: 'Save' }))

    expect(post).toHaveBeenCalledWith(
      '/user/details',
      { user: { firstname: 'Mary Ann', lastname: 'Smith', email: 'ankit@example.test', bio: 'Hi' } },
      auth,
    )
    expect(dialog.getByRole('button', { name: 'Save' })).toBeDisabled()
  })

  test('7 · a successful save closes the dialog, and your new name shows everywhere', async () => {
    const saved = {
      ...ankitProfile,
      firstname: 'Mary Ann',
      lastname: 'Smith',
      fullname: 'Mary Ann Smith',
      email: 'ankit@example.test',
      bookmarks: [],
    }
    post.mockResolvedValue({ data: { success: true, user: saved } })
    const { store } = renderProfile()
    const dialog = await openEditor()

    type(dialog.getByRole('textbox', { name: 'First name' }), 'Mary Ann')
    type(dialog.getByRole('textbox', { name: 'Last name' }), 'Smith')
    fireEvent.click(dialog.getByRole('button', { name: 'Save' }))

    await dialogClosed()
    expect(within(screen.getByRole('main')).getByRole('heading', { name: 'Mary Ann Smith' })).toBeInTheDocument()
    expect((store.getState().auth.user as User).fullname).toBe('Mary Ann Smith')
    expect(store.getState().feed.feeds.map((p) => p.user.fullname)).toEqual(['Mary Ann Smith', 'Virat Kohli'])
    expect(screen.getByTestId('location')).toHaveTextContent(/^\/ankit$/)
  })

  test.each([
    ['the request fails', () => post.mockRejectedValue(new Error('offline'))],
    ['the server answers success: false', () => post.mockResolvedValue({ data: { success: false } })],
  ])('8 · when %s: the dialog stays open with the values kept, and explains', async (_, arrange) => {
    arrange()
    renderProfile()
    const dialog = await openEditor()

    type(dialog.getByRole('textbox', { name: 'Bio' }), 'New bio')
    fireEvent.click(dialog.getByRole('button', { name: 'Save' }))

    expect(await screen.findByText("Couldn't save your profile")).toBeInTheDocument()
    expect(screen.getByRole('dialog')).toBeInTheDocument()
    expect(dialog.getByRole('textbox', { name: 'Bio' })).toHaveValue('New bio')
    expect(dialog.getByRole('button', { name: 'Save' })).toBeEnabled()
  })

  test.each(['Cancel', 'Close'])('9 · "%s" closes without sending; reopening shows the saved values', async (name) => {
    renderProfile()
    let dialog = await openEditor()

    type(dialog.getByRole('textbox', { name: 'Bio' }), 'Unsaved')
    fireEvent.click(dialog.getByRole('button', { name }))
    await dialogClosed()

    expect(post).not.toHaveBeenCalled()
    dialog = await openEditor()
    expect(dialog.getByRole('textbox', { name: 'Bio' })).toHaveValue('Cricket fan')
  })

  test('10 · Back closes the dialog and stays on your profile', async () => {
    renderProfile()
    await openEditor()

    // The open dialog hides the rest of the page from assistive tech (aria-hidden), as it should.
    fireEvent.click(screen.getByRole('button', { name: 'Browser back', hidden: true }))

    await dialogClosed()
    expect(screen.getByTestId('location')).toHaveTextContent(/^\/ankit$/)
    expect(within(screen.getByRole('main')).getByRole('heading', { name: 'Ankit Singhania' })).toBeInTheDocument()
  })

  test('11 · on mobile, Save sits in the dialog header (above the keyboard)', async () => {
    renderProfile(MOBILE)
    const dialog = await openEditor()

    expect(dialog.getByRole('button', { name: 'Save' }).closest('header')).not.toBeNull()
    expect(dialog.getByRole('button', { name: 'Cancel' }).closest('header')).not.toBeNull()
  })

  test('11 · on desktop, Save sits at the bottom of the dialog', async () => {
    renderProfile(DESKTOP)
    const dialog = await openEditor()

    expect(dialog.getByRole('button', { name: 'Save' }).closest('footer')).not.toBeNull()
  })
})
