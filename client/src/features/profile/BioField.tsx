import { Flex, FormControl, FormLabel, Text, Textarea } from '@chakra-ui/react'
import { countChars } from 'lib/countChars'
import { MAX_BIO_LENGTH } from 'features/profile/hooks/useEditProfile'

type BioFieldProps = { value: string; onChange: (value: string) => void; isTooLong: boolean }

const COUNTER_ID = 'edit-profile-bio-length'

// The bio with its n/160 counter, which turns red over the limit.
export const BioField = ({ value, onChange, isTooLong }: BioFieldProps) => (
  <FormControl isInvalid={isTooLong}>
    <FormLabel fontWeight="semibold">Bio</FormLabel>
    <Textarea
      value={value}
      onChange={(event) => onChange(event.target.value)}
      aria-describedby={COUNTER_ID}
      rows={3}
      resize="vertical"
      bg="bg.surface"
      border="1px solid"
      borderColor="border.subtle"
      borderRadius="input"
      _focus={{ borderColor: 'accent' }}
      _invalid={{ borderColor: 'like' }}
    />
    <Flex justify="flex-end" pt={1}>
      <Text id={COUNTER_ID} fontSize="sm" color={isTooLong ? 'like' : 'text.secondary'}>
        {countChars(value)}/{MAX_BIO_LENGTH}
      </Text>
    </Flex>
  </FormControl>
)
