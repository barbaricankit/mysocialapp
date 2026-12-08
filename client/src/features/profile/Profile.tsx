import { Flex } from '@chakra-ui/react'
import { Navigate, useLocation, useParams } from 'react-router-dom'
import { useCurrentUser } from 'app/hooks'
import { ErrorMessage } from 'components/ErrorMessage/ErrorMessage'
import Loader from 'components/Loader'
import { useEditProfileDialog } from 'features/profile/hooks/useEditProfileDialog'
import { useProfile } from 'features/profile/hooks/useProfile'
import { isFromNav } from 'layouts/AppShell/constants'
import { EditProfileModal } from './EditProfileModal'
import { PostList } from './PostList'
import { ProfileHeader } from './ProfileHeader'
import { ProfileTab, ProfileTabs } from './ProfileTabs'

// Profile page: `/:username` (Posts) and `/:username/bookmarks` (your own Bookmarks tab).
// Someone else's profile has only Posts, so it shows no tab bar (Phase 6 Q12).
export const Profile = ({ tab = 'posts' }: { tab?: ProfileTab }) => {
  const { username = '' } = useParams()
  const me = useCurrentUser()
  const isOwn = username === me.username
  const { user, posts, status, error, retry } = useProfile(username)
  const editor = useEditProfileDialog()
  // Opened from the nav it's a top-level page, so no Back (Phase 8 CR2).
  const showBack = !isFromNav(useLocation().state)

  if (tab === 'bookmarks' && !isOwn) return <Navigate to={`/${username}`} replace />

  const postList = <PostList posts={posts} emptyText="No posts yet" />
  return (
    <Flex direction="column" flex={1}>
      <Loader status={status} />
      {status === 'error' && <ErrorMessage message={error} onRetry={retry} />}
      {user && (
        <>
          <ProfileHeader user={user} isOwn={isOwn} showBack={showBack} onEditProfile={editor.open} />
          {isOwn ? <ProfileTabs username={username} tab={tab} posts={postList} /> : postList}
        </>
      )}
      {isOwn && <EditProfileModal isOpen={editor.isOpen} onClose={editor.close} />}
    </Flex>
  )
}
