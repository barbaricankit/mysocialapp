import { screen } from '@testing-library/react'
import { renderWithProviders } from '../../test/renderWithProviders'
import { Logo } from './Logo'

describe('Logo (T6)', () => {
  test('shows the CricoTweet wordmark', () => {
    renderWithProviders(<Logo />)

    expect(screen.getByText('CricoTweet')).toBeInTheDocument()
  })

  test('the icon is decorative, so "CricoTweet" is announced only once', () => {
    const { container } = renderWithProviders(<Logo />)

    expect(container.querySelector('svg')).toHaveAttribute('aria-hidden', 'true')
    expect(screen.getAllByText(/CricoTweet/)).toHaveLength(1)
  })
})
