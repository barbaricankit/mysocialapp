import { ReactElement, useEffect } from 'react'
import { Navigate } from 'react-router-dom'
import Loader from 'components/Loader'
import { verifyToken } from 'features/old/auth/authSlice'
import { useAppDispatch, useAppSelector } from './hooks'

// The old auth code saves `{ token }` as JSON in localStorage. A corrupt value counts as logged out.
const readSavedToken = (): string | undefined => {
  try {
    return JSON.parse(localStorage.getItem('token') ?? 'null')?.token || undefined
  } catch {
    return undefined
  }
}

// The old thunk is untyped JS, so TS thinks it takes no argument. Typed in Phase 16.
const verifySavedToken = verifyToken as unknown as (token: string) => ReturnType<typeof verifyToken>

type RequireAuthProps = { children: ReactElement }

// Renders `children` only for a logged-in user.
// - Token in the store: logged in.
// - Token saved from an earlier visit: verify it with the server first, showing the loader.
// - No token, or verification finished without one: go to /login.
export const RequireAuth = ({ children }: RequireAuthProps) => {
  const dispatch = useAppDispatch()
  const { token, status } = useAppSelector((state) => state.auth)
  const savedToken = readSavedToken()
  const isVerifying = status === 'idle' || status === 'loading'

  useEffect(() => {
    if (!token && savedToken && status === 'idle') dispatch(verifySavedToken(savedToken))
  }, [token, savedToken, status, dispatch])

  if (token) return children
  if (!savedToken || !isVerifying) return <Navigate to="/login" replace />
  return <Loader status="loading" fullScreen />
}
