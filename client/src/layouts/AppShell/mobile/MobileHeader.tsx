import { Flex, HStack, IconButton, Spacer } from '@chakra-ui/react'
import { FiBell } from 'react-icons/fi'
import { NavLink } from 'react-router-dom'
import { useCurrentUser } from 'app/hooks'
import { Logo } from 'components/Logo/Logo'
import { UserAvatar } from 'components/UserAvatar/UserAvatar'
import { MIN_TAP_TARGET } from 'theme/foundations'
import { SettingsMenu } from 'layouts/AppShell/SettingsMenu'

const HEADER_HEIGHT = '56px'

// Logo on the left; notifications, settings and the user's avatar on the right (D1).
export const MobileHeader = () => {
  const user = useCurrentUser()

  return (
    <Flex
      as="header"
      position="sticky"
      top={0}
      zIndex="sticky"
      h={HEADER_HEIGHT}
      px={3}
      align="center"
      bg="bg.canvas"
      borderBottom="1px solid"
      borderColor="border.subtle"
    >
      <Logo />
      <Spacer />
      <HStack spacing={1}>
        {/* Unread dot is deferred until the server exposes read state (Phase 2, Q2). */}
        <IconButton
          as={NavLink}
          to={`/${user._id}/notifications`}
          aria-label="Notifications"
          icon={<FiBell size={22} />}
          variant="plain"
          color="text.primary"
          minW={MIN_TAP_TARGET}
          h={MIN_TAP_TARGET}
        />
        <SettingsMenu />
        <UserAvatar name={user.fullname} size="sm" />
      </HStack>
    </Flex>
  )
}
