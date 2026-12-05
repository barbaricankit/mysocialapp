import { Box, Flex } from '@chakra-ui/react'
import { FiImage } from 'react-icons/fi'
import { Link as RouterLink } from 'react-router-dom'
import { useCurrentUser } from 'app/hooks'
import { UserAvatar } from 'components/UserAvatar/UserAvatar'

// Looks like an input, but is a link: the compose screen does the writing (rebuilt in Phase 5).
export const ComposePrompt = () => {
  const user = useCurrentUser()

  return (
    <Flex
      as={RouterLink}
      to="/compose/tweet"
      align="center"
      gap={3}
      px={4}
      py={3}
      borderBottom="1px solid"
      borderColor="border.subtle"
    >
      <UserAvatar name={user.fullname} size="sm" />
      <Box flex={1} px={4} py={2} bg="bg.surface" borderRadius="full" color="text.secondary">
        What's on your mind?
      </Box>
      <Box as={FiImage} aria-hidden color="accent" boxSize={5} />
    </Flex>
  )
}
