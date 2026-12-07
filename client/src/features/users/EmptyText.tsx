import { Text } from '@chakra-ui/react'
import { ReactNode } from 'react'

// The grey message shown where a list of people would be.
export const EmptyText = ({ children }: { children: ReactNode }) => (
  <Text p={8} textAlign="center" color="text.secondary">
    {children}
  </Text>
)
