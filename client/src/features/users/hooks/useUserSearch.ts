import { useCallback, useEffect, useRef, useState } from 'react'
import { useAppSelector } from 'app/hooks'
import { searchUsers } from 'features/users/api'
import type { Person } from 'types/user'

const DEBOUNCE_MS = 300

type SearchState = {
  status: 'idle' | 'loading' | 'success' | 'error'
  results: Person[] | null // null until the first answer; kept while a newer search runs
  resultsFor: string // the text `results` answer
}
const IDLE: SearchState = { status: 'idle', results: null, resultsFor: '' }

// People search as you type: debounced, and an answer for older text never replaces newer
// results (Phase 8 Q5). Blank text sends nothing. Results live here, never in Redux (Q10).
export const useUserSearch = (text: string) => {
  const token = useAppSelector((state) => state.auth.token)
  const query = text.trim()
  const [state, setState] = useState<SearchState>(IDLE)
  // Numbers each search; only the latest one may write its answer.
  const latest = useRef(0)

  const run = useCallback(() => {
    const id = ++latest.current
    setState((previous) => ({ ...previous, status: 'loading' }))
    searchUsers(query, token).then(
      ({ data }) => {
        if (id !== latest.current) return
        setState(
          data.success
            ? { status: 'success', results: data.users ?? [], resultsFor: query }
            : (previous) => ({ ...previous, status: 'error' }),
        )
      },
      () => id === latest.current && setState((previous) => ({ ...previous, status: 'error' })),
    )
  }, [query, token])

  useEffect(() => {
    latest.current++ // the text changed: whatever is in flight is for older text
    if (!query) {
      setState(IDLE)
      return
    }
    const timer = setTimeout(run, DEBOUNCE_MS)
    return () => clearTimeout(timer)
  }, [query, run])

  return { ...state, query, retry: run }
}
