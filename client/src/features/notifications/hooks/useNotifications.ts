import { useEffect } from 'react'
import { useAppDispatch, useAppSelector } from 'app/hooks'
import { fetchNotifications } from 'features/notifications/notificationsSlice'

// Notifications for `/notifications`. Kept between visits: a revisit shows the stored list at once
// and refreshes it in the background (Phase 7 Q7).
export const useNotifications = () => {
  const dispatch = useAppDispatch()
  const { notifications, status, error } = useAppSelector((state) => state.notifications)

  useEffect(() => {
    dispatch(fetchNotifications())
  }, [dispatch])

  return { notifications, status, error, retry: () => dispatch(fetchNotifications()) }
}
