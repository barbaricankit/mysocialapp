import { matchPath, Link as RouterLink, useLocation } from 'react-router-dom'
import { FROM_NAV_STATE } from 'layouts/AppShell/constants'
import type { NavItem } from 'layouts/AppShell/navItems'

// Props for a nav item's link. It is the current page on its own path or any of `alsoCurrentOn`
// (Profile stays current on your follow lists, Phase 8 CR3), and it tells the page it was opened
// from the nav (FROM_NAV_STATE, Phase 8 CR2).
export const useNavLink = ({ to, alsoCurrentOn = [] }: NavItem) => {
  const { pathname } = useLocation()
  const isCurrent = [to, ...alsoCurrentOn].some((path) => matchPath(path, pathname))
  return { as: RouterLink, to, state: FROM_NAV_STATE, 'aria-current': isCurrent ? ('page' as const) : undefined }
}
