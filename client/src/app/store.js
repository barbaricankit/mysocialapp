import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../features/old/auth/authSlice";
import feedReducer from "../features/old/feed/feedSlice";
import followerReducer from "../features/old/user/followers/followerSlice";
import followingReducer from "../features/old/user/following/followingSlice";
import notificationReducer from "../features/old/notification/notificationSlice";
import tweetReducer from "../features/old/tweet/tweetSlice";
import profileReducer from "../features/old/profile/profileSlice";
import userReducer from "../features/old/user/userSlice";
import postReducer from "../features/old/posts/postSlice";
export const store = configureStore({
  reducer: {
    auth: authReducer,
    feed: feedReducer,
    tweet: tweetReducer,
    notification: notificationReducer,
    followers: followerReducer,
    following: followingReducer,
    profile: profileReducer,
    user: userReducer,
    post: postReducer,
  },
});
