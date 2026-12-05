import { Flex } from '@chakra-ui/react'
import { useCurrentUser } from 'app/hooks'
import { getBottomNavItems } from 'layouts/AppShell/navItems'
import { BottomNavItem } from './BottomNavItem'

export const BOTTOM_NAV_HEIGHT = '56px'

// Main navigation on mobile, fixed to the bottom of the screen.
export const BottomNav = () => {
  const user = useCurrentUser()

  return (
    <Flex
      as="nav"
      aria-label="Primary"
      position="fixed"
      bottom={0}
      left={0}
      right={0}
      h={BOTTOM_NAV_HEIGHT}
      zIndex="sticky"
      bg="bg.canvas"
      borderTop="1px solid"
      borderColor="border.subtle"
    >
      {getBottomNavItems(user).map((item) => (
        <BottomNavItem key={item.label} {...item} />
      ))}
    </Flex>
  )
}
