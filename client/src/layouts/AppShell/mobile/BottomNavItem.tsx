import { Flex } from '@chakra-ui/react'
import { NavLink } from 'react-router-dom'
import { ACTIVE_NAV_LINK_STYLE } from 'layouts/AppShell/constants'
import type { NavItem } from 'layouts/AppShell/navItems'

// Icon-only link; `label` is its accessible name for screen readers.
export const BottomNavItem = ({ to, label, icon: Icon }: NavItem) => (
  <Flex
    as={NavLink}
    to={to}
    end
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
