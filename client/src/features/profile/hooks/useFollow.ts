import { useToast } from '@chakra-ui/react'
import { useAppDispatch, useAppSelector, useCurrentUser } from 'app/hooks'
import { updateUserFollowing } from 'features/old/auth/authSlice'
import { followUser } from 'features/profile/api'
import { toggleFollower } from 'features/profile/profileSlice'
import type { User } from 'types/user'

// Anyone who can be followed: a profile, or the person behind a notification.
export type Followable = Pick<User, '_id' | 'username'>

// Follow state for one user. Optimistic: your following list and, if their profile is the one
// stored, their follower count change at once, and both go back if the request fails (Phase 6 Q7).
export const useFollow = (profile: Followable) => {
  const dispatch = useAppDispatch()
  const toast = useToast()
  const me = useCurrentUser()
  const token = useAppSelector((state) => state.auth.token)
  const isFollowing = me.following.includes(profile._id)

  const toggleEverywhere = () => {
    dispatch(updateUserFollowing({ followId: profile._id }))
    dispatch(toggleFollower({ profileId: profile._id, userId: me._id }))
  }

  const toggleFollow = () => {
    const failure = `Couldn't ${isFollowing ? 'unfollow' : 'follow'} @${profile.username}`
    toggleEverywhere()
    followUser(profile._id, token).catch(() => {
      toggleEverywhere()
      toast({ status: 'error', title: failure })
    })
  }

  return { isFollowing, toggleFollow }
}
