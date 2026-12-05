import { screen } from '@testing-library/react'
import { Route, Routes } from 'react-router-dom'
import { useAppSelector } from '../app/hooks'
import { makeStore } from '../app/store'
import { renderWithProviders } from './renderWithProviders'

describe('renderWithProviders (T1)', () => {
  test('renders children inside Chakra, Redux and Router without errors', () => {
    renderWithProviders(<p>Hello CricoTweet</p>)

    expect(screen.getByText('Hello CricoTweet')).toBeInTheDocument()
  })

  test('a component reading state.auth sees the preloaded state', () => {
    const FirstName = () => <p>{useAppSelector((state) => state.auth.firstname)}</p>
    const auth = { ...makeStore().getState().auth, firstname: 'Preloaded Ankit' }

    renderWithProviders(<FirstName />, { preloadedState: { auth } })

    expect(screen.getByText('Preloaded Ankit')).toBeInTheDocument()
  })

  test('renders the component for the given initial route', () => {
    renderWithProviders(
      <Routes>
        <Route path="/" element={<p>Home page</p>} />
        <Route path="/profile" element={<p>Profile page</p>} />
      </Routes>,
      { route: '/profile' },
    )

    expect(screen.getByText('Profile page')).toBeInTheDocument()
    expect(screen.queryByText('Home page')).not.toBeInTheDocument()
  })
})
