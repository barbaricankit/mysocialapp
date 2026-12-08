import { useAppSelector } from 'app/hooks'
import { getSuggestions } from 'features/users/api'
import { useLoad } from 'lib/useLoad'

// People to follow, fetched on every visit (Phase 8 Q10).
export const useSuggestions = () => {
  const token = useAppSelector((state) => state.auth.token)
  const { data = [], ...rest } = useLoad(async () => {
    const response = await getSuggestions(token)
    if (!response.data.success) throw new Error('Could not load suggestions')
    return response.data.usersToFollow ?? []
  }, [token])
  return { people: data, ...rest }
}
