import { Flex, Text } from '@chakra-ui/react'
import { NavLink } from 'react-router-dom'
import { ACTIVE_NAV_LINK_STYLE } from 'layouts/AppShell/constants'
import type { NavItem } from 'layouts/AppShell/navItems'

export const SidebarItem = ({ to, label, icon: Icon }: NavItem) => (
  <Flex
    as={NavLink}
    to={to}
    end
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
