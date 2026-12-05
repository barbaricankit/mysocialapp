import { TypedUseSelectorHook, useDispatch, useSelector } from 'react-redux'
import type { User } from 'types/user'
import type { AppDispatch, RootState } from './store'

export const useAppDispatch = () => useDispatch<AppDispatch>()
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector

// The old auth slice is untyped JS (TS infers `user: {}`), so the cast lives here, once.
// Remove it when the auth slice is rewritten in TypeScript (Phase 16).
export const useCurrentUser = () => useAppSelector((state) => state.auth.user) as User
