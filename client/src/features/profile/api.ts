import { authHeader, http } from 'lib/http'
import type { Post } from 'types/post'
import type { ProfileUser, UpdatedUser } from 'types/user'

// `success: false` comes back with HTTP 200, so callers must check it.
export type ProfileResponse = { success: boolean; user?: ProfileUser; posts?: Post[] }
export type BookmarksResponse = { success: boolean; posts?: Post[] }
export type UserDetailsResponse = { success: boolean; user?: UpdatedUser }
export type UserDetails = { firstname: string; lastname: string; email: string; bio: string }

// The profile and that user's posts (newest first) in one request (Phase 6 Q2).
export const getProfile = (username: string, token?: string | null) =>
  http.get<ProfileResponse>(`/profile/posts/${encodeURIComponent(username)}`, { headers: authHeader(token) })

// The logged-in user's bookmarked posts.
export const getBookmarks = (token?: string | null) =>
  http.get<BookmarksResponse>('/bookmarks', { headers: authHeader(token) })

// Overwrites all four fields, so the caller sends the unchanged email back (Phase 6 Q5).
export const saveUserDetails = (user: UserDetails, token?: string | null) =>
  http.post<UserDetailsResponse>('/user/details', { user }, { headers: authHeader(token) })

// Toggles: calling it again unfollows.
export const followUser = (followId: string, token?: string | null) =>
  http.post('/follow', { followId }, { headers: authHeader(token) })
