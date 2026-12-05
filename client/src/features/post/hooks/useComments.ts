import { useEffect } from 'react'
import { useAppDispatch, useAppSelector } from 'app/hooks'
import { fetchComments } from 'features/post/postSlice'

// Comments of the open post. Always fetched fresh on open: they change more often than the post.
export const useComments = (postId: string) => {
  const dispatch = useAppDispatch()
  const { comments, commentsStatus: status, commentsError: error } = useAppSelector((state) => state.post)

  useEffect(() => {
    dispatch(fetchComments(postId))
  }, [postId, dispatch])

  return {
    comments,
    status,
    error,
    isEmpty: status === 'success' && comments.length === 0,
    retry: () => dispatch(fetchComments(postId)),
  }
}
