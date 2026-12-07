import { IconType } from 'react-icons'
import { FiBell, FiBookmark, FiHome, FiPlusSquare, FiSearch, FiUser } from 'react-icons/fi'
import type { User } from 'types/user'

export type NavItem = {
  to: string
  label: string
  icon: IconType
  // Other paths on which this item is the current page.
  alsoCurrentOn?: string[]
}

// Your own follow lists belong to Profile (Phase 8 CR3).
const ownFollowLists = (user: User) => [`/${user.username}/followers`, `/${user.username}/following`]

// All app navigation in one place. Paths that include the user are built per user.

// Mobile bottom nav. Phase 14 adds Chats between Create post and Profile (D1).
export const getBottomNavItems = (user: User): NavItem[] => [
  { to: '/', label: 'Home', icon: FiHome },
  { to: '/search', label: 'Search', icon: FiSearch },
  { to: '/compose/tweet', label: 'Create post', icon: FiPlusSquare },
  // No Bookmarks item on mobile, so the Bookmarks tab belongs to Profile too.
  {
    to: `/${user.username}`,
    label: 'Profile',
    icon: FiUser,
    alsoCurrentOn: [`/${user.username}/bookmarks`, ...ownFollowLists(user)],
  },
]

// Desktop sidebar. Phase 14 adds Messages (D1).
// Notifications count badge is deferred until the server exposes read state (Phase 2, Q2).
export const getSidebarItems = (user: User): NavItem[] => [
  { to: '/', label: 'Home', icon: FiHome },
  { to: '/notifications', label: 'Notifications', icon: FiBell },
  { to: `/${user.username}/bookmarks`, label: 'Bookmarks', icon: FiBookmark },
  { to: `/${user.username}`, label: 'Profile', icon: FiUser, alsoCurrentOn: ownFollowLists(user) },
]
