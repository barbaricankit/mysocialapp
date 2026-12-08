import { Flex, IconButton, Text } from '@chakra-ui/react'
import { FiSearch } from 'react-icons/fi'
import { useNavigate } from 'react-router-dom'
import { ErrorMessage } from 'components/ErrorMessage/ErrorMessage'
import Loader from 'components/Loader'
import { ScreenHeader } from 'components/ScreenHeader/ScreenHeader'
import { useSuggestions } from 'features/users/hooks/useSuggestions'
import { MIN_TAP_TARGET } from 'theme/foundations'
import { EmptyText } from './EmptyText'
import { PeopleList } from './PeopleList'

// Find Friends (`/discoverpeople`, Phase 8 Q7). Following someone keeps their row, so a mis-tap
// can be undone.
export const FindFriends = () => {
  const navigate = useNavigate()
  const { people, status, error, retry } = useSuggestions()

  return (
    <Flex direction="column" flex={1}>
      <ScreenHeader
        title="Find Friends"
        action={
          <IconButton
            aria-label="Search"
            icon={<FiSearch size={20} />}
            variant="plain"
            minW={MIN_TAP_TARGET}
            h={MIN_TAP_TARGET}
            onClick={() => navigate('/search')}
          />
        }
      />
      <Text px={4} pt={3} pb={1} color="text.secondary">
        Discover cricket lovers to follow
      </Text>
      <Loader status={status} />
      {status === 'error' && <ErrorMessage message={error} onRetry={retry} />}
      {status === 'success' &&
        (people.length ? (
          <PeopleList label="People to follow" people={people} showFollow />
        ) : (
          <EmptyText>You&apos;re following everyone</EmptyText>
        ))}
    </Flex>
  )
}
