import { Button } from '@chakra-ui/react'
import { useFollow } from 'features/profile/hooks/useFollow'
import type { ProfileUser } from 'types/user'

// Follow / Following pill. Moves to components/ when notifications need it (Phase 7).
export const FollowButton = ({ user }: { user: ProfileUser }) => {
  const { isFollowing, toggleFollow } = useFollow(user)

  return (
    <Button variant={isFollowing ? 'secondary' : 'primary'} aria-pressed={isFollowing} onClick={toggleFollow} px={6}>
      {isFollowing ? 'Following' : 'Follow'}
    </Button>
  )
}
