import { Box, List, ListItem, Text } from '@chakra-ui/react'
import { KeyboardEvent, useEffect, useRef, useState } from 'react'
import { FiSearch } from 'react-icons/fi'
import { useNavigate } from 'react-router-dom'
import { SearchInput } from 'components/SearchInput/SearchInput'
import { UserAvatar } from 'components/UserAvatar/UserAvatar'
import { useUserSearch } from 'features/users/hooks/useUserSearch'
import { PersonLabel } from './PersonLabel'
import { SearchOption } from './SearchOption'

const LISTBOX_ID = 'people-search-listbox'
const optionId = (index: number) => `people-search-option-${index}`
const MAX_PEOPLE = 5

// Desktop people search with a typeahead dropdown, built on the ARIA combobox pattern (Phase 8 Q5).
// Up to 5 people, then "Search for '<text>'", which opens the full /search page.
export const SearchBox = () => {
  const navigate = useNavigate()
  const [text, setText] = useState('')
  const [isOpen, setIsOpen] = useState(false)
  const [active, setActive] = useState(-1) // highlighted option, -1 = none
  const { results, query } = useUserSearch(text)
  const containerRef = useRef<HTMLDivElement>(null)

  const people = (results ?? []).slice(0, MAX_PEOPLE)
  const optionCount = people.length + 1 // + "Search for"
  const showList = isOpen && query !== '' && results !== null

  useEffect(() => setActive(-1), [results])

  // A click anywhere outside the box closes the list.
  useEffect(() => {
    const closeIfOutside = (event: MouseEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) setIsOpen(false)
    }
    document.addEventListener('mousedown', closeIfOutside)
    return () => document.removeEventListener('mousedown', closeIfOutside)
  }, [])

  const searchAll = () => navigate(`/search?q=${encodeURIComponent(query)}`)
  const choose = (index: number) => (index < people.length ? navigate(`/${people[index].username}`) : searchAll())

  const changeText = (value: string) => {
    setText(value)
    setIsOpen(true)
    setActive(-1)
  }

  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'ArrowDown' && showList) {
      event.preventDefault()
      setActive((index) => (index + 1) % optionCount)
    } else if (event.key === 'ArrowUp' && showList) {
      event.preventDefault()
      setActive((index) => (index <= 0 ? optionCount - 1 : index - 1))
    } else if (event.key === 'Enter' && query) {
      // Nothing highlighted: same as "Search for".
      choose(showList && active >= 0 ? active : people.length)
    } else if (event.key === 'Escape') {
      setIsOpen(false)
      setActive(-1)
    }
  }

  return (
    <Box ref={containerRef} position="relative">
      <SearchInput
        value={text}
        onValueChange={changeText}
        role="combobox"
        aria-autocomplete="list"
        aria-expanded={showList}
        aria-controls={LISTBOX_ID}
        aria-activedescendant={showList && active >= 0 ? optionId(active) : undefined}
        onKeyDown={onKeyDown}
      />
      {showList && (
        <List
          id={LISTBOX_ID}
          role="listbox"
          aria-label="People"
          position="absolute"
          top="calc(100% + 4px)"
          left={0}
          right={0}
          zIndex="dropdown"
          overflow="hidden"
          bg="bg.canvas"
          border="1px solid"
          borderColor="border.subtle"
          borderRadius="card"
          boxShadow="lg"
        >
          {people.length === 0 && (
            <ListItem role="presentation" px={4} py={2} color="text.secondary">
              No people found
            </ListItem>
          )}
          {people.map((person, index) => (
            <SearchOption
              key={person._id}
              id={optionId(index)}
              isActive={index === active}
              onChoose={() => choose(index)}
              onHover={() => setActive(index)}
            >
              <UserAvatar name={person.fullname} size="sm" />
              <PersonLabel name={person.fullname} username={person.username} />
            </SearchOption>
          ))}
          <SearchOption
            id={optionId(people.length)}
            isActive={active === people.length}
            onChoose={searchAll}
            onHover={() => setActive(people.length)}
          >
            <Box as={FiSearch} color="accent" aria-hidden />
            <Text>Search for &apos;{query}&apos;</Text>
          </SearchOption>
        </List>
      )}
    </Box>
  )
}
