import { Route, Routes } from 'react-router-dom'
import { Login, SignIn, SignUp } from 'features/old/auth'
import Feeds from 'features/old/feed/Feeds'
import Notifications from 'features/old/notification/Notifications'
import PostPage from 'features/old/posts/PostPage'
import BookMarksPage from 'features/old/profile/BookMarksPage'
import Profile from 'features/old/profile/Profile'
import AddNewTweet from 'features/old/tweet/AddNewTweet'
import DiscoverPeople from 'features/old/user/DiscoverPeople'
import Followers from 'features/old/user/followers/Followers'
import Following from 'features/old/user/following/Following'
import SearchPage from 'features/old/user/SearchPage'
import { AppShell } from 'layouts/AppShell/AppShell'
import { RequireAuth } from './RequireAuth'

// Every route in the app. Pages still come from features/old/ until their phase rebuilds them
// (see docs/REDESIGN_PLAN.md).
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
      <Route path="/" element={<Feeds bg="bg.canvas" />} />
      <Route path="search" element={<SearchPage />} />
      <Route path="discoverpeople" element={<DiscoverPeople />} />
      <Route path="compose/tweet" element={<AddNewTweet />} />
      <Route path=":username" element={<Profile />} />
      <Route path=":username/status/:id" element={<PostPage />} />
      <Route path=":userId/notifications" element={<Notifications />} />
      <Route path=":username/followers" element={<Followers />} />
      <Route path=":username/following" element={<Following />} />
      <Route path=":username/bookmarks" element={<BookMarksPage />} />
    </Route>
  </Routes>
)
