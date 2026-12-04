import { Flex, Portal, Spinner } from '@chakra-ui/react'

// Above every Chakra layer (highest token is tooltip = 1800).
const LOADER_Z_INDEX = 9999

type LoaderProps = {
  // Matches the Redux slice status convention; renders only while 'loading'.
  status?: string
}

// Portaled to <body> so no ancestor's stacking context (transform, z-index, sticky) can trap it.
const Loader = ({ status }: LoaderProps) => {
  if (status !== 'loading') return null

  return (
    <Portal>
      <Flex
        position="fixed"
        top={0}
        left={0}
        right={0}
        bottom={0}
        zIndex={LOADER_Z_INDEX}
        align="center"
        justify="center"
        pointerEvents="none"
      >
        <Spinner size="lg" thickness="3px" color="blue.400" label="Loading" />
      </Flex>
    </Portal>
  )
}

export default Loader
