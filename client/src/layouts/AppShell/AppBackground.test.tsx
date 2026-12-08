import { screen } from '@testing-library/react'
import App from 'app/App'
import { http } from 'lib/http'
import theme from 'theme'
import { defaultWidth, DESKTOP, MOBILE, renderApp } from 'test/renderApp'
import { renderWithProviders } from 'test/renderWithProviders'

// Phase 9: the background artwork (T49). The real app; only our server is faked (every request stays pending).

const DESKTOP_ART = 'bg_desktop.webp'
const MOBILE_ART = 'bg_mobile.webp'

// Every artwork file the page shows, whether as an <img> or as a CSS background.
const artworkOnPage = () => {
  const found = new Set<string>()
  document.body.querySelectorAll('*').forEach((element) => {
    const source = `${element.getAttribute('src') ?? ''} ${window.getComputedStyle(element).backgroundImage}`
    ;[DESKTOP_ART, MOBILE_ART].forEach((art) => source.includes(art) && found.add(art))
  })
  return [...found]
}

const page = () => screen.getByRole('main')
// The element that paints the mobile artwork as its CSS background.
const mobileArtHolder = () =>
  [...document.body.querySelectorAll<HTMLElement>('*')].find((element) =>
    window.getComputedStyle(element).backgroundImage.includes(MOBILE_ART),
  )

beforeEach(() => {
  jest.spyOn(http, 'get').mockReturnValue(new Promise(() => {}))
  jest.spyOn(http, 'post').mockReturnValue(new Promise(() => {}))
})

afterEach(() => {
  jest.restoreAllMocks()
  window.innerWidth = defaultWidth
  localStorage.clear()
})

describe('Desktop: artwork right of the sidebar, the page in a white panel (T49)', () => {
  test.each(['/notifications', '/ankit', '/discoverpeople', '/compose/tweet', '/search'])(
    '1 · at 1280px, %s shows the desktop artwork and draws the page as a panel',
    (route) => {
      renderApp(route, { width: DESKTOP })

      expect(artworkOnPage()).toEqual([DESKTOP_ART])
      expect(page()).toHaveStyle({ borderRadius: 'var(--chakra-radii-card)' })
    },
  )

  test('2 · at 1280px, the feed is plain white: no artwork, no panel', () => {
    renderApp('/', { width: DESKTOP })

    expect(artworkOnPage()).toEqual([])
    expect(page()).not.toHaveStyle({ borderRadius: 'var(--chakra-radii-card)' })
  })
})

describe('Mobile: artwork only in the top bar of non-feed pages (T49)', () => {
  test.each(['/notifications', '/discoverpeople', '/ankit/followers'])(
    '3 · at 375px, %s paints the mobile artwork behind its top bar title',
    (route) => {
      renderApp(route, { width: MOBILE })

      expect(artworkOnPage()).toEqual([MOBILE_ART])
      expect(mobileArtHolder()).toContainElement(screen.getByRole('heading', { level: 1 }))
    },
  )

  test('3b · at 375px, /search paints it behind the search box', () => {
    renderApp('/search', { width: MOBILE })

    expect(artworkOnPage()).toEqual([MOBILE_ART])
    expect(mobileArtHolder()).toContainElement(screen.getByRole('searchbox', { name: 'Search people' }))
    // Only the bar: the results below stay on white.
    expect(mobileArtHolder()).not.toContainElement(screen.getByText('Search for people by name or username'))
  })

  test.each(['/', '/ankit'])('4 · at 375px, %s has no artwork', (route) => {
    renderApp(route, { width: MOBILE })

    expect(artworkOnPage()).toEqual([])
  })
})

describe('The artwork is decoration only (T49)', () => {
  test('5 · hidden from assistive technology and never focusable', () => {
    renderApp('/notifications', { width: DESKTOP })

    const art = document.querySelector(`img[src="/${DESKTOP_ART}"]`) as HTMLImageElement
    expect(art).toHaveAttribute('alt', '')
    expect(art).toHaveAttribute('aria-hidden', 'true')
    expect(art).not.toHaveAttribute('tabindex')
    expect(screen.queryAllByRole('img').filter((img) => img === art)).toEqual([])
  })

  test('6 · /login has no app artwork (it keeps its own)', () => {
    window.innerWidth = DESKTOP
    renderWithProviders(<App />, { route: '/login' })

    expect(artworkOnPage()).toEqual([])
  })

  test.each([
    [DESKTOP, '/notifications'],
    [MOBILE, '/notifications'],
  ])('7 · in dark mode, at %ipx %s has no artwork', (width, route) => {
    localStorage.setItem('chakra-ui-color-mode', 'dark')
    renderApp(route, { width })

    expect(artworkOnPage()).toEqual([])
  })
})

describe('Desktop sidebar colours (T49)', () => {
  test('8 · bg.sidebar and border.sidebar: the mockup blue in light mode, the usual dark colours in dark mode', () => {
    const colors = theme.semanticTokens.colors as Record<string, { default: string; _dark: string }>

    expect(colors['bg.sidebar']).toEqual({ default: '#F2F6FF', _dark: colors['bg.canvas']._dark })
    expect(colors['border.sidebar']).toEqual({ default: '#E5EDFA', _dark: colors['border.subtle']._dark })
  })
})
