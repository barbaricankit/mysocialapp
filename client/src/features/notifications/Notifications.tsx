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
      {/* The top bar on mobile, where the app header is hidden (Phase 7 CR1). */}
      <Flex position="sticky" top={0} zIndex="sticky" align="center" h="56px" px={4} bg="bg.canvas">
        <Heading as="h1" size="md">
          Notifications
        </Heading>
      </Flex>
      <Loader status={status} />
      {status === 'error' && <ErrorMessage message={error} onRetry={retry} />}
      {status === 'success' && <NotificationTabs notifications={notifications} />}
    </Flex>
  )
}
