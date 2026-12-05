import type { Post } from 'types/post'

// A post by Virat (not the logged-in user, see loggedInState), created 2 hours ago.
export const makePost = (overrides: Partial<Post> = {}): Post => ({
  _id: 'p1',
  user: { _id: 'u2', username: 'virat', fullname: 'Virat Kohli' },
  description: 'What a match!',
  likes: [],
  comments: 0,
  createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
  ...overrides,
})
