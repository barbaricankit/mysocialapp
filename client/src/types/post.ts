import type { User } from 'types/user'

// An uploaded image as stored on a post. Older posts hold Cloudinary's whole upload response;
// only these two fields are read, and only these two are sent since Phase 5.
export type Attachment = { secure_url: string; original_filename?: string }

// A post as returned by `/feeds` (and the profile/post endpoints). Only fields the new code reads.
export type Post = {
  _id: string
  user: Pick<User, '_id' | 'username' | 'fullname'>
  description: string
  attachment?: Attachment
  likes: string[] // ids of users who liked it
  comments: number // count only
  createdAt: string // ISO date
}
