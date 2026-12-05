import type { Comment } from 'types/comment'

// A comment by Rohit on post p1 (the post from makePost), created 1 hour ago.
export const makeComment = (overrides: Partial<Comment> = {}): Comment => ({
  _id: 'c1',
  post: 'p1',
  user: { _id: 'u3', username: 'rohit', fullname: 'Rohit Sharma' },
  description: 'Absolutely!',
  likes: [],
  createdAt: new Date(Date.now() - 60 * 60 * 1000).toISOString(),
  ...overrides,
})
