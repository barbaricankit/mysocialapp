import { screen } from '@testing-library/react'
import App from './App'
import { ThemeProvider } from './features/old/theme-context'
import { renderWithProviders } from './test/renderWithProviders'

// Safety net for the move of legacy code into features/old/. Replaced by app shell tests in Phase 2.
const renderApp = (route: string) =>
  renderWithProviders(
    <ThemeProvider>
      <App />
    </ThemeProvider>,
    { route },
  )

describe('App smoke test (T2)', () => {
  test('logged out, /login shows the welcome screen', async () => {
    renderApp('/login')

    expect(await screen.findByText('Welcome Back')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /continue with username\/email/i })).toHaveAttribute(
      'href',
      '/signin',
    )
  })

  test('logged out, visiting / sends the user to /login', async () => {
    renderApp('/')

    expect(await screen.findByText('Welcome Back')).toBeInTheDocument()
  })
})
