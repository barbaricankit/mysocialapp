import { useEffect } from 'react'
import { useAppDispatch, useAppSelector, useCurrentUser } from 'app/hooks'
import { fetchBookmarks } from 'features/profile/profileSlice'

// The logged-in user's bookmarked posts. Kept between visits: a revisit shows them at once and
// refreshes in the background (Phase 6 CR3).
// Filtered by `auth.user.bookmarks`, so a post unbookmarked here leaves the list at once and comes
// back if the request fails (usePostBookmark undoes it).
export const useBookmarks = () => {
  const dispatch = useAppDispatch()
  const { bookmarks: savedIds } = useCurrentUser()
  const { bookmarks, bookmarksStatus: status, bookmarksError: error } = useAppSelector((state) => state.profile)

  useEffect(() => {
    dispatch(fetchBookmarks())
  }, [dispatch])

  const posts = bookmarks.filter(({ _id }) => savedIds.includes(_id))
  return {
    posts,
    status,
    error,
    isEmpty: status === 'success' && posts.length === 0,
    retry: () => dispatch(fetchBookmarks()),
  }
}
