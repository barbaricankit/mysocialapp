import { authHeader, http } from 'lib/http'
import type { Post } from 'types/post'

// `success: false` comes back with HTTP 200, so callers must check it.
export type FeedResponse = { success: boolean; feeds?: Post[] }

export const getFeed = (token?: string | null) => http.get<FeedResponse>('/feeds', { headers: authHeader(token) })
