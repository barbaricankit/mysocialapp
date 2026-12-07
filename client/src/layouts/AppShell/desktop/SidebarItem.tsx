import { Flex, Text } from '@chakra-ui/react'
import { ACTIVE_NAV_LINK_STYLE } from 'layouts/AppShell/constants'
import type { NavItem } from 'layouts/AppShell/navItems'
import { useNavLink } from 'layouts/AppShell/useNavLink'

export const SidebarItem = (item: NavItem) => {
  const { label, icon: Icon } = item
  return (
    <Flex
      {...useNavLink(item)}
      align="center"
      gap={4}
      px={4}
      h="48px"
      borderRadius="full"
      fontSize="lg"
      _hover={{ bg: 'bg.subtle' }}
      _activeLink={ACTIVE_NAV_LINK_STYLE}
    >
      <Icon size={22} aria-hidden />
      <Text>{label}</Text>
    </Flex>
  )
}
