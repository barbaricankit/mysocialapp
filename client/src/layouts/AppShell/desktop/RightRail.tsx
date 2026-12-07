import { Box, VStack } from '@chakra-ui/react'
import { SuggestedForYou } from 'features/users/SuggestedForYou'

const RAIL_WIDTH = '320px'

// Side panels beside the page on wide screens. Phase 13 adds Trending, Phase 15 Live Match.
export const RightRail = () => (
  <Box as="aside" aria-label="Suggestions" w={RAIL_WIDTH} flexShrink={0} position="sticky" top={0} h="100vh" p={4}>
    <VStack align="stretch" spacing={4}>
      <SuggestedForYou />
    </VStack>
  </Box>
)
