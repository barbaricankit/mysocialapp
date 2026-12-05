import { useBreakpoint } from 'lib/useBreakpoint'
import { DesktopLayout } from 'layouts/AppShell/desktop/DesktopLayout'
import { MobileLayout } from 'layouts/AppShell/mobile/MobileLayout'

// The frame around every logged-in page: navigation, header and settings.
// The page itself is rendered inside it by the router (<Outlet />).
export const AppShell = () => {
  const { isDesktop } = useBreakpoint()
  return isDesktop ? <DesktopLayout /> : <MobileLayout />
}
