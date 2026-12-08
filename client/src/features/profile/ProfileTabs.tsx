import { Tab, TabList, TabPanel, TabPanels, Tabs } from '@chakra-ui/react'
import { ReactNode } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { BookmarkList } from './BookmarkList'

export type ProfileTab = 'posts' | 'bookmarks'

// Tab order and each tab's path under `/:username`. Phase 11 adds Replies and Likes (D2).
const TABS: { id: ProfileTab; label: string; path: string }[] = [
  { id: 'posts', label: 'Posts', path: '' },
  { id: 'bookmarks', label: 'Bookmarks', path: '/bookmarks' },
]

type ProfileTabsProps = { username: string; tab: ProfileTab; posts: ReactNode }

// Your own profile's tabs. Each tab is its own route, so Back moves between tabs and a link opens
// straight on one (Phase 6 Q4). isLazy: the bookmarks request starts only when that tab opens.
export const ProfileTabs = ({ username, tab, posts }: ProfileTabsProps) => {
  const navigate = useNavigate()
  const { state } = useLocation()

  return (
    <Tabs
      index={TABS.findIndex(({ id }) => id === tab)}
      // Keeps the router state, so switching tabs doesn't make Back appear (Phase 8 CR2).
      onChange={(index) => navigate(`/${username}${TABS[index].path}`, { state })}
      variant="line"
      colorScheme="brand"
      isFitted
      isLazy
    >
      <TabList>
        {TABS.map(({ id, label }) => (
          <Tab key={id} fontWeight="semibold">
            {label}
          </Tab>
        ))}
      </TabList>
      <TabPanels>
        <TabPanel p={0}>{posts}</TabPanel>
        <TabPanel p={0}>
          <BookmarkList />
        </TabPanel>
      </TabPanels>
    </Tabs>
  )
}
