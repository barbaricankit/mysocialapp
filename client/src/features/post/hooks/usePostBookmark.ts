import { useToast } from '@chakra-ui/react'
import { useAppDispatch, useAppSelector, useCurrentUser } from 'app/hooks'
import { userBookmarkedPost } from 'features/old/auth/authSlice'
import { bookmarkPost } from 'features/post/api'
import type { Post } from 'types/post'

// Bookmark state for one post. Optimistic, like usePostLike. The Bookmarks tab filters its list by
// `auth.user.bookmarks`, so a removed bookmark leaves it at once (and comes back on failure).
export const usePostBookmark = (post: Post) => {
  const dispatch = useAppDispatch()
  const toast = useToast()
  const user = useCurrentUser()
  const token = useAppSelector((state) => state.auth.token)

  const toggleBookmark = () => {
    dispatch(userBookmarkedPost({ postId: post._id }))
    bookmarkPost(post._id, token).catch(() => {
      dispatch(userBookmarkedPost({ postId: post._id }))
      toast({ status: 'error', title: "Couldn't update bookmark" })
    })
  }

  return { isBookmarked: user.bookmarks.includes(post._id), toggleBookmark }
}
