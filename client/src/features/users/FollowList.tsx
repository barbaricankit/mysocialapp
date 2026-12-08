import { Flex } from '@chakra-ui/react'
import { useParams } from 'react-router-dom'
import { ErrorMessage } from 'components/ErrorMessage/ErrorMessage'
import Loader from 'components/Loader'
import { ScreenHeader } from 'components/ScreenHeader/ScreenHeader'
import type { FollowTab } from 'features/users/api'
import { useFollowList } from 'features/users/hooks/useFollowList'
import { EmptyText } from './EmptyText'
import { FollowTabs } from './FollowTabs'
import { PeopleList } from './PeopleList'

const LABEL: Record<FollowTab, string> = { followers: 'Followers', following: 'Following' }
const EMPTY: Record<FollowTab, string> = { followers: 'No followers yet', following: 'Not following anyone yet' }

// `/:username/followers` and `/:username/following` (Phase 8 Q8).
export const FollowList = ({ tab }: { tab: FollowTab }) => {
  const { username = '' } = useParams()
  const { owner, people, status, error, retry } = useFollowList(tab, username)

  return (
    <Flex direction="column" flex={1}>
      <ScreenHeader title={owner?.fullname ?? username} />
      <FollowTabs username={username} />
      <Loader status={status} />
      {status === 'error' && <ErrorMessage message={error} onRetry={retry} />}
      {status === 'success' && !owner && <EmptyText>This account doesn&apos;t exist</EmptyText>}
      {status === 'success' &&
        owner &&
        (people.length ? (
          <PeopleList label={LABEL[tab]} people={people} showFollow />
        ) : (
          <EmptyText>{EMPTY[tab]}</EmptyText>
        ))}
    </Flex>
  )
}
