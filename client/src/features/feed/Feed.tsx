import { Flex } from '@chakra-ui/react'
import { ErrorMessage } from 'components/ErrorMessage/ErrorMessage'
import Loader from 'components/Loader'
import { PostCard } from 'features/post/PostCard'
import { ComposePrompt } from './ComposePrompt'
import { EmptyFeed } from './EmptyFeed'
import { useFeed } from 'features/feed/hooks/useFeed'

// Home page (`/`).
export const Feed = () => {
  const { posts, status, error, isEmpty, retry } = useFeed()

  return (
    <Flex direction="column" flex={1}>
      <ComposePrompt />
      <Loader status={status} />
      {status === 'error' && <ErrorMessage message={error} onRetry={retry} />}
      {isEmpty && <EmptyFeed />}
      {posts.map((post) => (
        <PostCard key={post._id} post={post} />
      ))}
    </Flex>
  )
}
