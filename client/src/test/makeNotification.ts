import type { Notification } from 'types/notification'

const HOUR = 60 * 60 * 1000
export const hoursAgo = (hours: number) => new Date(Date.now() - hours * HOUR).toISOString()

// Bob commented on Ankit's (u1, see loggedInState) post p1, 1 hour ago.
export const makeNotification = (overrides: Partial<Notification> = {}): Notification => ({
  _id: 'n1',
  notification_type: 'COMMENT_TYPE',
  user: { _id: 'u2', username: 'bob', fullname: 'Bob Jones' },
  post: { _id: 'p1', user: 'u1', description: 'My century knock' },
  created_at: hoursAgo(1),
  ...overrides,
})

// `GET /notification` wraps the list in the user's notification document, or sends null (Phase 7 Q2).
export const notificationResponse = (notifications: Notification[] | null) => ({
  data: { success: true, notifications: notifications && { notifiedUserId: 'u1', notifications } },
})
