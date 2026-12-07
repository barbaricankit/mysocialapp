import { Box, Flex, Link } from '@chakra-ui/react'
import { createSearchParams, Link as RouterLink, useLocation, useNavigate } from 'react-router-dom'
import { ErrorMessage } from 'components/ErrorMessage/ErrorMessage'
import Loader from 'components/Loader'
import { SearchInput } from 'components/SearchInput/SearchInput'
import { useUserSearch } from 'features/users/hooks/useUserSearch'
import { EmptyText } from './EmptyText'
import { PeopleList } from './PeopleList'

// The full people search (`/search`, Phase 8 Q6). The text lives in the URL (`?q=`), so the
// desktop dropdown can hand it over and refresh or Back keep it. Results show no Follow pill (Q4).
export const SearchPage = () => {
  const navigate = useNavigate()
  const text = new URLSearchParams(useLocation().search).get('q') ?? ''
  const { status, results, resultsFor, query, retry } = useUserSearch(text)
  // `replace`: typing must not add a history entry per letter.
  const setText = (value: string) =>
    navigate(value ? `/search?${createSearchParams({ q: value })}` : '/search', { replace: true })

  return (
    <Flex direction="column" flex={1}>
      {/* The top bar on mobile, where the app header is hidden. */}
      <Box position="sticky" top={0} zIndex="sticky" px={4} py={2} bg="bg.canvas">
        <SearchInput value={text} onValueChange={setText} autoFocus />
      </Box>
      {!query && (
        <EmptyText>
          Search for people by name or username
          <br />
          <Link as={RouterLink} to="/discoverpeople" color="accent" fontWeight="semibold">
            Find friends
          </Link>
        </EmptyText>
      )}
      {query && status === 'error' && <ErrorMessage message="Couldn't search right now." onRetry={retry} />}
      {query && status !== 'error' && (
        <>
          <Loader status={results === null ? 'loading' : undefined} />
          {results?.length === 0 && <EmptyText>No people match &apos;{resultsFor}&apos;</EmptyText>}
          {!!results?.length && <PeopleList label="Search results" people={results} />}
        </>
      )}
    </Flex>
  )
}
