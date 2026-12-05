import { useEffect } from 'react'
import { useAppDispatch, useAppSelector, useCurrentUser } from 'app/hooks'
import { fetchMyProfile, fetchProfile } from 'features/profile/profileSlice'

// The profile at `/:username` and its posts (Phase 6 CR3):
// - Yours is kept: a revisit shows it at once and refreshes in the background.
// - Anyone else's is reloaded on every visit, with the loader.
export const useProfile = (username: string) => {
  const dispatch = useAppDispatch()
  const isOwn = username === useCurrentUser().username
  const profile = useAppSelector((state) => state.profile)
  const load = () => dispatch(isOwn ? fetchMyProfile(username) : fetchProfile(username))

  // Effect, not a render-time call: starting the request is a side effect.
  useEffect(() => {
    dispatch(isOwn ? fetchMyProfile(username) : fetchProfile(username))
  }, [username, isOwn, dispatch])

  if (isOwn) {
    return {
      user: profile.mine?.user ?? null,
      posts: profile.mine?.posts ?? [],
      // Before the first request starts, show the loader, not an empty page.
      status: profile.mineStatus === 'idle' ? 'loading' : profile.mineStatus,
      error: profile.mineError,
      retry: load,
    }
  }
  // Until the effect runs, the store may still hold a previous profile: never show it.
  const isCurrent = profile.username === username
  return {
    user: isCurrent ? profile.user : null,
    posts: isCurrent ? profile.posts : [],
    status: isCurrent ? profile.status : 'loading',
    error: profile.error,
    retry: load,
  }
}
