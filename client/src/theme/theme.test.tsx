import { useColorMode } from '@chakra-ui/react'
import { screen } from '@testing-library/react'
import { renderWithProviders } from 'test/renderWithProviders'
import theme from '.'

describe('Chakra theme', () => {
  test('every semantic colour token has a light and a dark value', () => {
    const tokens = Object.entries<{ default?: unknown; _dark?: unknown }>(theme.semanticTokens.colors)

    expect(tokens.length).toBeGreaterThan(0)
    for (const [name, value] of tokens) {
      // name is included so a failure points at the offending token
      expect({ name, light: value.default, dark: value._dark }).toEqual({
        name,
        light: expect.any(String),
        dark: expect.any(String),
      })
    }
  })

  test('the sidebar colours: the mockup blue in light mode, the usual dark colours in dark mode (Phase 9)', () => {
    const colors = theme.semanticTokens.colors as Record<string, { default: string; _dark: string }>

    expect(colors['bg.sidebar']).toEqual({ default: '#F2F6FF', _dark: colors['bg.canvas']._dark })
    expect(colors['border.sidebar']).toEqual({ default: '#E5EDFA', _dark: colors['border.subtle']._dark })
  })

  test('starts in light mode even when the OS prefers dark', () => {
    const original = window.matchMedia
    window.matchMedia = (query: string) => ({
      ...original(query),
      matches: query.includes('prefers-color-scheme: dark'),
    })
    const Mode = () => <p>{useColorMode().colorMode}</p>

    try {
      renderWithProviders(<Mode />)
      expect(screen.getByText('light')).toBeInTheDocument()
    } finally {
      window.matchMedia = original
    }
  })
})
