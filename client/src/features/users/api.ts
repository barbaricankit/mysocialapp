import { authHeader, http } from 'lib/http'
import type { Person } from 'types/user'

// `success: false` comes back with HTTP 200, so callers must check it.
export type SearchResponse = { success: boolean; users?: Person[] }
export type SuggestionsResponse = { success: boolean; usersToFollow?: Person[] }
export type FollowListResponse = { success: boolean; user?: Person; followers?: Person[]; following?: Person[] }
export type FollowTab = 'followers' | 'following'

// The server puts the text straight into a regex, so `(` hangs the request (Phase 8 Q1).
// ponytail: escaped on the client until B0 escapes on the server; then delete this, or names get double-escaped.
const escapeRegex = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

// People whose name or username contains `text` (case-insensitive). No limit on the server.
export const searchUsers = (text: string, token?: string | null) =>
  http.post<SearchResponse>('/user/searchedUser', { searchedText: escapeRegex(text) }, { headers: authHeader(token) })

// Everyone the logged-in user doesn't follow yet.
export const getSuggestions = (token?: string | null) =>
  http.get<SuggestionsResponse>('/follow', { headers: authHeader(token) })

// A user's followers or the people they follow, plus that user.
export const getFollowList = (tab: FollowTab, username: string, token?: string | null) =>
  http.get<FollowListResponse>(`/${tab === 'followers' ? 'follower' : 'following'}/${encodeURIComponent(username)}`, {
    headers: authHeader(token),
  })
