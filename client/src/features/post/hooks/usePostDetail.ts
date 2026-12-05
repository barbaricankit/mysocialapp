import { useEffect } from 'react'
import { useAppDispatch, useAppSelector } from 'app/hooks'
import { fetchPost } from 'features/post/postSlice'
import type { Post } from 'types/post'

// The post for the detail page. Uses a copy already in the store (feed, then the old profile list,
// then a previously fetched post) so opening a post from a list is instant; fetches only if none.
export const usePostDetail = (postId: string) => {
  const dispatch = useAppDispatch()
  const listed = useAppSelector(
    ({ feed, profile }) =>
      feed.feeds.find(({ _id }) => _id === postId) ??
      // Old profile slice is untyped JS until Phase 6.
      (profile.posts as Post[]).find(({ _id }) => _id === postId),
  )
  const { post: fetched, status, error } = useAppSelector((state) => state.post)
  const post = listed ?? (fetched?._id === postId ? fetched : undefined)

  const isMissing = !post
  // Effect, not a render-time call: starting the request is a side effect. Runs again only for a new id.
  useEffect(() => {
    if (isMissing) dispatch(fetchPost(postId))
  }, [isMissing, postId, dispatch])

  return {
    post,
    isLoading: isMissing && status === 'loading',
    error: isMissing && status === 'error' ? error : '',
    retry: () => dispatch(fetchPost(postId)),
  }
}
