import { Button, ButtonProps } from '@chakra-ui/react'
import { useFollow } from 'features/profile/hooks/useFollow'
import type { Followable } from 'features/profile/hooks/useFollow'

type FollowButtonProps = {
  user: Followable
  // Shown while not following, e.g. "Follow back" on a follow notification (Phase 7 Q5).
  label?: string
  size?: ButtonProps['size']
}

// Follow / Following pill, used on profiles and in notifications.
export const FollowButton = ({ user, label = 'Follow', size }: FollowButtonProps) => {
  const { isFollowing, toggleFollow } = useFollow(user)

  return (
    <Button
      variant={isFollowing ? 'secondary' : 'primary'}
      aria-pressed={isFollowing}
      onClick={toggleFollow}
      size={size}
      px={6}
    >
      {isFollowing ? 'Following' : label}
    </Button>
  )
}
