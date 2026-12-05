import { extendTheme, ThemeConfig } from '@chakra-ui/react'
import { colors, fonts, radii, semanticTokens, shadows } from './foundations'
import { Button, Input, Menu } from './variants'

// Light by default and the OS preference is ignored; users switch with the toggle (D4).
const config: ThemeConfig = { initialColorMode: 'light', useSystemColorMode: false }

const theme = extendTheme({
  config,
  colors,
  semanticTokens,
  radii,
  shadows,
  fonts,
  components: { Button, Input, Menu },
  styles: {
    global: {
      body: { bg: 'bg.canvas', color: 'text.primary' },
      // The browser's own blue flash on tap (mobile, and Chrome's device mode).
      '*': { WebkitTapHighlightColor: 'transparent' },
      // No focus ring after a mouse click or tap; keyboard focus (:focus-visible) keeps it (a11y).
      '*:focus:not(:focus-visible)': { boxShadow: 'none !important', outline: 'none' },
    },
  },
})

export default theme
