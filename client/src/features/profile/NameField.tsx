import { FormControl, FormErrorMessage, FormLabel, Input } from '@chakra-ui/react'

type NameFieldProps = { label: string; value: string; onChange: (value: string) => void; error: string }

// One name input (First name / Last name) with its error under it.
export const NameField = ({ label, value, onChange, error }: NameFieldProps) => (
  <FormControl isInvalid={error !== ''}>
    <FormLabel fontWeight="semibold">{label}</FormLabel>
    <Input variant="soft" value={value} onChange={(event) => onChange(event.target.value)} autoComplete="off" />
    <FormErrorMessage>{error}</FormErrorMessage>
  </FormControl>
)
