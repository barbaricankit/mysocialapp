import { combineReducers, configureStore } from '@reduxjs/toolkit'
import authReducer from '../features/old/auth/authSlice'
import feedReducer from '../features/old/feed/feedSlice'
import followerReducer from '../features/old/user/followers/followerSlice'
import followingReducer from '../features/old/user/following/followingSlice'
import notificationReducer from '../features/old/notification/notificationSlice'
import postReducer from '../features/old/posts/postSlice'
import profileReducer from '../features/old/profile/profileSlice'
import tweetReducer from '../features/old/tweet/tweetSlice'
import userReducer from '../features/old/user/userSlice'

// Keys must stay stable: old screens read them until their phase replaces them.
const rootReducer = combineReducers({
  auth: authReducer,
  feed: feedReducer,
  tweet: tweetReducer,
  notification: notificationReducer,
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
