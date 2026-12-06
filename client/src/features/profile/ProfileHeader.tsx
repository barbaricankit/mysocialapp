import { Box, Button, Flex, Heading, HStack, Text } from '@chakra-ui/react'
import { UserAvatar } from 'components/UserAvatar/UserAvatar'
import type { ProfileUser } from 'types/user'
import { FollowButton } from 'components/FollowButton/FollowButton'
import { FollowCounts } from './FollowCounts'
import { SettingsMenu } from './SettingsMenu'

const BANNER_HEIGHT = { base: '120px', md: '160px' }
const AVATAR_OVERLAP = '-40px'

type ProfileHeaderProps = { user: ProfileUser; isOwn: boolean; onEditProfile: () => void }

// Banner, overlapping avatar, actions, name, handle, bio and counts.
// The banner is a gradient until cover upload exists, and "Joined" waits for B11 (Phase 6 Q1, Q9).
export const ProfileHeader = ({ user, isOwn, onEditProfile }: ProfileHeaderProps) => (
  <Box>
    <Box h={BANNER_HEIGHT} bgGradient="linear(to-r, brand.500, brand.300)" aria-hidden />
    <Flex px={4} mt={AVATAR_OVERLAP} justify="space-between" align="flex-end">
      <Box borderRadius="full" border="4px solid" borderColor="bg.canvas" bg="bg.canvas">
        <UserAvatar name={user.fullname} size="xl" />
      </Box>
      <HStack spacing={1}>
        {isOwn ? (
          <>
            <Button variant="secondary" onClick={onEditProfile} px={5}>
              Edit Profile
            </Button>
            <SettingsMenu />
          </>
        ) : (
          <FollowButton user={user} />
        )}
      </HStack>
    </Flex>
    <Box px={4} pt={3} pb={4}>
      <Heading as="h1" size="md">
        {user.fullname}
      </Heading>
      <Text color="text.secondary">@{user.username}</Text>
      {user.bio && (
        <Text mt={3} whiteSpace="pre-wrap">
          {user.bio}
        </Text>
      )}
      <Box mt={3}>
        <FollowCounts user={user} />
      </Box>
    </Box>
  </Box>
)
