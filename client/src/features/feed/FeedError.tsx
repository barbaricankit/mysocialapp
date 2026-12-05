import { Button, Flex, Text } from '@chakra-ui/react'

type FeedErrorProps = { message: string; onRetry: () => void }

export const FeedError = ({ message, onRetry }: FeedErrorProps) => (
  <Flex direction="column" align="center" gap={3} p={8} textAlign="center">
    <Text role="alert" color="text.secondary">
      {message}
    </Text>
    <Button variant="secondary" onClick={onRetry}>
      Try again
    </Button>
  </Flex>
)
