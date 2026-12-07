import { Box, LinkBox, LinkOverlay, Text } from '@chakra-ui/react'
import { Link as RouterLink } from 'react-router-dom'
import { useCurrentUser } from 'app/hooks'
import { FollowButton } from 'components/FollowButton/FollowButton'
import { UserAvatar } from 'components/UserAvatar/UserAvatar'
import type { Person } from 'types/user'

type UserRowProps = { person: Person; showFollow?: boolean }

// Sits above the row's overlay link, so it stays clickable on its own.
const aboveOverlay = { position: 'relative', zIndex: 1 } as const

// Avatar, name and username (no @, Phase 8 CR1). The whole row opens the profile. The optional
// Follow pill is never shown on your own row (Phase 8 Q9). Render inside a list.
export const UserRow = ({ person, showFollow = false }: UserRowProps) => {
  const me = useCurrentUser()

  return (
    <LinkBox as="li" display="flex" alignItems="center" gap={3} px={4} py={3}>
      <UserAvatar name={person.fullname} size="sm" />
      <Box flex={1} minW={0}>
        <LinkOverlay as={RouterLink} to={`/${person.username}`} display="block" fontWeight="bold" isTruncated>
          {person.fullname}
        </LinkOverlay>
        <Text fontSize="sm" color="text.secondary" isTruncated>
          {person.username}
        </Text>
      </Box>
      {showFollow && person._id !== me._id && (
        <Box {...aboveOverlay}>
          <FollowButton user={person} size="sm" />
        </Box>
      )}
    </LinkBox>
  )
}
