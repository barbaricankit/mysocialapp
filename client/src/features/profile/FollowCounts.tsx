import { HStack, Link, Text } from '@chakra-ui/react'
import { Link as RouterLink } from 'react-router-dom'
import type { ProfileUser } from 'types/user'

const CountLink = ({ to, count, label }: { to: string; count: number; label: string }) => (
  <Link as={RouterLink} to={to} color="text.secondary">
    <Text as="span" fontWeight="bold" color="text.primary">
      {count}
    </Text>{' '}
    {label}
  </Link>
)

// "N Following · N Followers". The old follower screens still expect `/@username/…` until Phase 8.
export const FollowCounts = ({ user }: { user: ProfileUser }) => (
  <HStack spacing={4} fontSize="sm">
    <CountLink to={`/@${user.username}/following`} count={user.following.length} label="Following" />
    <CountLink to={`/@${user.username}/followers`} count={user.followers.length} label="Followers" />
  </HStack>
)
