import { IconButton, Input, InputGroup, InputLeftElement, InputProps, InputRightElement } from '@chakra-ui/react'
import { useRef } from 'react'
import { FiSearch, FiX } from 'react-icons/fi'

type SearchInputProps = Omit<InputProps, 'value' | 'onChange'> & {
  value: string
  onValueChange: (value: string) => void
}

const HEIGHT = '48px'

// The people search field: a softly rounded, borderless box with 🔍 on the left and a clear ✕
// while there's text (Phase 8 Q2). Extra props (role, ARIA, key handlers) go to the input.
export const SearchInput = ({ value, onValueChange, ...inputProps }: SearchInputProps) => {
  const inputRef = useRef<HTMLInputElement>(null)
  const clear = () => {
    onValueChange('')
    inputRef.current?.focus()
  }

  return (
    <InputGroup>
      <InputLeftElement h={HEIGHT} pointerEvents="none" color="text.secondary">
        <FiSearch size={18} />
      </InputLeftElement>
      <Input
        ref={inputRef}
        role="searchbox"
        aria-label="Search people"
        placeholder="Search people"
        autoComplete="off"
        value={value}
        onChange={(event) => onValueChange(event.target.value)}
        h={HEIGHT}
        fontSize="sm" // 14px, typed text and placeholder
        bg="bg.surface"
        border="none"
        borderRadius="input"
        _placeholder={{ color: 'text.secondary' }}
        _focus={{ boxShadow: '0 0 0 2px var(--chakra-colors-accent)' }}
        {...inputProps}
      />
      {value && (
        <InputRightElement h={HEIGHT}>
          <IconButton aria-label="Clear search" icon={<FiX />} size="sm" variant="plain" onClick={clear} />
        </InputRightElement>
      )}
    </InputGroup>
  )
}
