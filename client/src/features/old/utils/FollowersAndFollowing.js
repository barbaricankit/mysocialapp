import { Flex, Text } from '@chakra-ui/react'
import { NavLink } from 'react-router-dom'
import { useTheme } from '../theme-context'

const FollowersAndFollowing = ({ user }) => {
  const { btnColor } = useTheme()

  return (
    <Flex alignItems="center" w="100%">
      <Flex alignItems="center">
        <Text fontWeight="500">{user?.following?.length}</Text>
        <NavLink
          to={`/@${user?.username}/following`}
          state={{ user, path: window.location.pathname }}
        >
          <Text fontWeight="400" color={btnColor} fontSize="md" ml={1}>
            Following
          </Text>
        </NavLink>
      </Flex>

      <Flex pl={4} alignItems="center">
        <Text fontWeight="500">{user?.followers?.length}</Text>
        <NavLink
          to={`/@${user?.username}/followers`}
          state={{ user, path: window.location.pathname }}
        >
          <Text fontWeight="400" color={btnColor} fontSize="md" ml={1}>
            Followers
          </Text>
        </NavLink>
      </Flex>
    </Flex>
  )
}

export default FollowersAndFollowing
