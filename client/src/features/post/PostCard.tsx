import { Box, Button, Flex, HStack, Image, Link, Text } from '@chakra-ui/react'
import { FiMessageCircle } from 'react-icons/fi'
import { Link as RouterLink } from 'react-router-dom'
import { UserAvatar } from 'components/UserAvatar/UserAvatar'
import { MIN_TAP_TARGET } from 'theme/foundations'
import type { Post } from 'types/post'
import { formatPostTime } from './formatPostTime'
import { LikeButton } from './LikeButton'
import { PostMenu } from './PostMenu'
import { ShareButton } from './ShareButton'

// The old post detail page picks the post from the feed slice when it sees this router state.
// TODO(Phase 4): drop once post detail is rebuilt.
const FROM_FEED = { page: 'feeds' }

const commentLabel = (count: number) => (count === 1 ? '1 comment' : `${count} comments`)

// One post in a list: author, text, image and the action row.
// Retweet is hidden until the backend supports it (Phase 11).
export const PostCard = ({ post }: { post: Post }) => {
  const { user } = post
  const profilePath = `/${user.username}`
  const postPath = `/${user.username}/status/${post._id}`

  return (
    <Flex as="article" gap={3} px={4} pt={3} pb={1} borderBottom="1px solid" borderColor="border.subtle">
      {/* Hidden from assistive tech: the name link below goes to the same place. */}
      <Link as={RouterLink} to={profilePath} aria-hidden tabIndex={-1} flexShrink={0}>
        <UserAvatar name={user.fullname} />
      </Link>

      <Box flex={1} minW={0}>
        <Flex align="start">
          <Box flex={1} minW={0} lineHeight="short">
            <Link as={RouterLink} to={profilePath} fontWeight="bold" color="text.primary" isTruncated display="block">
              {user.fullname}
            </Link>
            <Text fontSize="sm" color="text.secondary" isTruncated>
              <span>@{user.username}</span>
              <span aria-hidden> · </span>
              <time dateTime={post.createdAt}>{formatPostTime(post.createdAt)}</time>
            </Text>
          </Box>
          <PostMenu post={post} />
        </Flex>

        <Link as={RouterLink} to={postPath} state={FROM_FEED} display="block" mt={1} _hover={{ textDecoration: 'none' }}>
          <Text whiteSpace="pre-wrap" wordBreak="break-word">
            {post.description}
          </Text>
          {post.attachment && (
            <Image
              src={post.attachment.secure_url}
              alt={post.attachment.original_filename || 'Post image'}
              loading="lazy"
              mt={2}
              w="100%"
              maxH="510px"
              objectFit="cover"
              borderRadius="card"
            />
          )}
        </Link>

        <HStack justify="space-between" mt={1} ml={-3}>
          <Button
            as={RouterLink}
            to={postPath}
            state={FROM_FEED}
            aria-label={commentLabel(post.comments)}
            variant="ghost"
            size="sm"
            minW={MIN_TAP_TARGET}
            h={MIN_TAP_TARGET}
            fontWeight="normal"
            color="text.secondary"
            leftIcon={<FiMessageCircle />}
          >
            {post.comments || null}
          </Button>
          <LikeButton post={post} />
          <ShareButton path={postPath} />
        </HStack>
      </Box>
    </Flex>
  )
}
