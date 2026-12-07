import { List } from '@chakra-ui/react'
import { UserRow } from 'components/UserRow/UserRow'
import type { Person } from 'types/user'

type PeopleListProps = { label: string; people: Person[]; showFollow?: boolean }

// A labelled list of people, one `UserRow` each.
export const PeopleList = ({ label, people, showFollow }: PeopleListProps) => (
  <List aria-label={label}>
    {people.map((person) => (
      <UserRow key={person._id} person={person} showFollow={showFollow} />
    ))}
  </List>
)
