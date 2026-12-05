import { Button, Flex, Text } from '@chakra-ui/react'

type ErrorMessageProps = { message: string; onRetry: () => void }

// A failed load: the reason, and a way to retry. Used by the feed and the post detail page.
export const ErrorMessage = ({ message, onRetry }: ErrorMessageProps) => (
  <Flex direction="column" align="center" gap={3} p={8} textAlign="center">
    <Text role="alert" color="text.secondary">
      {message}
    </Text>
    <Button variant="secondary" onClick={onRetry}>
      Try again
    </Button>
  </Flex>
)
