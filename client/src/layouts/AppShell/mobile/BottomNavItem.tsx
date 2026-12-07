import { Flex } from '@chakra-ui/react'
import { ACTIVE_NAV_LINK_STYLE } from 'layouts/AppShell/constants'
import type { NavItem } from 'layouts/AppShell/navItems'
import { useNavLink } from 'layouts/AppShell/useNavLink'

// Icon-only link; `label` is its accessible name for screen readers.
export const BottomNavItem = (item: NavItem) => {
  const { label, icon: Icon } = item
  return (
    <Flex
      {...useNavLink(item)}
      aria-label={label}
      flex={1}
      align="center"
      justify="center"
      color="text.secondary"
      _activeLink={ACTIVE_NAV_LINK_STYLE}
    >
      <Icon size={24} aria-hidden />
    </Flex>
  )
}
