// The logged-in user as returned by the server. Only the fields the new code reads are listed;
// more are added as later phases need them.
export type User = {
  _id: string
  username: string
  fullname: string
  bookmarks: string[] // ids of posts the user bookmarked
}
