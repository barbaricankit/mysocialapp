import { Box, Button, Flex, Heading, HStack, IconButton, Text } from '@chakra-ui/react'
import { FiChevronLeft } from 'react-icons/fi'
import { UserAvatar } from 'components/UserAvatar/UserAvatar'
import { useGoBack } from 'lib/useGoBack'
import { MIN_TAP_TARGET } from 'theme/foundations'
import type { ProfileUser } from 'types/user'
import { FollowButton } from 'components/FollowButton/FollowButton'
import { FollowCounts } from './FollowCounts'
import { SettingsMenu } from './SettingsMenu'

const BANNER_HEIGHT = { base: '120px', md: '160px' }
const AVATAR_OVERLAP = '-40px'

type ProfileHeaderProps = { user: ProfileUser; isOwn: boolean; showBack: boolean; onEditProfile: () => void }

const BACK_INSET = 2

// Banner, overlapping avatar, actions, name, handle, bio and counts.
// The banner is a gradient until cover upload exists, and "Joined" waits for B11 (Phase 6 Q1, Q9).
// Back sits over the banner's top-left corner, as a dark round button so it reads on any cover.
export const ProfileHeader = ({ user, isOwn, showBack, onEditProfile }: ProfileHeaderProps) => {
  const goBack = useGoBack()
  return (
    <Box position="relative">
      <Box h={BANNER_HEIGHT} bgGradient="linear(to-r, brand.500, brand.300)" aria-hidden />
      {showBack && (
        <IconButton
          aria-label="Back"
          icon={<FiChevronLeft size={24} />}
          onClick={goBack}
          position="absolute"
          top={BACK_INSET}
          left={BACK_INSET}
          minW={MIN_TAP_TARGET}
          h={MIN_TAP_TARGET}
          borderRadius="full"
          color="white"
          bg="blackAlpha.500"
          _hover={{ bg: 'blackAlpha.600' }}
          _active={{ bg: 'blackAlpha.700' }}
        />
      )}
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
        <Text color="text.secondary">{user.username}</Text>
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
}
