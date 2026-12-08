import { combineReducers, configureStore } from '@reduxjs/toolkit'
import composeReducer from 'features/compose/composeSlice'
import authReducer from 'features/old/auth/authSlice'
import feedReducer from 'features/feed/feedSlice'
import notificationsReducer from 'features/notifications/notificationsSlice'
import postReducer from 'features/post/postSlice'
import profileReducer from 'features/profile/profileSlice'

// Keys must stay stable: the old auth screens read `auth` until Phase 16.
const rootReducer = combineReducers({
  auth: authReducer,
  feed: feedReducer,
  compose: composeReducer,
  notifications: notificationsReducer,
  profile: profileReducer,
  post: postReducer,
})

export type RootState = ReturnType<typeof rootReducer>

export const makeStore = (preloadedState?: Partial<RootState>) =>
  configureStore({ reducer: rootReducer, preloadedState })

export const store = makeStore()

export type AppStore = ReturnType<typeof makeStore>
export type AppDispatch = AppStore['dispatch']
