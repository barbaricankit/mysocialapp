import { Flex, Heading, IconButton, VisuallyHidden } from '@chakra-ui/react'
import { ReactNode } from 'react'
import { FiChevronLeft } from 'react-icons/fi'
import { useGoBack } from 'lib/useGoBack'
import { MIN_TAP_TARGET } from 'theme/foundations'

type ScreenHeaderProps = (
  | { title: string; hiddenTitle?: never }
  // No visible title (the post page, Phase 6 CR4); the heading is kept for screen readers.
  | { title?: never; hiddenTitle: string }
) & {
  // Optional control on the right, such as a ⋯ menu.
  action?: ReactNode
}

// Top bar of a sub-page: Back · title · optional action. Sticky so Back is always in reach.
export const ScreenHeader = ({ title, hiddenTitle, action }: ScreenHeaderProps) => {
  const goBack = useGoBack()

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
        icon={<FiChevronLeft size={24} />}
        onClick={goBack}
        variant="plain"
        color="text.primary"
        minW={MIN_TAP_TARGET}
        h={MIN_TAP_TARGET}
      />
      {title ? (
        <Heading as="h1" size="md" flex={1} isTruncated>
          {title}
        </Heading>
      ) : (
        <>
          <VisuallyHidden as="h1">{hiddenTitle}</VisuallyHidden>
          <Flex flex={1} />
        </>
      )}
      {action}
    </Flex>
  )
}
