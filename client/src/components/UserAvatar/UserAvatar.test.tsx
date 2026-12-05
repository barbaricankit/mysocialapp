import { act, screen } from '@testing-library/react'
import { renderWithProviders } from '../../test/renderWithProviders'
import { UserAvatar } from './UserAvatar'

// jsdom never loads images. This fake fires onload, or onerror for URLs containing "broken",
// on the next tick (Chakra attaches the handlers after setting src).
class FakeImage {
  onload: (() => void) | null = null
  onerror: (() => void) | null = null
  set src(url: string) {
    setTimeout(() => (url.includes('broken') ? this.onerror?.() : this.onload?.()))
  }
}

const RealImage = window.Image
beforeAll(() => {
  window.Image = FakeImage as unknown as typeof window.Image
})
afterAll(() => {
  window.Image = RealImage
})

const flushImageLoad = () => act(() => new Promise((resolve) => setTimeout(resolve, 0)))

describe('UserAvatar (T7)', () => {
  test('with a photo, shows an image whose alt text is the name', async () => {
    renderWithProviders(<UserAvatar name="Ankit Singhania" src="https://img.example.test/ankit.png" />)

    const img = await screen.findByAltText('Ankit Singhania')
    expect(img.tagName).toBe('IMG')
    expect(img).toHaveAttribute('src', 'https://img.example.test/ankit.png')
  })

  test('without a photo, shows the initials', () => {
    renderWithProviders(<UserAvatar name="Ankit Singhania" />)

    expect(screen.getByText('AS')).toBeInTheDocument()
  })

  test('falls back to the initials when the photo fails to load', async () => {
    renderWithProviders(<UserAvatar name="Ankit Singhania" src="https://img.example.test/broken.png" />)
    await flushImageLoad()

    expect(screen.queryByAltText('Ankit Singhania')).not.toBeInTheDocument()
    expect(screen.getByText('AS')).toBeInTheDocument()
  })

  test('with no name and no photo, shows a generic avatar labelled "User avatar"', () => {
    renderWithProviders(<UserAvatar />)

    expect(screen.getByRole('img', { name: 'User avatar' })).toBeInTheDocument()
  })
})
