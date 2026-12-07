import { useAppSelector } from 'app/hooks'
import { FollowTab, getFollowList } from 'features/users/api'
import { useLoad } from 'lib/useLoad'

// `username`'s followers or following, fetched on every visit (Phase 8 Q10).
// `owner` is null when the server doesn't know the username.
export const useFollowList = (tab: FollowTab, username: string) => {
  const token = useAppSelector((state) => state.auth.token)
  const { data, ...rest } = useLoad(async () => {
    const { data: body } = await getFollowList(tab, username, token)
    if (!body.success) return { owner: null, people: [] }
    return { owner: body.user ?? null, people: body[tab] ?? [] }
  }, [tab, username, token])
  return { owner: data?.owner ?? null, people: data?.people ?? [], ...rest }
}
