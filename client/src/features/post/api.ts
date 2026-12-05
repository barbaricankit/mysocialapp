import { authHeader, http } from 'lib/http'
import type { Comment } from 'types/comment'
import type { Post } from 'types/post'

// `success: false` comes back with HTTP 200, so callers must check it.
export type PostResponse = { success: boolean; post?: Post }
export type CommentsResponse = { success: boolean; comments?: Comment[] }
// Creating a comment answers with the new comment under `comments` (a single object, not a list).
export type NewCommentResponse = { success: boolean; comments?: Comment }

export const getPost = (postId: string, token?: string | null) =>
  http.get<PostResponse>(`/posts/${postId}`, { headers: authHeader(token) })

// Newest first (the server sorts them).
export const getComments = (postId: string, token?: string | null) =>
  http.get<CommentsResponse>(`/comment/${postId}`, { headers: authHeader(token) })

export const postComment = (postId: string, description: string, token?: string | null) =>
  http.post<NewCommentResponse>(`/comment/${postId}`, { description }, { headers: authHeader(token) })

// The like and bookmark endpoints toggle: calling them again undoes the like/bookmark.
export const likePost = (postId: string, token?: string | null) =>
  http.post(`/liked/post/${postId}`, undefined, { headers: authHeader(token) })

export const likeComment = (commentId: string, token?: string | null) =>
  http.post(`/liked/comment/${commentId}`, undefined, { headers: authHeader(token) })

export const bookmarkPost = (postId: string, token?: string | null) =>
  http.post(`/bookmarks/post/${postId}`, undefined, { headers: authHeader(token) })
