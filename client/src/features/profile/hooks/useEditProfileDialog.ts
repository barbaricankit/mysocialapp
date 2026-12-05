import { useLocation, useNavigate } from 'react-router-dom'

type EditState = { editProfile?: boolean } | null

// Open/closed state of the Edit Profile dialog, kept in browser history (Phase 6 CR1): opening adds
// a history entry on the same URL, so the browser or Android Back button closes the dialog instead
// of leaving the profile.
export const useEditProfileDialog = () => {
  const navigate = useNavigate()
  const { pathname, state } = useLocation()

  return {
    isOpen: (state as EditState)?.editProfile === true,
    open: () => navigate(pathname, { state: { editProfile: true } }),
    close: () => navigate(-1),
  }
}
