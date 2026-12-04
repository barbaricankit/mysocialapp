import { Button, Flex, Text, NavLink, GoogleSignIn } from '.'
import { Divider, SimpleGrid, useToast } from '@chakra-ui/react'
import { FaLock, FaUserPlus } from 'react-icons/fa'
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
      <SimpleGrid columns={2} spacing={4}>
        <Button as={NavLink} to="/signin" variant="outline" size="lg" leftIcon={<FaLock />}>
          Sign In
        </Button>
        <Button as={NavLink} to="/signup" variant="outline" size="lg" leftIcon={<FaUserPlus />}>
          Sign Up
        </Button>
      </SimpleGrid>
    </AuthLayout>
  )
}

export default Login
