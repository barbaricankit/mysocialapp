import { Route, Routes } from 'react-router-dom'
import { CreatePost } from 'features/compose/CreatePost'
import { Feed } from 'features/feed/Feed'
import { Notifications } from 'features/notifications/Notifications'
import { Login, SignIn, SignUp } from 'features/old/auth'
import { PostDetail } from 'features/post/PostDetail'
import { Profile } from 'features/profile/Profile'
import { FindFriends } from 'features/users/FindFriends'
import { FollowList } from 'features/users/FollowList'
import { SearchPage } from 'features/users/SearchPage'
import { AppShell } from 'layouts/AppShell/AppShell'
import { RequireAuth } from './RequireAuth'

// Every route in the app. Only the auth screens still come from features/old/ (Phase 16).
export const AppRoutes = () => (
  <Routes>
    {/* Public: auth screens, no app shell. */}
    <Route path="/login" element={<Login />} />
    <Route path="/signin" element={<SignIn />} />
    <Route path="/signup" element={<SignUp />} />

    {/* Logged in: each page renders inside the app shell. */}
    <Route
      path="/"
      element={
        <RequireAuth>
          <AppShell />
        </RequireAuth>
      }
    >
      <Route path="/" element={<Feed />} />
      <Route path="search" element={<SearchPage />} />
      <Route path="discoverpeople" element={<FindFriends />} />
      <Route path="compose/tweet" element={<CreatePost />} />
      <Route path="notifications" element={<Notifications />} />
      <Route path=":username" element={<Profile />} />
      <Route path=":username/status/:id" element={<PostDetail />} />
      <Route path=":username/followers" element={<FollowList tab="followers" />} />
      <Route path=":username/following" element={<FollowList tab="following" />} />
      <Route path=":username/bookmarks" element={<Profile tab="bookmarks" />} />
    </Route>
  </Routes>
)
