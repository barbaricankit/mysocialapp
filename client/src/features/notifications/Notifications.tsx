import { Flex, Heading } from '@chakra-ui/react'
import { ErrorMessage } from 'components/ErrorMessage/ErrorMessage'
import Loader from 'components/Loader'
import { useNotifications } from 'features/notifications/hooks/useNotifications'
import { NotificationTabs } from './NotificationTabs'

// Notifications page (`/notifications`). A top-level page like Profile, so no Back (Phase 7 Q6).
export const Notifications = () => {
  const { notifications, status, error, retry } = useNotifications()

  return (
    <Flex direction="column" flex={1}>
      <Heading as="h1" size="md" px={4} py={4}>
        Notifications
      </Heading>
      <Loader status={status} />
      {status === 'error' && <ErrorMessage message={error} onRetry={retry} />}
      {status === 'success' && <NotificationTabs notifications={notifications} />}
    </Flex>
  )
}
