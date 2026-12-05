import { Box } from '@chakra-ui/react'
import { ErrorMessage } from 'components/ErrorMessage/ErrorMessage'
import Loader from 'components/Loader'
import { PostCard } from 'features/post/PostCard'
import { ComposePrompt } from './ComposePrompt'
import { EmptyFeed } from './EmptyFeed'
import { FeedTabs } from './FeedTabs'
import { useFeed } from 'features/feed/hooks/useFeed'

// Home page (`/`).
export const Feed = () => {
  const { posts, status, error, isEmpty, retry } = useFeed()

  return (
    <Box>
      <FeedTabs />
      <ComposePrompt />
      <Loader status={status} />
      {status === 'error' && <ErrorMessage message={error} onRetry={retry} />}
      {isEmpty && <EmptyFeed />}
      {posts.map((post) => (
        <PostCard key={post._id} post={post} />
      ))}
    </Box>
  )
}
