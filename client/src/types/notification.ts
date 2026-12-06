import type { Post } from 'types/post'
import type { User } from 'types/user'

export type NotificationType = 'POST_TYPE' | 'LIKED_TYPE' | 'COMMENT_TYPE' | 'FOLLOWER_TYPE'

// The post as `GET /notification` populates it: its author is an id, not a user (Phase 7 Q4).
export type NotificationPost = Pick<Post, '_id' | 'description' | 'attachment'> & { user: string }

// One notification as returned by `GET /notification`. Only fields the new code reads; the server
// sends the actor's whole user record (Phase 7 Q9).
export type Notification = {
  _id: string
  notification_type: NotificationType
  user: Pick<User, '_id' | 'username' | 'fullname'> // who did it
  post: NotificationPost | null // null for follows, deleted posts and comment likes (Phase 7 Q2)
  created_at: string // ISO date
}
