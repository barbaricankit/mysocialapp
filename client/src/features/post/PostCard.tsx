import { Box, Button, Flex, HStack, Image, Link, Text } from '@chakra-ui/react'
import { FiMessageCircle } from 'react-icons/fi'
import { Link as RouterLink } from 'react-router-dom'
import { UserAvatar } from 'components/UserAvatar/UserAvatar'
import { MIN_TAP_TARGET } from 'theme/foundations'
import type { Post } from 'types/post'
import { AUTHOR_AVATAR_SIZE, AuthorLine } from './AuthorLine'
import { LikeButton } from './LikeButton'
import { PostMenu } from './PostMenu'
import { ShareButton } from './ShareButton'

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
        <UserAvatar name={user.fullname} size="sm" boxSize={AUTHOR_AVATAR_SIZE} />
      </Link>

      <Box flex={1} minW={0}>
        <Flex align="start">
          <AuthorLine user={user} createdAt={post.createdAt} />
          <PostMenu post={post} />
        </Flex>

        <Link as={RouterLink} to={postPath} display="block" mt={1} _hover={{ textDecoration: 'none' }}>
          <Text whiteSpace="pre-wrap" wordBreak="break-word">
            {post.description}
          </Text>
          {post.attachment && (
            <Image
              src={post.attachment.secure_url}
              alt={post.attachment.original_filename || 'Post image'}
              loading="lazy"
              mt={2}
              maxH="510px"
              display="block" // natural proportions, left-aligned, never cropped or stretched
              maxW="100%"
              borderRadius="card"
            />
          )}
        </Link>

        <HStack justify="space-between" mt={1} ml={-3}>
          <Button
            as={RouterLink}
            to={postPath}
            aria-label={commentLabel(post.comments)}
            variant="plain"
            size="sm"
            minW={MIN_TAP_TARGET}
            h={MIN_TAP_TARGET}
            fontWeight="normal"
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
