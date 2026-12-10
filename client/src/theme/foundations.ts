// Design tokens. Components use the semantic names (bg.canvas, text.secondary, accent...),
// never raw hex values, so light and dark mode come for free.

export const colors = {
  brand: {
    50: '#E8F3FE',
    100: '#C6E1FC',
    200: '#9FCDFA',
    300: '#73B6F7',
    400: '#47A1F4',
    500: '#1D8CF0', // brand blue
    600: '#1772C4',
    700: '#125A9B',
    800: '#0D4373',
    900: '#082C4B',
  },
}

// Every token needs both values; theme.test.tsx enforces it.
export const semanticTokens = {
  colors: {
    'bg.canvas': { default: '#FFFFFF', _dark: '#0B0F14' }, // page background
    'bg.surface': { default: '#F5F8FC', _dark: '#151A21' }, // cards, inputs
    'bg.subtle': { default: '#EAF3FE', _dark: '#1A2737' }, // chips, hover, selected rows
    'border.subtle': { default: '#E6ECF2', _dark: '#2A313A' },
    // Desktop sidebar, solid over the artwork (Phase 9 Q1). Dark mode has no artwork, so the usual colours.
    'bg.sidebar': { default: '#F2F6FF', _dark: '#0B0F14' },
    'border.sidebar': { default: '#E5EDFA', _dark: '#2A313A' },
    'text.primary': { default: '#0F1419', _dark: '#E7E9EA' },
    'text.secondary': { default: '#5B6B7B', _dark: '#8B98A5' }, // handles, timestamps, counts
    accent: { default: 'brand.500', _dark: 'brand.400' }, // links, active tab, primary buttons
    like: { default: '#E5385E', _dark: '#F4677F' },
  },
}

// Minimum width/height for anything tappable (accessibility rule in docs/REDESIGN_PLAN.md).
export const MIN_TAP_TARGET = '44px'

export const radii = {
  card: '1rem',
  input: '0.75rem',
}

export const shadows = {
  card: '0 1px 2px rgba(16, 24, 40, 0.06)',
}

const fontStack = `'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif`
export const fonts = { heading: fontStack, body: fontStack }
