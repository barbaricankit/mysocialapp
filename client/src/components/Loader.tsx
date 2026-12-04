import { Box, Flex, Portal } from '@chakra-ui/react'
import { keyframes } from '@emotion/react'

// Above every Chakra layer (highest token is tooltip = 1800).
const LOADER_Z_INDEX = 9999
const BOUNCE_MS = 900

// Ball drops, squashes slightly on the pitch, and rises again.
const bounce = keyframes`
  0%, 100% { transform: translateY(-28px); animation-timing-function: cubic-bezier(0.5, 0, 1, 0.5); }
  45%      { transform: translateY(0) scale(1, 1); }
  50%      { transform: translateY(2px) scale(1.12, 0.88); animation-timing-function: cubic-bezier(0, 0.5, 0.5, 1); }
  55%      { transform: translateY(0) scale(1, 1); }
`

const spin = keyframes`
  to { transform: rotate(360deg); }
`

// Shadow tightens and darkens as the ball nears the pitch.
const shadow = keyframes`
  0%, 100% { transform: scaleX(0.55); opacity: 0.15; }
  50%      { transform: scaleX(1);    opacity: 0.35; }
`

const CricketBall = () => (
  <svg width="40" height="40" viewBox="0 0 40 40" aria-hidden>
    <defs>
      <radialGradient id="ball-shine" cx="35%" cy="30%" r="70%">
        <stop offset="0%" stopColor="#E5484D" />
        <stop offset="100%" stopColor="#9B1C1C" />
      </radialGradient>
    </defs>
    <circle cx="20" cy="20" r="19" fill="url(#ball-shine)" />
    {/* Seam: two parallel arcs with stitches */}
    <path d="M13 2.5 C 21 12, 21 28, 13 37.5" fill="none" stroke="#F8E7C8" strokeWidth="1.2" />
    <path d="M17 1.5 C 25 12, 25 28, 17 38.5" fill="none" stroke="#F8E7C8" strokeWidth="1.2" />
    <path
      d="M13 2.5 C 21 12, 21 28, 13 37.5"
      fill="none"
      stroke="#F8E7C8"
      strokeWidth="2.4"
      strokeDasharray="0.8 2.6"
      transform="translate(2 0)"
    />
  </svg>
)

type LoaderProps = {
  // Matches the Redux slice status convention; renders only while 'loading'.
  status?: string
}

// Portaled to <body> so no ancestor's stacking context (transform, z-index, sticky) can trap it.
const Loader = ({ status }: LoaderProps) => {
  if (status !== 'loading') return null

  return (
    <Portal>
      <Flex
        position="fixed"
        inset={0}
        zIndex={LOADER_Z_INDEX}
        align="center"
        justify="center"
        pointerEvents="none"
        role="status"
        aria-label="Loading"
        sx={{ '@media (prefers-reduced-motion: reduce)': { '& *': { animationDuration: '2.5s !important' } } }}
      >
        <Flex direction="column" align="center">
          <Box animation={`${bounce} ${BOUNCE_MS}ms infinite`} transformOrigin="bottom center">
            <Box lineHeight={0} animation={`${spin} ${BOUNCE_MS}ms linear infinite`}>
              <CricketBall />
            </Box>
          </Box>
          <Box
            mt="4px"
            w="32px"
            h="6px"
            borderRadius="full"
            bg="gray.900"
            filter="blur(2px)"
            animation={`${shadow} ${BOUNCE_MS}ms ease-in-out infinite`}
          />
        </Flex>
      </Flex>
    </Portal>
  )
}

export default Loader
