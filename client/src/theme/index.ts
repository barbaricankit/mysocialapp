import { extendTheme, ThemeConfig } from '@chakra-ui/react'
import { colors, fonts, radii, semanticTokens, shadows } from './foundations'
import { Button, Input } from './variants'

// Light by default and the OS preference is ignored; users switch with the toggle (D4).
const config: ThemeConfig = { initialColorMode: 'light', useSystemColorMode: false }

const theme = extendTheme({
  config,
  colors,
  semanticTokens,
  radii,
  shadows,
  fonts,
  components: { Button, Input },
  styles: {
    global: {
      body: { bg: 'bg.canvas', color: 'text.primary' },
    },
  },
})

export default theme
