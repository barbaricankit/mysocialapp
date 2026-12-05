import { ErrorMessage } from 'components/ErrorMessage/ErrorMessage'
import Loader from 'components/Loader'
import { useBookmarks } from 'features/profile/hooks/useBookmarks'
import { PostList } from './PostList'

// The Bookmarks tab (your own profile only).
export const BookmarkList = () => {
  const { posts, status, error, retry } = useBookmarks()

  if (status === 'error') return <ErrorMessage message={error} onRetry={retry} />
  if (status !== 'success') return <Loader status="loading" /> // first load only; refreshes keep 'success'
  return <PostList posts={posts} emptyText="No bookmarks yet" />
}
