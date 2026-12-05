import { Box, Flex, Heading } from '@chakra-ui/react'
import { RiChatSmileFill } from 'react-icons/ri'

const SIZES = {
  md: { icon: 22, padding: 2, heading: 'md' },
  lg: { icon: 40, padding: 3, heading: '2xl' },
} as const

type LogoProps = { size?: keyof typeof SIZES }

// CricoTweet mark (D5): white chat icon on a blue rounded badge + wordmark.
export const Logo = ({ size = 'md' }: LogoProps) => {
  const s = SIZES[size]
  return (
    <Flex align="center">
      <Box bg="accent" borderRadius="xl" p={s.padding}>
        <RiChatSmileFill color="white" size={s.icon} aria-hidden="true" />
      </Box>
      <Heading as="span" ml={3} size={s.heading} color="text.primary">
        CricoTweet
      </Heading>
    </Flex>
  )
}
