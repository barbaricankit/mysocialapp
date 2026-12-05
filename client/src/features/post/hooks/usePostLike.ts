import { useToast } from '@chakra-ui/react'
import { useAppDispatch, useAppSelector, useCurrentUser } from 'app/hooks'
import { togglePostLike } from 'features/feed/feedSlice'
import { likePost } from 'features/post/api'
import { togglePostLike as toggleOpenPostLike } from 'features/post/postSlice'
import { togglePostLike as toggleProfilePostLike } from 'features/profile/profileSlice'
import type { Post } from 'types/post'

// Like state for one post. Optimistic: the store changes at once and is put back if the request fails.
export const usePostLike = (post: Post) => {
  const dispatch = useAppDispatch()
  const toast = useToast()
  const user = useCurrentUser()
  const token = useAppSelector((state) => state.auth.token)

  // The same post can be in the feed, the profile lists (posts, bookmarks) and the post detail
  // page's own copy; keep all of them in step. Each reducer skips a post it doesn't hold.
  const toggleEverywhere = () => {
    const ids = { postId: post._id, userId: user._id }
    dispatch(togglePostLike(ids))
    dispatch(toggleProfilePostLike(ids))
    dispatch(toggleOpenPostLike(ids))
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
