import { useColorMode } from '@chakra-ui/react'
import { screen } from '@testing-library/react'
import { renderWithProviders } from '../test/renderWithProviders'
import theme from '.'

describe('theme (T4)', () => {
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
