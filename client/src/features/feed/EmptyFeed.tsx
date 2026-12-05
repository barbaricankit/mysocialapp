import { Button, Flex, Text } from '@chakra-ui/react'
import { Link as RouterLink } from 'react-router-dom'

export const EmptyFeed = () => (
  <Flex direction="column" align="center" gap={3} p={8} textAlign="center">
    <Text color="text.secondary">Your feed is empty. Follow people to see their posts here.</Text>
    <Button as={RouterLink} to="/discoverpeople" variant="primary">
      Find people to follow
    </Button>
  </Flex>
)
