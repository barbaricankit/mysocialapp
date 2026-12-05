import { useEffect } from 'react'
import { useAppDispatch, useAppSelector } from 'app/hooks'
import { fetchFeed } from 'features/feed/feedSlice'

// Feed data for the home page. Kept between visits: coming back to `/` shows the stored posts at
// once and refreshes them in the background (Phase 6 CR3).
export const useFeed = () => {
  const dispatch = useAppDispatch()
  const { feeds, status, error } = useAppSelector((state) => state.feed)

  // Effect, not a render-time call: starting the request is a side effect.
  useEffect(() => {
    dispatch(fetchFeed())
  }, [dispatch])

  return {
    posts: feeds,
    status,
    error,
    isEmpty: status === 'success' && feeds.length === 0,
    retry: () => dispatch(fetchFeed()),
  }
}
