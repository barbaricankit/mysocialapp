import { Box, Flex, Spinner, Text } from '@chakra-ui/react'
import { ErrorMessage } from 'components/ErrorMessage/ErrorMessage'
import { CommentRow } from './CommentRow'
import { useComments } from 'features/post/hooks/useComments'

// `flex={1}` lets the list fill the page, so the comment box sits at the bottom even with few comments.
export const CommentList = ({ postId }: { postId: string }) => {
  const { comments, status, error, isEmpty, retry } = useComments(postId)

  return (
    <Box as="section" aria-label="Comments" flex={1}>
      {status === 'loading' && (
        <Flex justify="center" p={6}>
          <Spinner color="accent" label="Loading comments" />
        </Flex>
      )}
      {status === 'error' && <ErrorMessage message={error} onRetry={retry} />}
      {isEmpty && (
        <Text p={8} textAlign="center" color="text.secondary">
          No comments yet
        </Text>
      )}
      {comments.map((comment) => (
        <CommentRow key={comment._id} comment={comment} />
      ))}
    </Box>
  )
}
