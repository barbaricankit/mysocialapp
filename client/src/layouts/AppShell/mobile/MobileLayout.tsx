import { Flex } from '@chakra-ui/react'
import { matchPath, Outlet, useLocation } from 'react-router-dom'
import { FULL_SCREEN_PATHS, NO_HEADER_PATHS } from 'layouts/AppShell/constants'
import { BOTTOM_NAV_HEIGHT, BottomNav } from './BottomNav'
import { MobileHeader } from './MobileHeader'

// Sticky header on top, the current page in the middle, fixed bottom nav below.
// Full-screen pages get neither bar; NO_HEADER_PATHS keep only the bottom nav.
export const MobileLayout = () => {
  const { pathname } = useLocation()
  const matches = (paths: string[]) => paths.some((path) => matchPath(path, pathname))
  const isFullScreen = matches(FULL_SCREEN_PATHS)
  const showHeader = !isFullScreen && !matches(NO_HEADER_PATHS)

  return (
    // Bottom padding keeps the end of the page from hiding behind the fixed bottom nav.
    // Flex columns so a page can fill the height left under the header (flex={1}).
    <Flex direction="column" minH="100vh" pb={isFullScreen ? 0 : BOTTOM_NAV_HEIGHT}>
      {showHeader && <MobileHeader />}
      <Flex as="main" direction="column" flex={1}>
        <Outlet />
      </Flex>
      {!isFullScreen && <BottomNav />}
    </Flex>
  )
}
