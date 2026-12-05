import { fireEvent, screen, waitFor, within } from '@testing-library/react'
import axios from 'axios'
import { Link, Route, Routes } from 'react-router-dom'
import type { RootState } from 'app/store'
import { http } from 'lib/http'
import { loggedInState } from 'test/loggedInState'
import { makePost } from 'test/makePost'
import { renderWithProviders } from 'test/renderWithProviders'
import { CreatePost } from './CreatePost'

// Only third-party code is faked: the app's axios instance (`http`, for our server), plain axios (for
// Cloudinary) and the emoji picker. Everything of ours runs for real.
// The real picker needs canvas and layout, which jsdom lacks. Same call signature as v3: (event, { emoji }).
jest.mock('emoji-picker-react', () => ({
  __esModule: true,
  default: ({ onEmojiClick }: { onEmojiClick: (event: unknown, data: { emoji: string }) => void }) => (
    <button type="button" onClick={(event) => onEmojiClick(event, { emoji: '🏏' })}>
      🏏
    </button>
  ),
}))

const UPLOAD_URL = 'https://api.cloudinary.com/v1_1/demo/image/upload'
let post: jest.SpyInstance
let upload: jest.SpyInstance
const auth = { headers: { Authorization: 'Bearer t0k3n' } }
const serverDown = { isAxiosError: true, response: { status: 500, data: { message: 'Server down' } } }
// What the post stores, and the fuller answer Cloudinary actually gives.
const image = { secure_url: 'https://res.cloudinary.com/demo/image/upload/photo.png', original_filename: 'photo' }
const cloudinaryReply = { ...image, public_id: 'abc', signature: 'sig', version: 1 }
const newPost = makePost({ _id: 'p9', user: { _id: 'u1', username: 'ankit', fullname: 'Ankit Singhania' } })

const MOBILE = 375
const DESKTOP = 1280
const defaultWidth = window.innerWidth

const pngFile = (name = 'photo.png') => new File(['png'], name, { type: 'image/png' })

// The composer, plus a home page that links back to it (to check the draft after leaving).
const renderComposer = (state: Partial<RootState> = {}) =>
  renderWithProviders(
    <Routes>
      <Route path="/compose/tweet" element={<CreatePost />} />
      <Route
        path="/"
        element={
          <>
            <p>Home page</p>
            <Link to="/compose/tweet">Open composer</Link>
          </>
        }
      />
    </Routes>,
    {
      route: '/compose/tweet',
      preloadedState: { ...loggedInState(), feed: { feeds: [makePost()], status: 'success', error: '' }, ...state },
    },
  )

const textbox = () => screen.getByRole('textbox', { name: "What's on your mind?" })
const postButton = () => screen.getByRole('button', { name: 'Post' })
const imageInput = () => screen.getByLabelText('Add image')
const type = (text: string) => fireEvent.change(textbox(), { target: { value: text } })
const choose = (file: File) => fireEvent.change(imageInput(), { target: { files: [file] } })
const attachImage = async () => {
  upload.mockResolvedValue({ data: cloudinaryReply })
  choose(pngFile())
  await screen.findByRole('img', { name: 'photo' })
}
// The top bar is the row holding the page heading (ScreenHeader).
const topBar = () => within(screen.getByRole('heading', { name: 'Create a Post' }).parentElement as HTMLElement)

beforeEach(() => {
  process.env.REACT_APP_IMAGE_UPLOAD = UPLOAD_URL
  post = jest.spyOn(http, 'post')
  upload = jest.spyOn(axios, 'post')
})

afterEach(() => {
  jest.restoreAllMocks()
  window.innerWidth = defaultWidth
})

describe('Create post: writing', () => {
  test('opens with the heading, Back, the avatar, an empty box, 0/500 and a disabled Post', () => {
    renderComposer()

    expect(screen.getByRole('heading', { name: 'Create a Post' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Back' })).toBeInTheDocument()
    expect(screen.getByRole('img', { name: 'Ankit Singhania' })).toBeInTheDocument()
    expect(textbox()).toHaveValue('')
    expect(screen.getByText('0/500')).toBeInTheDocument()
    expect(postButton()).toBeDisabled()
  })

  test('typing updates the counter and enables Post', () => {
    renderComposer()

    type('Hello')

    expect(screen.getByText('5/500')).toBeInTheDocument()
    expect(postButton()).toBeEnabled()
  })

  test('only spaces keep Post disabled', () => {
    renderComposer()

    type('   ')

    expect(postButton()).toBeDisabled()
  })

  test('over 500 characters marks the box invalid and disables Post', () => {
    renderComposer()

    type('a'.repeat(501))

    expect(screen.getByText('501/500')).toBeInTheDocument()
    expect(textbox()).toHaveAttribute('aria-invalid', 'true')
    expect(postButton()).toBeDisabled()
  })
})

describe('Create post: posting', () => {
  test('sends the trimmed text without an attachment, and disables Post while waiting', () => {
    post.mockReturnValue(new Promise(() => {}))
    renderComposer()

    type('  Hello  ')
    fireEvent.click(postButton())

    expect(post).toHaveBeenCalledWith('/posts', { description: 'Hello' }, auth)
    expect(postButton()).toBeDisabled()
  })

  test('on success it goes home, the post tops the feed, and the next draft starts empty', async () => {
    post.mockResolvedValue({ data: { success: true, post: newPost } })
    const { store } = renderComposer()

    type('Hello')
    fireEvent.click(postButton())

    expect(await screen.findByText('Home page')).toBeInTheDocument()
    expect(store.getState().feed.feeds.map(({ _id }) => _id)).toEqual(['p9', 'p1'])

    fireEvent.click(screen.getByRole('link', { name: 'Open composer' }))
    expect(textbox()).toHaveValue('')
  })

  test('on failure it stays, keeps the text and shows a toast', async () => {
    post.mockRejectedValue(serverDown)
    renderComposer()

    type('Hello')
    fireEvent.click(postButton())

    expect(await screen.findByText("Couldn't create your post")).toBeInTheDocument()
    expect(textbox()).toHaveValue('Hello')
    expect(postButton()).toBeEnabled()
  })
})

describe('Create post: emoji', () => {
  test('"Add emoji" shows and hides the picker', () => {
    renderComposer()
    const toggle = screen.getByRole('button', { name: 'Add emoji' })

    fireEvent.click(toggle)
    expect(screen.getByRole('button', { name: '🏏' })).toBeInTheDocument()

    fireEvent.click(toggle)
    expect(screen.queryByRole('button', { name: '🏏' })).not.toBeInTheDocument()
  })

  test('a picked emoji goes in at the cursor', () => {
    renderComposer()
    type('Hi there')
    ;(textbox() as HTMLTextAreaElement).setSelectionRange(2, 2)

    fireEvent.click(screen.getByRole('button', { name: 'Add emoji' }))
    fireEvent.click(screen.getByRole('button', { name: '🏏' }))

    expect(textbox()).toHaveValue('Hi🏏 there')
  })

  test('an emoji counts as one character', () => {
    renderComposer()

    type('🏏')

    expect(screen.getByText('1/500')).toBeInTheDocument()
  })
})

describe('Create post: image', () => {
  test('while uploading, a status shows and Post is disabled; then the preview appears', async () => {
    let finish: (value: unknown) => void = () => {}
    upload.mockReturnValue(new Promise((resolve) => (finish = resolve)))
    renderComposer()
    type('Hello')

    choose(pngFile())

    expect(upload).toHaveBeenCalledWith(UPLOAD_URL, expect.any(FormData))
    expect(screen.getByRole('status', { name: 'Uploading image' })).toBeInTheDocument()
    expect(postButton()).toBeDisabled()

    finish({ data: cloudinaryReply })
    expect(await screen.findByRole('img', { name: 'photo' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Remove image' })).toBeInTheDocument()
  })

  test('an image alone can be posted, with only the two attachment fields', async () => {
    post.mockReturnValue(new Promise(() => {}))
    renderComposer()
    await attachImage()

    expect(postButton()).toBeEnabled()
    fireEvent.click(postButton())

    expect(post).toHaveBeenCalledWith('/posts', { description: '', attachment: image }, auth)
  })

  test('"Remove image" drops the preview and allows another image', async () => {
    renderComposer()
    await attachImage()

    fireEvent.click(screen.getByRole('button', { name: 'Remove image' }))

    expect(screen.queryByRole('img', { name: 'photo' })).not.toBeInTheDocument()
    expect(imageInput()).toBeEnabled()
  })

  test('only one image: "Add image" is disabled while one is attached', async () => {
    renderComposer()
    await attachImage()

    expect(imageInput()).toBeDisabled()
  })

  test('a file that is not an image is rejected before uploading', async () => {
    renderComposer()

    choose(new File(['pdf'], 'notes.pdf', { type: 'application/pdf' }))

    expect(await screen.findByText('Choose a JPG, PNG, GIF or WebP image')).toBeInTheDocument()
    expect(upload).not.toHaveBeenCalled()
  })

  test('an image over 10 MB is rejected before uploading', async () => {
    renderComposer()
    const big = pngFile('big.png')
    Object.defineProperty(big, 'size', { value: 10 * 1024 * 1024 + 1 })

    choose(big)

    expect(await screen.findByText('Images must be 10 MB or smaller')).toBeInTheDocument()
    expect(upload).not.toHaveBeenCalled()
  })

  test('a failed upload shows a toast, no preview, and keeps the text', async () => {
    upload.mockRejectedValue({ isAxiosError: true, response: { status: 400, data: {} } })
    renderComposer()
    type('Hello')

    choose(pngFile())

    expect(await screen.findByText("Couldn't upload the image")).toBeInTheDocument()
    expect(screen.queryByRole('img', { name: 'photo' })).not.toBeInTheDocument()
    expect(textbox()).toHaveValue('Hello')
  })
})

describe('Create post: draft', () => {
  test('leaving with Back and coming back restores the text and the image', async () => {
    renderComposer()
    type('Half a thought')
    await attachImage()

    fireEvent.click(screen.getByRole('button', { name: 'Back' }))
    fireEvent.click(await screen.findByRole('link', { name: 'Open composer' }))

    expect(textbox()).toHaveValue('Half a thought')
    expect(screen.getByRole('img', { name: 'photo' })).toBeInTheDocument()
  })

  test('typing does not write to the store; closing the page does', async () => {
    const { store } = renderComposer()

    type('Half a thought')
    expect(store.getState().compose.text).toBe('')

    fireEvent.click(screen.getByRole('button', { name: 'Back' }))
    await waitFor(() => expect(store.getState().compose.text).toBe('Half a thought'))
  })
})

describe('Create post: Post button placement', () => {
  test('on mobile, Post is in the top bar', () => {
    window.innerWidth = MOBILE
    renderComposer()

    expect(topBar().getByRole('button', { name: 'Post' })).toBeInTheDocument()
  })

  test('on desktop, Post is not in the top bar', () => {
    window.innerWidth = DESKTOP
    renderComposer()

    expect(topBar().queryByRole('button', { name: 'Post' })).not.toBeInTheDocument()
    expect(postButton()).toBeInTheDocument()
  })
})
