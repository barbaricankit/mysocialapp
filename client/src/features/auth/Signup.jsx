import {
  Text,
  NavLink,
  Email,
  FirstName,
  LastName,
  Password,
  ReEnterPassword,
  SignUpButton,
  UserName,
} from '.'
import { SimpleGrid } from '@chakra-ui/react'
import AuthLayout from './AuthLayout'

const SignUp = () => (
  <AuthLayout compact title="Create Account" subtitle="Username or email required — add one or both">
    <SimpleGrid columns={2} spacing={4}>
      <FirstName />
      <LastName />
    </SimpleGrid>
    <Email />
    <UserName />
    <Password autoComplete="new-password" />
    <ReEnterPassword />
    <SignUpButton />
    <Text color="gray.500" fontSize="14px">
      Already have an account?{' '}
      <Text as={NavLink} to="/signin" color="blue.500" fontWeight="semibold">
        Sign in
      </Text>
    </Text>
  </AuthLayout>
)

export default SignUp
