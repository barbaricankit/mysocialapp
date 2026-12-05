import type { User } from 'types/user'

// A post as returned by `/feeds` (and the profile/post endpoints). Only fields the new code reads.
export type Post = {
  _id: string
  user: Pick<User, '_id' | 'username' | 'fullname'>
  description: string
  attachment?: { secure_url: string; original_filename?: string }
  likes: string[] // ids of users who liked it
  comments: number // count only
  createdAt: string // ISO date
}
