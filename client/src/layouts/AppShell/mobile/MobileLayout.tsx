import { Box } from '@chakra-ui/react'
import { Outlet } from 'react-router-dom'
import { BOTTOM_NAV_HEIGHT, BottomNav } from './BottomNav'
import { MobileHeader } from './MobileHeader'

// Sticky header on top, the current page in the middle, fixed bottom nav below.
export const MobileLayout = () => (
  // Bottom padding keeps the end of the page from hiding behind the fixed bottom nav.
  <Box minH="100vh" pb={BOTTOM_NAV_HEIGHT}>
    <MobileHeader />
    <Box as="main">
      <Outlet />
    </Box>
    <BottomNav />
  </Box>
)
