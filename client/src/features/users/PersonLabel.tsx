import { Box, Text } from '@chakra-ui/react'

// Name over username, beside the avatar.
export const PersonLabel = ({ name, username }: { name: string; username: string }) => (
  <Box minW={0}>
    <Text fontWeight="bold" isTruncated>
      {name}
    </Text>
    <Text fontSize="sm" color="text.secondary" isTruncated>
      {username}
    </Text>
  </Box>
)
