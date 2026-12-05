import { useToast } from '@chakra-ui/react'
import { useAppDispatch, useAppSelector, useCurrentUser } from 'app/hooks'
import { userBookmarkedPost } from 'features/old/auth/authSlice'
import { updateBookmarkStatus } from 'features/old/profile/profileSlice'
import { bookmarkPost } from 'features/post/api'
import type { Post } from 'types/post'

// Bookmark state for one post. Optimistic, like usePostLike. On success the old bookmarks list
// is marked stale so it refetches next time it is opened.
export const usePostBookmark = (post: Post) => {
  const dispatch = useAppDispatch()
  const toast = useToast()
  const user = useCurrentUser()
  const token = useAppSelector((state) => state.auth.token)

  const toggleBookmark = () => {
    dispatch(userBookmarkedPost({ postId: post._id }))
    bookmarkPost(post._id, token)
      .then(() => dispatch(updateBookmarkStatus()))
      .catch(() => {
        dispatch(userBookmarkedPost({ postId: post._id }))
        toast({ status: 'error', title: "Couldn't update bookmark" })
      })
  }

  return { isBookmarked: user.bookmarks.includes(post._id), toggleBookmark }
}
