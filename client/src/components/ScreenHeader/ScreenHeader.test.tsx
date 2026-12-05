import { ChakraProvider, IconButton } from '@chakra-ui/react'
import { fireEvent, render, screen } from '@testing-library/react'
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom'
import { renderWithProviders } from 'test/renderWithProviders'
import theme from 'theme'
import { ScreenHeader } from './ScreenHeader'

const Profile = () => (
  <>
    <p>Profile page</p>
    <Link to="/virat/status/p1">Open post</Link>
  </>
)

// A real browser history (jsdom's), not MemoryRouter: Back depends on what the browser can go back to.
const openAt = (path: string) => {
  window.history.replaceState(null, '', path)
  return render(
    <ChakraProvider theme={theme}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<p>Home page</p>} />
          <Route path=":username" element={<Profile />} />
          <Route path=":username/status/:id" element={<ScreenHeader title="Comments" />} />
        </Routes>
      </BrowserRouter>
    </ChakraProvider>,
  )
}

describe('ScreenHeader', () => {
  test('shows the title as a heading and a Back button', () => {
    openAt('/virat/status/p1')

    expect(screen.getByRole('heading', { name: 'Comments' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Back' })).toBeInTheDocument()
  })

  test('Back returns to the previous page', async () => {
    openAt('/virat')
    fireEvent.click(screen.getByRole('link', { name: 'Open post' }))

    fireEvent.click(screen.getByRole('button', { name: 'Back' }))

    expect(await screen.findByText('Profile page')).toBeInTheDocument()
  })

  test('Back goes home when the page was opened directly (no history to go back to)', () => {
    openAt('/virat/status/p1')

    fireEvent.click(screen.getByRole('button', { name: 'Back' }))

    expect(screen.getByText('Home page')).toBeInTheDocument()
  })

  test('with no title, shows no visible heading text but keeps a hidden level-1 heading (hiddenTitle)', () => {
    renderWithProviders(<ScreenHeader hiddenTitle="Post" />)

    const heading = screen.getByRole('heading', { level: 1, name: 'Post' })
    expect(heading).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Back' })).toBeInTheDocument()
  })

  test('renders the action passed to it', () => {
    renderWithProviders(<ScreenHeader title="Comments" action={<IconButton aria-label="More options" />} />)

    expect(screen.getByRole('button', { name: 'More options' })).toBeInTheDocument()
  })
})
