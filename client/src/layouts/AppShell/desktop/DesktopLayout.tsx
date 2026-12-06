import { Flex } from '@chakra-ui/react'
import { Outlet, useLocation } from 'react-router-dom'
import { Sidebar } from './Sidebar'
import { TopSearchBar } from './TopSearchBar'

const MAX_CONTENT_WIDTH = '1100px'

// Sidebar on the left; search bar and the current page on the right.
export const DesktopLayout = () => {
  const { pathname } = useLocation()
  // Only the feed has the top search bar (Phase 7 CR1); Phase 8 moves search into a right rail.
  const showTopSearchBar = pathname === '/'

  return (
    <Flex maxW={MAX_CONTENT_WIDTH} mx="auto" minH="100vh">
      <Sidebar />
      {/* Flex column so a page can fill the height left under the search bar (flex={1}). */}
      <Flex as="main" direction="column" flex={1} minW={0}>
        {showTopSearchBar && <TopSearchBar />}
        <Outlet />
      </Flex>
    </Flex>
  )
}
