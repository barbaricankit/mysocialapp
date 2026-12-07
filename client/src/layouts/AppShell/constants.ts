// Passed as router state by nav links, so a page knows it was opened from the nav: the profile
// then shows no Back (Phase 8 CR2).
export const FROM_NAV_STATE = { fromNav: true }
export const isFromNav = (state: unknown) => (state as typeof FROM_NAV_STATE | null)?.fromNav === true

// Applied by Chakra's `_activeLink` to the nav link whose route is open (aria-current="page").
export const ACTIVE_NAV_LINK_STYLE = { color: 'accent', fontWeight: 'bold' }

// Pages that take the whole mobile screen: no app header and no bottom nav, because they have their
// own header (Back · title · action).
export const FULL_SCREEN_PATHS = ['/:username/status/:id', '/compose/tweet']

// Pages with no mobile app header but with the bottom nav: their own title bar is the top bar
// (Phase 7 CR1, Phase 8 Q6-Q8). Profiles start with their cover, as in the mockup (Phase 8 CR5).
// `/:username` also matches `/search` and `/notifications`, which are header-less anyway.
export const NO_HEADER_PATHS = [
  '/notifications',
  '/:username',
  '/:username/bookmarks',
  '/search',
  '/discoverpeople',
  '/:username/followers',
  '/:username/following',
]
