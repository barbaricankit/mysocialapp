import { fireEvent, screen } from '@testing-library/react'
import { enteredUsername } from '../features/old/auth/authSlice'
import { renderWithProviders } from '../test/renderWithProviders'
import { useAppDispatch, useAppSelector } from './hooks'
import { makeStore } from './store'

describe('store (T3)', () => {
  test('exposes the same top-level keys as the old store', () => {
    expect(Object.keys(makeStore().getState()).sort()).toEqual(
      ['auth', 'feed', 'followers', 'following', 'notification', 'post', 'profile', 'tweet', 'user'].sort(),
    )
  })

  test('useAppSelector reads a value from the store', () => {
    const Username = () => <p>{useAppSelector((state) => state.auth.username) || 'empty'}</p>
    const auth = { ...makeStore().getState().auth, username: 'ankit' }

    renderWithProviders(<Username />, { preloadedState: { auth } })

    expect(screen.getByText('ankit')).toBeInTheDocument()
  })

  test('useAppDispatch dispatches an action and the state changes', () => {
    const SetUsername = () => {
      const dispatch = useAppDispatch()
      return <button onClick={() => dispatch(enteredUsername({ value: 'virat' }))}>Set username</button>
    }

    const { store } = renderWithProviders(<SetUsername />)
    fireEvent.click(screen.getByRole('button', { name: 'Set username' }))

    expect(store.getState().auth.username).toBe('virat')
  })
})
