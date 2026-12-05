import { Box, Link, Text } from '@chakra-ui/react'
import { Link as RouterLink } from 'react-router-dom'
import type { User } from 'types/user'
import { formatPostTime } from './formatPostTime'

type AuthorLineProps = {
  user: Pick<User, 'username' | 'fullname'>
  createdAt: string
}

// "Full Name" (link to the profile), then "@handle · 3h". Shared by post cards, the post detail and comments.
export const AuthorLine = ({ user, createdAt }: AuthorLineProps) => (
  <Box flex={1} minW={0} lineHeight="short">
    <Link as={RouterLink} to={`/${user.username}`} fontWeight="bold" color="text.primary" isTruncated display="block">
      {user.fullname}
    </Link>
    <Text fontSize="xs" color="text.secondary" isTruncated>
      <span>@{user.username}</span>
      <span aria-hidden> · </span>
      <time dateTime={createdAt}>{formatPostTime(createdAt)}</time>
    </Text>
  </Box>
)
