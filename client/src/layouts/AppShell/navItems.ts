import { IconType } from 'react-icons'
import { FiBell, FiBookmark, FiHome, FiPlusSquare, FiSearch, FiUser } from 'react-icons/fi'
import type { User } from 'types/user'

export type NavItem = {
  to: string
  label: string
  icon: IconType
}

// All app navigation in one place. Paths that include the user are built per user.

// Mobile bottom nav. Phase 14 adds Chats between Create post and Profile (D1).
export const getBottomNavItems = (user: User): NavItem[] => [
  { to: '/', label: 'Home', icon: FiHome },
  { to: '/search', label: 'Search', icon: FiSearch },
  { to: '/compose/tweet', label: 'Create post', icon: FiPlusSquare },
  { to: `/${user.username}`, label: 'Profile', icon: FiUser },
]

// Desktop sidebar. Phase 14 adds Messages (D1).
// Notifications count badge is deferred until the server exposes read state (Phase 2, Q2).
export const getSidebarItems = (user: User): NavItem[] => [
  { to: '/', label: 'Home', icon: FiHome },
  { to: `/${user._id}/notifications`, label: 'Notifications', icon: FiBell },
  { to: `/${user.username}/bookmarks`, label: 'Bookmarks', icon: FiBookmark },
  { to: `/${user.username}`, label: 'Profile', icon: FiUser },
]
