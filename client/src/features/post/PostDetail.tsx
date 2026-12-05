import { Flex } from '@chakra-ui/react'
import { useParams } from 'react-router-dom'
import { ErrorMessage } from 'components/ErrorMessage/ErrorMessage'
import Loader from 'components/Loader'
import { ScreenHeader } from 'components/ScreenHeader/ScreenHeader'
import { CommentInput } from './CommentInput'
import { CommentList } from './CommentList'
import { PostDetailContent } from './PostDetailContent'
import { PostMenu } from './PostMenu'
import { usePostDetail } from 'features/post/hooks/usePostDetail'

// Post detail page (`/:username/status/:id`): the post, its comments and the comment box.
// Full-screen on mobile (no app header or bottom nav, Phase 4 Q1).
export const PostDetail = () => {
  const { id = '' } = useParams()
  const { post, isLoading, error, retry } = usePostDetail(id)

  return (
    <Flex direction="column" flex={1}>
      {/* The page is the post: no visible title, only Back and ⋯ (Phase 6 CR4). */}
      <ScreenHeader hiddenTitle="Post" action={post && <PostMenu post={post} />} />
      <Loader status={isLoading ? 'loading' : undefined} />
      {error && <ErrorMessage message={error} onRetry={retry} />}
      {post && (
        <>
          <PostDetailContent post={post} />
          <CommentList postId={post._id} />
          <CommentInput postId={post._id} />
        </>
      )}
    </Flex>
  )
}
