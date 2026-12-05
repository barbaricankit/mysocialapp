import { Flex } from '@chakra-ui/react'
import { Outlet, useLocation } from 'react-router-dom'
import { Sidebar } from './Sidebar'
import { TopSearchBar } from './TopSearchBar'

const MAX_CONTENT_WIDTH = '1100px'

// Sidebar on the left; search bar and the current page on the right.
export const DesktopLayout = () => {
  const { pathname } = useLocation()
  // The search page has its own search box, so the top one would be a duplicate there.
  const showTopSearchBar = pathname !== '/search'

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
