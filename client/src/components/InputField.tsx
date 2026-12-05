import { useState } from 'react'
import { Box, Input, InputGroup, InputProps, InputRightElement, Text } from '@chakra-ui/react'
import { BsEyeFill, BsEyeSlashFill } from 'react-icons/bs'
import { useTheme } from '../features/old/theme-context'

type InputFieldProps = InputProps & {
  error?: string
}

// Reusable text input: 40px tall on mobile / 48px otherwise, 14px text, optional 12px error 4px below.
// type="password" gets a show/hide toggle.
const InputField = ({ type = 'text', error, ...inputProps }: InputFieldProps) => {
  const [visible, setVisible] = useState(false)
  const { mobileView } = useTheme()
  const HEIGHT = mobileView ? '40px' : '48px'
  const isPassword = type === 'password'

  return (
    <Box w="100%" textAlign="left">
      <InputGroup>
        <Input
          type={isPassword && visible ? 'text' : type}
          h={HEIGHT}
          fontSize="14px"
          _placeholder={{ fontSize: '14px', color: 'gray.400' }}
          bg="white"
          color="gray.900"
          pr={isPassword ? HEIGHT : undefined}
          isInvalid={!!error}
          aria-invalid={!!error}
          {...inputProps}
        />
        {isPassword && (
          <InputRightElement h={HEIGHT} w={HEIGHT}>
            <Box
              as="button"
              type="button"
              aria-label={visible ? 'Hide password' : 'Show password'}
              color="blue.400"
              onClick={() => setVisible((v) => !v)}
            >
              {visible ? <BsEyeSlashFill /> : <BsEyeFill />}
            </Box>
          </InputRightElement>
        )}
      </InputGroup>
      {error && (
        <Text mt="4px" fontSize="12px" color="red.500" role="alert">
          {error}
        </Text>
      )}
    </Box>
  )
}

export default InputField
