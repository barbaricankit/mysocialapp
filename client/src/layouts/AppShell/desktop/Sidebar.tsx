import { Box, Button, Flex, Spacer, VStack } from '@chakra-ui/react'
import { NavLink } from 'react-router-dom'
import { useCurrentUser } from 'app/hooks'
import { Logo } from 'components/Logo/Logo'
import { getSidebarItems } from 'layouts/AppShell/navItems'
import { SidebarAccount } from './SidebarAccount'
import { SidebarItem } from './SidebarItem'

const SIDEBAR_WIDTH = '260px'

// Main navigation on desktop: logo, nav links, Create Post, and the account row at the bottom.
export const Sidebar = () => {
  const user = useCurrentUser()

  return (
    <Flex
      as="nav"
      aria-label="Sidebar"
      direction="column"
      position="sticky"
      top={0}
      h="100vh"
      w={SIDEBAR_WIDTH}
      flexShrink={0}
      p={4}
      borderRight="1px solid"
      borderColor="border.subtle"
    >
      <Box px={2} mb={6}>
        <Logo />
      </Box>
      <VStack align="stretch" spacing={1}>
        {getSidebarItems(user).map((item) => (
          <SidebarItem key={item.label} {...item} />
        ))}
      </VStack>
      <Button as={NavLink} to="/compose/tweet" variant="primary" size="lg" mt={6}>
        Create Post
      </Button>
      <Spacer />
      <SidebarAccount />
    </Flex>
  )
}
