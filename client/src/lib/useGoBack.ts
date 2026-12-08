import { useNavigate } from 'react-router-dom'

// history v5 numbers each browser history entry it creates (`idx` in history.state, 0 = the page
// the app was opened on, and it survives a refresh). Going back from idx 0 would leave the app or
// do nothing, so Back goes home instead.
const hasPreviousPage = () => (window.history.state?.idx ?? 0) > 0

// What every Back button does: the previous page, or home when there is none.
export const useGoBack = () => {
  const navigate = useNavigate()
  return () => (hasPreviousPage() ? navigate(-1) : navigate('/'))
}
