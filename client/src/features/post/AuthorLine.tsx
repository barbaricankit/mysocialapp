import { Box, Link, Text } from '@chakra-ui/react'
import { Link as RouterLink } from 'react-router-dom'
import type { User } from 'types/user'
import { formatPostTime } from 'lib/formatPostTime'

type AuthorLineProps = {
  user: Pick<User, 'username' | 'fullname'>
  createdAt: string
}

// Fixed line heights make the two-line block exactly 36px, and the avatar beside it the same,
// so their top and bottom edges line up whatever the font renders at.
const NAME_LINE_HEIGHT = 20
const HANDLE_LINE_HEIGHT = 16
export const AUTHOR_AVATAR_SIZE = `${NAME_LINE_HEIGHT + HANDLE_LINE_HEIGHT}px`

// "Full Name" (link to the profile), then "username · 3h" (no @, Phase 8 CR1). Shared by post cards, the post detail and comments.
export const AuthorLine = ({ user, createdAt }: AuthorLineProps) => (
  <Box flex={1} minW={0}>
    <Link
      as={RouterLink}
      to={`/${user.username}`}
      fontWeight="bold"
      color="text.primary"
      lineHeight={`${NAME_LINE_HEIGHT}px`}
      isTruncated
      display="block"
    >
      {user.fullname}
    </Link>
    <Text fontSize="xs" lineHeight={`${HANDLE_LINE_HEIGHT}px`} color="text.secondary" isTruncated>
      <span>{user.username}</span>
      <span aria-hidden> · </span>
      <time dateTime={createdAt}>{formatPostTime(createdAt)}</time>
    </Text>
  </Box>
)
