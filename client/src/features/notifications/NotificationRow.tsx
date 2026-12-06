import { Box, Flex, Image, Link, LinkBox, LinkOverlay, Text } from '@chakra-ui/react'
import { Link as RouterLink } from 'react-router-dom'
import { useCurrentUser } from 'app/hooks'
import { FollowButton } from 'components/FollowButton/FollowButton'
import { UserAvatar } from 'components/UserAvatar/UserAvatar'
import { formatPostTime } from 'lib/formatPostTime'
import type { Notification, NotificationType } from 'types/notification'

// Only what the server backs today (Phase 7 Q1): a like may be on anyone's post, so not "your post".
const ACTION: Record<NotificationType, string> = {
  COMMENT_TYPE: 'commented on your post',
  LIKED_TYPE: 'liked a post',
  POST_TYPE: 'posted',
  FOLLOWER_TYPE: 'started following you',
}

const THUMBNAIL_SIZE = '48px'

// Sits above the row's overlay link, so it stays clickable on its own.
const aboveOverlay = { position: 'relative', zIndex: 1 } as const

// One notification. The whole row is a link (LinkOverlay): to the post, or for a follow, to the
// follower's profile. The actor's name and "Follow back" stay separate controls on top of it.
export const NotificationRow = ({ notification }: { notification: Notification }) => {
  const me = useCurrentUser()
  const { user: actor, post, notification_type: type, created_at: createdAt } = notification
  const isFollow = type === 'FOLLOWER_TYPE'
  // PostDetail reads only the id; the username is the author when known, else the actor (Phase 7 Q4).
  const postPath = post && `/${post.user === me._id ? me.username : actor.username}/status/${post._id}`

  return (
    <LinkBox as="li" display="flex" gap={3} px={4} py={3} borderBottom="1px solid" borderColor="border.subtle">
      <UserAvatar name={actor.fullname} size="sm" />
      <Box flex={1} minW={0}>
        <Text color="text.primary">
          {isFollow ? (
            <LinkOverlay as={RouterLink} to={`/${actor.username}`}>
              <strong>{actor.fullname}</strong> {ACTION[type]}
            </LinkOverlay>
          ) : (
            <>
              <Link as={RouterLink} to={`/${actor.username}`} fontWeight="bold">
                {actor.fullname}
              </Link>{' '}
              {ACTION[type]}
            </>
          )}
          <Text as="span" color="text.secondary" fontSize="sm">
            {' · '}
            <time dateTime={createdAt}>{formatPostTime(createdAt)}</time>
          </Text>
        </Text>
        {post && postPath && (
          <Flex mt={2} gap={3} align="center" p={2} bg="bg.surface" borderRadius="md">
            {post.attachment && (
              <Image
                src={post.attachment.secure_url}
                alt={post.attachment.original_filename || 'Post image'}
                boxSize={THUMBNAIL_SIZE}
                objectFit="cover"
                borderRadius="md"
                flexShrink={0}
              />
            )}
            <LinkOverlay as={RouterLink} to={postPath} fontSize="sm" color="text.secondary" noOfLines={2}>
              {post.description}
            </LinkOverlay>
          </Flex>
        )}
      </Box>
      {isFollow && (
        <Box {...aboveOverlay} alignSelf="center">
          <FollowButton user={actor} label="Follow back" size="sm" />
        </Box>
      )}
    </LinkBox>
  )
}
