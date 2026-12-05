import { Button, Flex, Text, NavLink, GoogleSignIn } from '.'
import { Divider, useToast } from '@chakra-ui/react'
import { FaUser } from 'react-icons/fa'
import AuthLayout from './AuthLayout'

const Login = () => {
  const toast = useToast()

  const comingSoon = () =>
    toast({ title: 'Google sign-in coming soon', status: 'info', duration: 3000, isClosable: true })

  return (
    <AuthLayout title="Welcome Back" subtitle="Sign in to continue to CricoTweet">
      <GoogleSignIn onClick={comingSoon} />
      <Flex align="center">
        <Divider />
        <Text px={3} color="gray.400">
          or
        </Text>
        <Divider />
      </Flex>
      <Button as={NavLink} to="/signin" variant="outline" size="lg" w="100%" leftIcon={<FaUser />}>
        Continue with username/email
      </Button>
      <Text color="gray.500" textAlign="center" fontSize={'sm'}>
        New to CricoTweet?{' '}
        <Text as={NavLink} to="/signup" color="blue.500" fontWeight="semibold">
          Create an account
        </Text>
      </Text>
    </AuthLayout>
  )
}

export default Login
