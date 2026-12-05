import { useMediaQuery } from '@chakra-ui/react'

// Chakra's `md` breakpoint (48em = 768px). Below it the app uses the mobile layout.
const DESKTOP_MEDIA_QUERY = '(min-width: 768px)'

export const useBreakpoint = () => {
  const [isDesktop] = useMediaQuery(DESKTOP_MEDIA_QUERY)
  return { isDesktop, isMobile: !isDesktop }
}
