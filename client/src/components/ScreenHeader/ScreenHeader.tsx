import { Flex, Heading, IconButton } from '@chakra-ui/react'
import { ReactNode } from 'react'
import { FiArrowLeft } from 'react-icons/fi'
import { useNavigate } from 'react-router-dom'
import { MIN_TAP_TARGET } from 'theme/foundations'

type ScreenHeaderProps = {
  title: string
  // Optional control on the right, such as a ⋯ menu.
  action?: ReactNode
}

// history v5 numbers each browser history entry it creates (`idx` in history.state, 0 = the page
// the app was opened on, and it survives a refresh). Going back from idx 0 would leave the app or
// do nothing, so Back goes home instead.
const hasPreviousPage = () => (window.history.state?.idx ?? 0) > 0

// Top bar of a sub-page: Back · title · optional action. Sticky so Back is always in reach.
export const ScreenHeader = ({ title, action }: ScreenHeaderProps) => {
  const navigate = useNavigate()
  const goBack = () => (hasPreviousPage() ? navigate(-1) : navigate('/'))

  return (
    <Flex
      position="sticky"
      top={0}
      zIndex="sticky"
      align="center"
      gap={1}
      h="56px"
      px={1}
      bg="bg.canvas"
      borderBottom="1px solid"
      borderColor="border.subtle"
    >
      <IconButton
        aria-label="Back"
        icon={<FiArrowLeft size={20} />}
        onClick={goBack}
        variant="plain"
        color="text.primary"
        minW={MIN_TAP_TARGET}
        h={MIN_TAP_TARGET}
      />
      <Heading as="h1" size="md" flex={1} isTruncated>
        {title}
      </Heading>
      {action}
    </Flex>
  )
}
