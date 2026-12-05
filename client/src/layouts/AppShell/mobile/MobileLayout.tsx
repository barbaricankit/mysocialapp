import { Flex } from '@chakra-ui/react'
import { matchPath, Outlet, useLocation } from 'react-router-dom'
import { FULL_SCREEN_PATHS } from 'layouts/AppShell/constants'
import { BOTTOM_NAV_HEIGHT, BottomNav } from './BottomNav'
import { MobileHeader } from './MobileHeader'

// Sticky header on top, the current page in the middle, fixed bottom nav below.
// Full-screen pages get neither bar.
export const MobileLayout = () => {
  const { pathname } = useLocation()
  const isFullScreen = FULL_SCREEN_PATHS.some((path) => matchPath(path, pathname))

  return (
    // Bottom padding keeps the end of the page from hiding behind the fixed bottom nav.
    // Flex columns so a page can fill the height left under the header (flex={1}).
    <Flex direction="column" minH="100vh" pb={isFullScreen ? 0 : BOTTOM_NAV_HEIGHT}>
      {!isFullScreen && <MobileHeader />}
      <Flex as="main" direction="column" flex={1}>
        <Outlet />
      </Flex>
      {!isFullScreen && <BottomNav />}
    </Flex>
  )
}
