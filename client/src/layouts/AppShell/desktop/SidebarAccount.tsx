import { Box, HStack, Text } from '@chakra-ui/react'
import { useCurrentUser } from 'app/hooks'
import { UserAvatar } from 'components/UserAvatar/UserAvatar'
import { SettingsMenu } from 'layouts/AppShell/SettingsMenu'

// Logged-in user's avatar, name and handle at the bottom of the sidebar, with the ⚙ menu.
export const SidebarAccount = () => {
  const user = useCurrentUser()

  return (
    <HStack>
      <UserAvatar name={user.fullname} size="sm" />
      <Box flex={1} minW={0}>
        <Text fontWeight="semibold" isTruncated>
          {user.fullname}
        </Text>
        <Text fontSize="sm" color="text.secondary" isTruncated>
          @{user.username}
        </Text>
      </Box>
      <SettingsMenu />
    </HStack>
  )
}
