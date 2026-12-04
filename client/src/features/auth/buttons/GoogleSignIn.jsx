import { Box, Button } from '@chakra-ui/react'
import { FcGoogle } from 'react-icons/fc'

const GoogleSignIn = ({ onClick, isLoading }) => (
  <Button
    w="100%"
    size="lg"
    colorScheme="blue"
    isLoading={isLoading}
    onClick={onClick}
    leftIcon={
      <Box bg="white" borderRadius="full" p={1}>
        <FcGoogle />
      </Box>
    }
  >
    Sign in with Google
  </Button>
)

export default GoogleSignIn
