import { Text, NavLink, Password, SignInButton, UserName } from '.'
import AuthLayout from './AuthLayout'

const SignIn = () => (
  <AuthLayout compact title="Sign In" subtitle="Enter your username or email and password">
    <UserName placeholder="Username or email" validateSignIn />
    <Password validateSignIn />
    <SignInButton />
    <Text color="gray.500"  fontSize={'sm'}>
      New to CricoTweet?{' '}
      <Text as={NavLink} to="/signup" color="blue.500" fontWeight="semibold">
        Sign up
      </Text>
    </Text>
  </AuthLayout>
)

export default SignIn
