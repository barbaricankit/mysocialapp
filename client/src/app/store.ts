import { combineReducers, configureStore } from '@reduxjs/toolkit'
import composeReducer from 'features/compose/composeSlice'
import authReducer from 'features/old/auth/authSlice'
import feedReducer from 'features/feed/feedSlice'
import notificationsReducer from 'features/notifications/notificationsSlice'
import followerReducer from 'features/old/user/followers/followerSlice'
import followingReducer from 'features/old/user/following/followingSlice'
import postReducer from 'features/post/postSlice'
import profileReducer from 'features/profile/profileSlice'
import userReducer from 'features/old/user/userSlice'

// Keys must stay stable: old screens read them until their phase replaces them.
const rootReducer = combineReducers({
  auth: authReducer,
  feed: feedReducer,
  compose: composeReducer,
  notifications: notificationsReducer,
  followers: followerReducer,
  following: followingReducer,
  profile: profileReducer,
  user: userReducer,
  post: postReducer,
})

export type RootState = ReturnType<typeof rootReducer>

export const makeStore = (preloadedState?: Partial<RootState>) =>
  configureStore({ reducer: rootReducer, preloadedState })

export const store = makeStore()

export type AppStore = ReturnType<typeof makeStore>
export type AppDispatch = AppStore['dispatch']
