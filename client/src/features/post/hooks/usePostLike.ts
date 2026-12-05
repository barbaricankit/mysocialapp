import { useToast } from '@chakra-ui/react'
import { useAppDispatch, useAppSelector, useCurrentUser } from 'app/hooks'
import { togglePostLike } from 'features/feed/feedSlice'
import { userLikedProfilePost } from 'features/old/profile/profileSlice'
import { likePost } from 'features/post/api'
import type { Post } from 'types/post'

// Like state for one post. Optimistic: the store changes at once and is put back if the request fails.
export const usePostLike = (post: Post) => {
  const dispatch = useAppDispatch()
  const toast = useToast()
  const user = useCurrentUser()
  const token = useAppSelector((state) => state.auth.token)

  // The same post may be listed on the profile page too (old slice until Phase 6), so keep both in step.
  const toggleEverywhere = () => {
    const ids = { postId: post._id, userId: user._id }
    dispatch(togglePostLike(ids))
    dispatch(userLikedProfilePost(ids))
  }

  const toggleLike = () => {
    toggleEverywhere()
    likePost(post._id, token).catch(() => {
      toggleEverywhere()
      toast({ status: 'error', title: "Couldn't like this post" })
    })
  }

  return {
    isLiked: post.likes.includes(user._id),
    likeCount: post.likes.length,
    toggleLike,
  }
}
