import { List, Tab, TabList, TabPanel, TabPanels, Tabs, Text } from '@chakra-ui/react'
import type { Notification, NotificationType } from 'types/notification'
import { NotificationRow } from './NotificationRow'

// Filtered on the client (no request). Follows is added once the server sends follow
// notifications (Phase 7 Q1); post notifications show only under All.
const TABS: { label: string; type?: NotificationType; empty: string }[] = [
  { label: 'All', empty: 'No notifications yet' },
  { label: 'Likes', type: 'LIKED_TYPE', empty: 'No likes yet' },
  { label: 'Comments', type: 'COMMENT_TYPE', empty: 'No comments yet' },
]

// isLazy: only the open tab's list is rendered.
export const NotificationTabs = ({ notifications }: { notifications: Notification[] }) => (
  <Tabs variant="line" colorScheme="brand" isFitted isLazy>
    <TabList>
      {TABS.map(({ label }) => (
        <Tab key={label} fontWeight="semibold">
          {label}
        </Tab>
      ))}
    </TabList>
    <TabPanels>
      {TABS.map(({ label, type, empty }) => {
        const shown = type ? notifications.filter((item) => item.notification_type === type) : notifications
        return (
          <TabPanel key={label} p={0}>
            {shown.length === 0 ? (
              <Text p={8} textAlign="center" color="text.secondary">
                {empty}
              </Text>
            ) : (
              <List aria-label="Notifications">
                {shown.map((notification) => (
                  <NotificationRow key={notification._id} notification={notification} />
                ))}
              </List>
            )}
          </TabPanel>
        )
      })}
    </TabPanels>
  </Tabs>
)
