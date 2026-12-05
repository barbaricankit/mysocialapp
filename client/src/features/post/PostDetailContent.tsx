import { Box, Flex, HStack, Image, Link, Text, VisuallyHidden } from '@chakra-ui/react'
import { FiMessageCircle } from 'react-icons/fi'
import { Link as RouterLink } from 'react-router-dom'
import { UserAvatar } from 'components/UserAvatar/UserAvatar'
import { MIN_TAP_TARGET } from 'theme/foundations'
import type { Post } from 'types/post'
import { AUTHOR_AVATAR_SIZE, AuthorLine } from './AuthorLine'
import { LikeButton } from './LikeButton'
import { ShareButton } from './ShareButton'

// The open post on the detail page: like a feed card, but larger text that isn't a link.
// Its ⋯ menu lives in the page header (Phase 4 Q7).
export const PostDetailContent = ({ post }: { post: Post }) => {
  const { username } = post.user

  return (
    <Box as="article" px={4} pt={3} pb={3} borderBottom="1px solid" borderColor="border.subtle">
      <Flex gap={3} align="center">
        {/* Hidden from assistive tech: the name link next to it goes to the same place. */}
        <Link as={RouterLink} to={`/${username}`} aria-hidden tabIndex={-1} flexShrink={0}>
          <UserAvatar name={post.user.fullname} size="sm" boxSize={AUTHOR_AVATAR_SIZE} />
        </Link>
        <AuthorLine user={post.user} createdAt={post.createdAt} />
      </Flex>

      <Text mt={3} fontSize="lg" whiteSpace="pre-wrap" wordBreak="break-word">
        {post.description}
      </Text>
      {post.attachment && (
        <Image
          src={post.attachment.secure_url}
          alt={post.attachment.original_filename || 'Post image'}
          mt={3}
          maxH="600px"
          display="block" // natural proportions, left-aligned, never cropped or stretched
          maxW="100%"
          borderRadius="card"
        />
      )}

      <HStack justify="space-between" mt={2} ml={-3}>
        <HStack spacing={2} minW={MIN_TAP_TARGET} h={MIN_TAP_TARGET} px={3} color="text.secondary" fontSize="sm">
          <FiMessageCircle aria-hidden />
          <span>{post.comments}</span>
          <VisuallyHidden>comments</VisuallyHidden>
        </HStack>
        <LikeButton post={post} />
        <ShareButton path={`/${username}/status/${post._id}`} />
      </HStack>
    </Box>
  )
}
