import { Flex } from '@chakra-ui/react'
import { Outlet, useLocation } from 'react-router-dom'
import { useBreakpoint } from 'lib/useBreakpoint'
import { RightRail } from './RightRail'
import { Sidebar } from './Sidebar'
import { TopSearchBar } from './TopSearchBar'

const MAX_CONTENT_WIDTH = '1100px'
const MAX_CONTENT_WIDTH_WITH_RAIL = '1320px'

// Sidebar on the left; search bar and the current page in the middle; on wide screens a right rail.
export const DesktopLayout = () => {
  const { pathname } = useLocation()
  const { isWide } = useBreakpoint()
  // Only the feed has the search bar (Phase 7 CR1, Phase 8 Q2).
  const showTopSearchBar = pathname === '/'
  // Find Friends is the full list of what the rail suggests (Phase 8 Q3).
  const showRail = isWide && pathname !== '/discoverpeople'

  return (
    // Width follows the screen, not the page, so the sidebar stays put when a page hides the rail (Phase 10 CR1).
    <Flex maxW={isWide ? MAX_CONTENT_WIDTH_WITH_RAIL : MAX_CONTENT_WIDTH} mx="auto" minH="100vh">
      <Sidebar />
      {/* Flex column so a page can fill the height left under the search bar (flex={1}). */}
      <Flex
        as="main"
        direction="column"
        flex={1}
        minW={0}
        borderRight={showRail ? '1px solid' : undefined}
        borderColor="border.subtle"
      >
        {showTopSearchBar && <TopSearchBar />}
        <Outlet />
      </Flex>
      {showRail && <RightRail />}
    </Flex>
  )
}
