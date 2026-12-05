// Applied by Chakra's `_activeLink` to the nav link whose route is open (aria-current="page").
export const ACTIVE_NAV_LINK_STYLE = { color: 'accent', fontWeight: 'bold' }

// Pages that take the whole mobile screen: no app header and no bottom nav, because they have their
// own header (Back · title) and, here, a sticky input at the bottom. Phase 5 adds /compose/tweet.
export const FULL_SCREEN_PATHS = ['/:username/status/:id']
