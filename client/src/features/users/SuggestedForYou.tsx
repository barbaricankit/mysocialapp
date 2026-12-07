import { Box, Flex, Heading, Link } from '@chakra-ui/react'
import { Link as RouterLink } from 'react-router-dom'
import { useSuggestions } from 'features/users/hooks/useSuggestions'
import { PeopleList } from './PeopleList'

const SHOWN = 3

// "Suggested for you" in the desktop right rail (Phase 8 Q3). A side panel, so on failure or with
// no one to suggest it's simply left out.
export const SuggestedForYou = () => {
  const { people, status } = useSuggestions()
  if (status !== 'success' || !people.length) return null

  return (
    <Box bg="bg.surface" borderRadius="card" py={3}>
      <Flex justify="space-between" align="baseline" px={4} pb={1}>
        <Heading as="h2" size="sm">
          Suggested for you
        </Heading>
        <Link as={RouterLink} to="/discoverpeople" color="accent" fontSize="sm" fontWeight="semibold">
          See all
        </Link>
      </Flex>
      <PeopleList label="Suggested for you" people={people.slice(0, SHOWN)} showFollow />
    </Box>
  )
}
