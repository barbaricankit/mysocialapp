import { authHeader, http } from 'lib/http'

// Both endpoints toggle: calling them again undoes the like/bookmark.
export const likePost = (postId: string, token?: string | null) =>
  http.post(`/liked/post/${postId}`, undefined, { headers: authHeader(token) })

export const bookmarkPost = (postId: string, token?: string | null) =>
  http.post(`/bookmarks/post/${postId}`, undefined, { headers: authHeader(token) })
