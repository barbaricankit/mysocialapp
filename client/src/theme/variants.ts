// Named variants only: Chakra's defaults stay untouched so the old screens keep their look
// until each phase replaces them. Tabs need no variant: use variant="line" colorScheme="brand".

// Never a background: after a click the cursor still sits on the button, so any hover fill reads
// as a stuck "pressed" state. Hover is a colour change instead, only on devices that really hover
// (on touch screens :hover sticks after a tap).
const hoverTint = { '@media (hover: hover)': { '&:hover': { color: 'accent' } } }

export const Button = {
  variants: {
    // Icon and text-only buttons (⋯, back, bell, comment). No background on press: menu buttons keep
    // [data-active] while their menu is open, so a press style would stay stuck on.
    plain: { bg: 'transparent', color: 'text.secondary', _active: { bg: 'transparent' }, ...hoverTint },
    // Like, share, send: instant in-place actions get a small press-down scale as feedback.
    // `&:active` (not `_active`) so it never matches [data-active].
    press: {
      bg: 'transparent',
      color: 'text.secondary',
      _active: { bg: 'transparent' },
      transitionProperty: 'transform, color',
      ...hoverTint,
      '&:active': { transform: 'scale(0.88)' },
    },
    primary: {
      bg: 'accent',
      color: 'white',
      borderRadius: 'full',
      _hover: { bg: 'brand.600', _disabled: { bg: 'accent' } },
      _active: { bg: 'brand.700' },
    },
    secondary: {
      bg: 'transparent',
      color: 'accent',
      border: '1px solid',
      borderColor: 'accent',
      borderRadius: 'full',
      _hover: { bg: 'bg.subtle' },
    },
  },
}

export const Input = {
  variants: {
    soft: {
      field: {
        bg: 'bg.surface',
        border: '1px solid',
        borderColor: 'border.subtle',
        borderRadius: 'input',
        _placeholder: { color: 'text.secondary' },
        _focus: { borderColor: 'accent', boxShadow: '0 0 0 1px var(--chakra-colors-accent)' },
      },
    },
  },
}

// Dropdown menus (post ⋯, settings ⚙). The list has no padding of its own: each item carries
// equal padding on every side and items are split by a divider, so the whole visible row is the item.
// No background on hover, focus or press after a click or tap. Keyboard focus gets an inset ring
// instead of a fill, so keyboard users can still see where they are.
export const Menu = {
  baseStyle: {
    list: { py: 0, minW: '12rem', overflow: 'hidden', borderColor: 'border.subtle' },
    item: {
      p: 3,
      _focus: { bg: 'transparent' },
      _active: { bg: 'transparent' },
      _expanded: { bg: 'transparent' },
      _focusVisible: { boxShadow: 'inset 0 0 0 2px var(--chakra-colors-accent)' },
      '&:not(:last-of-type)': { borderBottom: '1px solid', borderColor: 'border.subtle' },
    },
  },
}
