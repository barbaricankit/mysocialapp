import { Box, Button, Flex, Link, Text } from '@chakra-ui/react'
import { FaHeart } from 'react-icons/fa'
import { FiHeart } from 'react-icons/fi'
import { Link as RouterLink } from 'react-router-dom'
import { UserAvatar } from 'components/UserAvatar/UserAvatar'
import { MIN_TAP_TARGET } from 'theme/foundations'
import type { Comment } from 'types/comment'
import { AuthorLine } from './AuthorLine'
import { useCommentLike } from 'features/post/hooks/useCommentLike'

// One comment. Like only: replies and the ⋯ menu need the backend (Phase 11).
export const CommentRow = ({ comment }: { comment: Comment }) => {
  const { isLiked, likeCount, toggleLike } = useCommentLike(comment)

  return (
    <Flex as="article" gap={3} px={4} pt={3} pb={1} borderBottom="1px solid" borderColor="border.subtle">
      <Link as={RouterLink} to={`/${comment.user.username}`} aria-hidden tabIndex={-1} flexShrink={0}>
        <UserAvatar name={comment.user.fullname} size="sm" />
      </Link>
      <Box flex={1} minW={0}>
        <AuthorLine user={comment.user} createdAt={comment.createdAt} />
        <Text mt={1} whiteSpace="pre-wrap" wordBreak="break-word">
          {comment.description}
        </Text>
        <Button
          aria-label="Like comment"
          aria-pressed={isLiked}
          onClick={toggleLike}
          variant="press"
          size="sm"
          ml={-3}
          minW={MIN_TAP_TARGET}
          h={MIN_TAP_TARGET}
          fontWeight="normal"
          color={isLiked ? 'like' : 'text.secondary'}
          leftIcon={isLiked ? <FaHeart /> : <FiHeart />}
        >
          {likeCount || null}
        </Button>
      </Box>
    </Flex>
  )
}
