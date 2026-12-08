import theme from 'theme'

// Phase 9 (T50): text drawn straight on the artwork (the mobile top bars' titles and Back icons) must
// reach WCAG AA (4.5:1) on the darkest pixel of each artwork file, measured from public/bg_*.webp.
const DARKEST_PIXEL = { desktop: '#AFD3F4', mobile: '#C5DEF8' }
const AA = 4.5

const channel = (hex: string, at: number) => {
  const value = parseInt(hex.slice(at, at + 2), 16) / 255
  return value <= 0.03928 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4
}
const luminance = (hex: string) => 0.2126 * channel(hex, 1) + 0.7152 * channel(hex, 3) + 0.0722 * channel(hex, 5)
const contrast = (a: string, b: string) => {
  const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return (light + 0.05) / (dark + 0.05)
}

test('the formula matches the WCAG reference values', () => {
  expect(contrast('#000000', '#FFFFFF')).toBeCloseTo(21)
  expect(contrast('#777777', '#FFFFFF')).toBeCloseTo(4.48, 2)
})

test.each(Object.entries(DARKEST_PIXEL))('1 · text.primary passes AA on the darkest %s artwork pixel', (_, pixel) => {
  const textPrimary = (theme.semanticTokens.colors as Record<string, { default: string }>)['text.primary'].default

  expect(contrast(textPrimary, pixel)).toBeGreaterThanOrEqual(AA)
})
