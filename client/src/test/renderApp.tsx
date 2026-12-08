import { useLocation, useNavigate } from 'react-router-dom'
import App from 'app/App'
import type { RootState } from 'app/store'
import { loggedInState } from 'test/loggedInState'
import { renderWithProviders } from 'test/renderWithProviders'
import type { User } from 'types/user'

export const MOBILE = 375
export const TABLET = 900
export const DESKTOP = 1280
export const defaultWidth = window.innerWidth

export const auth = { headers: { Authorization: 'Bearer t0k3n' } }
export const serverDown = { isAxiosError: true, response: { status: 500, data: { message: 'Server down' } } }

// Shows where the router is (path and query), and gives the test a browser Back.
const Location = () => {
  const { pathname, search } = useLocation()
  const navigate = useNavigate()
  return (
    <>
      <p data-testid="location">{pathname + search}</p>
      <button type="button" data-testid="history-back" onClick={() => navigate(-1)} />
    </>
  )
}

type RenderAppOptions = { width?: number; user?: Partial<User> }

// The real app at `route`, logged in as Ankit (u1), at a given screen width. Only the server is faked by each test.
export const renderApp = (route: string, { width = DESKTOP, user = {} }: RenderAppOptions = {}) => {
  window.innerWidth = width
  const base = loggedInState()
  const authState = base.auth as RootState['auth']
  return renderWithProviders(
    <>
      <App />
      <Location />
    </>,
    {
      route,
      preloadedState: {
        ...base,
        auth: { ...authState, user: { ...(authState.user as User), ...user } } as RootState['auth'],
      },
    },
  )
}
