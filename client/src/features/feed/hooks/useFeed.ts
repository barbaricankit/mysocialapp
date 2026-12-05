import { useEffect } from 'react'
import { useAppDispatch, useAppSelector } from 'app/hooks'
import { fetchFeed } from 'features/feed/feedSlice'

// Feed data for the home page. Fetches once per session: coming back to `/` reuses the posts in the store.
export const useFeed = () => {
  const dispatch = useAppDispatch()
  const { feeds, status, error } = useAppSelector((state) => state.feed)

  // Effect, not a render-time call: starting the request is a side effect.
  useEffect(() => {
    if (status === 'idle') dispatch(fetchFeed())
  }, [status, dispatch])

  return {
    posts: feeds,
    status,
    error,
    isEmpty: status === 'success' && feeds.length === 0,
    retry: () => dispatch(fetchFeed()),
  }
}
