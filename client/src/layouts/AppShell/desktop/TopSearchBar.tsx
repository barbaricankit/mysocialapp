import { Box } from '@chakra-ui/react'
import { SearchBox } from 'features/users/SearchBox'

// The people search above the feed, sticky while the feed scrolls (Phase 8 Q2).
export const TopSearchBar = () => (
  <Box px={4} py={3} position="sticky" top={0} zIndex="sticky" bg="bg.canvas">
    <SearchBox />
  </Box>
)
