import { useToast } from '@chakra-ui/react'
import { useAppDispatch, useAppSelector, useCurrentUser } from 'app/hooks'
import { likeComment } from 'features/post/api'
import { toggleCommentLike } from 'features/post/postSlice'
import type { Comment } from 'types/comment'

// Like state for one comment. Optimistic, like usePostLike: undone if the request fails.
export const useCommentLike = (comment: Comment) => {
  const dispatch = useAppDispatch()
  const toast = useToast()
  const user = useCurrentUser()
  const token = useAppSelector((state) => state.auth.token)

  const toggleLike = () => {
    const toggle = () => dispatch(toggleCommentLike({ commentId: comment._id, userId: user._id }))
    toggle()
    likeComment(comment._id, token).catch(() => {
      toggle()
      toast({ status: 'error', title: "Couldn't like this comment" })
    })
  }

  return {
    isLiked: comment.likes.includes(user._id),
    likeCount: comment.likes.length,
    toggleLike,
  }
}
