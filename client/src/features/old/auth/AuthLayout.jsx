import { Box, Flex, Heading, Text, VStack } from '@chakra-ui/react'
import { RiChatSmileFill } from 'react-icons/ri'
import { useEffect } from 'react'
import { useSelector } from 'react-redux'
import { useNavigate, useLocation } from 'react-router-dom'
import { Loader, Error, useTheme } from '../index'

// Mobile layout knobs, in vw so they scale with the width-fit background.
// Batsman spans ~101vw-139vw of the image; shifting up 45vw puts it at 56vw-94vw.
const MOBILE_BG_SHIFT = '45vw'
const MOBILE_BRAND_H = '56vw'
const MOBILE_PLAYER_H = '38vw'
// shared top offset so the CricoTweet logo sits at the same spot on /login, /signin, /signup
const MOBILE_LOGO_TOP = '12vw'
// sampled from the bottom row of login_bg_mobile.png
const MOBILE_BOTTOM_FILL = 'linear-gradient(to right, #5392f8, #6fadfc, #92c2fc, #b7d7fc, #dae9fc)'

// Shared shell for /login, /signin, /signup: background, brand panel, and a card holding `children`.
// `compact` (form pages): tighter card, and on mobile only the logo row above the card, so the form fits one screen.
const AuthLayout = ({ title, subtitle, compact = false, children }) => {
  const { token, status, error } = useSelector((state) => state.auth)
  const navigate = useNavigate()
  const { state } = useLocation()
  const { mobileView } = useTheme()

  useEffect(() => {
    if (token) navigate(state?.from ? `/${state.from}` : '/')
  }, [token, state, navigate])

  if (token) return null

  const logo = (
    <Flex align="center">
      <Box bg="blue.400" borderRadius="xl" p={mobileView ? 2 : 3}>
        <RiChatSmileFill color="white" size={mobileView ? 28 : 40} />
      </Box>
      <Heading ml={3} size={mobileView ? 'lg' : '2xl'} color="gray.900">
        CricoTweet
      </Heading>
    </Flex>
  )

  const brand = (
    <VStack spacing={mobileView ? 2 : 4} align={mobileView ? 'center' : 'flex-start'}>
      {logo}
      <Heading size={mobileView ? 'lg' : '3xl'} color="gray.900">
        Connect.{' '}
        <Text as="span" color="blue.500">
          Share.
        </Text>{' '}
        Grow.
      </Heading>
      <Text color="gray.600" fontSize={mobileView ? 'md' : 'xl'}>
        Your social media app for cricket lovers.
      </Text>
    </VStack>
  )

  const card = (
    <VStack
      bg="whiteAlpha.900"
      color="gray.900"
      borderRadius="2xl"
      boxShadow="xl"
      p={mobileView ? (compact ? 5 : 6) : compact ? 8 : 10}
      w="100%"
      maxW="md"
      spacing={compact ? 4 : 6}
      align="stretch"
      textAlign={mobileView ? 'center' : 'left'}
    >
      <Box>
        <Heading size="lg">{title}</Heading>
        <Text color="gray.500" mt={1} fontSize={'sm'}>
          {subtitle}
        </Text>
        <Error status={status} error={error} />
      </Box>
      {children}
    </VStack>
  )

  return (
    <Box
      minH="100vh"
      bgColor="#EEF4FD" // covers the transparent top of login_bg_web.png
      // mobile: width-fit image shifted up past the empty sky so the batsman sits between brand and card;
      // below it, a gradient matching the image's bottom edge fills the rest of tall screens
      bgImage={
        mobileView
          ? `url(/login_bg_mobile.png), ${MOBILE_BOTTOM_FILL}`
          : 'url(/login_bg_web.png)'
      }
      bgSize={mobileView ? '100% auto, 100% 100%' : 'cover'}
      bgPos={mobileView ? `center -${MOBILE_BG_SHIFT}, center` : 'bottom center'}
      bgRepeat="no-repeat"
    >
      <Loader status={status} fullScreen />
      {mobileView && compact ? (
        // logo on top, card pinned to the bottom; the batsman shows in whatever space is left between
        <Flex minH="100vh" direction="column" align="center" textAlign="center" px={6} pt={MOBILE_LOGO_TOP} pb={6}>
          {logo}
          <Box flex={1} minH={4} />
          {card}
        </Flex>
      ) : mobileView ? (
        <Flex minH="100vh" direction="column" align="center" textAlign="center" px={6} pb={6}>
          <Flex h={MOBILE_BRAND_H} align="flex-start" pt={MOBILE_LOGO_TOP}>
            {brand}
          </Flex>
          <Box h={MOBILE_PLAYER_H} flexShrink={0} />
          {card}
        </Flex>
      ) : (
        <Flex minH="100vh" align="center" justify="space-around" px={16} py={8}>
          <Box alignSelf="flex-start" pt="15vh">
            {brand}
          </Box>
          {card}
        </Flex>
      )}
    </Box>
  )
}

export default AuthLayout
