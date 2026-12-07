import { useMediaQuery } from '@chakra-ui/react'

// Chakra's `md` breakpoint (48em = 768px). Below it the app uses the mobile layout.
const DESKTOP_MEDIA_QUERY = '(min-width: 768px)'
// Wide enough for the desktop right rail beside the sidebar and the page (Phase 8 Q3).
const WIDE_MEDIA_QUERY = '(min-width: 1200px)'

export const useBreakpoint = () => {
  const [isDesktop, isWide] = useMediaQuery([DESKTOP_MEDIA_QUERY, WIDE_MEDIA_QUERY])
  return { isDesktop, isMobile: !isDesktop, isWide }
}
