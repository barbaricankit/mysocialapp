import { Flex, ListItem } from '@chakra-ui/react'
import { ReactNode } from 'react'

type SearchOptionProps = {
  id: string
  isActive: boolean
  onChoose: () => void
  onHover: () => void
  children: ReactNode
}

// One row of the search dropdown (`role="option"`). Holds no links or buttons: the input keeps
// focus, and the dropdown handles choosing (Phase 8 Q5).
export const SearchOption = ({ id, isActive, onChoose, onHover, children }: SearchOptionProps) => (
  <ListItem
    id={id}
    role="option"
    aria-selected={isActive}
    onClick={onChoose}
    onMouseEnter={onHover}
    cursor="pointer"
    bg={isActive ? 'bg.subtle' : undefined}
  >
    <Flex align="center" gap={3} px={4} py={2}>
      {children}
    </Flex>
  </ListItem>
)
