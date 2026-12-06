import { authHeader, http } from 'lib/http'
import type { Notification } from 'types/notification'

// The list is wrapped in the user's notification document, which is null until their first
// notification (Phase 7 Q2). `success: false` comes back with HTTP 200, so callers must check it.
export type NotificationsResponse = {
  success: boolean
  notifications?: { notifications: Notification[] } | null
}

// The logged-in user's notifications; the server reads the user from the token.
export const getNotifications = (token?: string | null) =>
  http.get<NotificationsResponse>('/notification', { headers: authHeader(token) })
