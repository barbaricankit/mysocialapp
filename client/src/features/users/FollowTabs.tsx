import { Flex, Link } from '@chakra-ui/react'
import { NavLink } from 'react-router-dom'
import { ACTIVE_NAV_LINK_STYLE } from 'layouts/AppShell/constants'

const TABS = [
  { to: 'followers', label: 'Followers' },
  { to: 'following', label: 'Following' },
]

// Followers · Following, as links so each list has its own URL. The open one gets aria-current="page".
export const FollowTabs = ({ username }: { username: string }) => (
  <Flex as="nav" aria-label="Follow lists" borderBottom="1px solid" borderColor="border.subtle">
    {TABS.map(({ to, label }) => (
      <Link
        key={to}
        as={NavLink}
        to={`/${username}/${to}`}
        flex={1}
        py={3}
        textAlign="center"
        color="text.secondary"
        borderBottom="2px solid transparent"
        _activeLink={{ ...ACTIVE_NAV_LINK_STYLE, borderColor: 'accent' }}
      >
        {label}
      </Link>
    ))}
  </Flex>
)
