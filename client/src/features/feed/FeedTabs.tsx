import { Tab, TabList, Tabs } from '@chakra-ui/react'

// Only "For You" exists today. Following, Trending and Matches need the backend (Phases 11, 13, 15).
export const FeedTabs = () => (
  <Tabs variant="line" colorScheme="brand" isFitted maxW="sm">
    <TabList borderBottomWidth={0}>
      <Tab fontWeight="semibold">For You</Tab>
    </TabList>
  </Tabs>
)
