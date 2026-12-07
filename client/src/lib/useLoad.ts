import { DependencyList, useEffect, useState } from 'react'
import { toApiError } from 'lib/http'

type LoadState<T> = { status: 'loading' | 'success' | 'error'; data?: T; error: string }

// Runs `load` on mount and whenever `deps` change, and again on `retry()`. Answers for old deps are
// dropped. For lists that are fetched on every visit and never stored (Phase 8 Q10).
export const useLoad = <T>(load: () => Promise<T>, deps: DependencyList) => {
  const [state, setState] = useState<LoadState<T>>({ status: 'loading', error: '' })
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    let isCurrent = true
    setState({ status: 'loading', error: '' })
    load().then(
      (data) => isCurrent && setState({ status: 'success', data, error: '' }),
      (error) => isCurrent && setState({ status: 'error', error: toApiError(error).message }),
    )
    return () => {
      isCurrent = false
    }
    // `load` is a new function on every render; the caller's deps say when it really changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [...deps, attempt])

  return { ...state, retry: () => setAttempt((count) => count + 1) }
}
