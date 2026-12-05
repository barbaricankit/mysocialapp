import { IconButton } from '@chakra-ui/react'
import { fireEvent, screen } from '@testing-library/react'
import { Link, Route, Routes } from 'react-router-dom'
import { renderWithProviders } from 'test/renderWithProviders'
import { ScreenHeader } from './ScreenHeader'

const Home = () => (
  <>
    <p>Home page</p>
    <Link to="/virat/status/p1">Open post</Link>
  </>
)

const renderAt = (route: string) =>
  renderWithProviders(
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path=":username/status/:id" element={<ScreenHeader title="Comments" />} />
    </Routes>,
    { route },
  )

describe('ScreenHeader', () => {
  test('shows the title as a heading and a Back button', () => {
    renderAt('/virat/status/p1')

    expect(screen.getByRole('heading', { name: 'Comments' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Back' })).toBeInTheDocument()
  })

  test('Back returns to the previous page', () => {
    renderAt('/')
    fireEvent.click(screen.getByRole('link', { name: 'Open post' }))

    fireEvent.click(screen.getByRole('button', { name: 'Back' }))

    expect(screen.getByText('Home page')).toBeInTheDocument()
  })

  test('Back goes home when the page was opened directly (no history to go back to)', () => {
    renderAt('/virat/status/p1')

    fireEvent.click(screen.getByRole('button', { name: 'Back' }))

    expect(screen.getByText('Home page')).toBeInTheDocument()
  })

  test('renders the action passed to it', () => {
    renderWithProviders(<ScreenHeader title="Comments" action={<IconButton aria-label="More options" />} />)

    expect(screen.getByRole('button', { name: 'More options' })).toBeInTheDocument()
  })
})
