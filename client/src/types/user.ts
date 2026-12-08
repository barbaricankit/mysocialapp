// The logged-in user as returned by the server. Only the fields the new code reads are listed;
// more are added as later phases need them.
export type User = {
  _id: string
  username: string
  firstname: string
  lastname: string
  fullname: string // built by the server: `${firstname} ${lastname}`
  email: string
  bio?: string
  following: string[] // ids of users they follow
  bookmarks: string[] // ids of posts the user bookmarked
}

// Someone's profile as shown on `/:username`. Only public fields are read, although the server
// currently sends more (email, bookmarks); B0 stops that (Phase 6 Q11).
export type ProfileUser = Pick<User, '_id' | 'username' | 'fullname' | 'following'> & {
  bio?: string
  followers: string[] // ids of users following them
}

// What the server sends back after a profile edit, and what `userUpdated` carries.
export type UpdatedUser = Pick<User, '_id' | 'username' | 'fullname'> & Partial<User>

// Someone in a list of people (search, suggestions, followers). Only public fields are read, although
// the server currently sends whole user documents; B0 stops that (Phase 8 Q1).
export type Person = Pick<User, '_id' | 'username' | 'fullname'>
