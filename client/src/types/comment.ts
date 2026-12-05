import type { User } from 'types/user'

// A comment as returned by `GET /comment/:postId` and `POST /comment/:postId`. Only fields the new code reads.
export type Comment = {
  _id: string
  post: string // id of the post it belongs to
  user: Pick<User, '_id' | 'username' | 'fullname'>
  description: string
  likes: string[] // ids of users who liked it
  createdAt: string // ISO date
}
