// Named variants only: Chakra's defaults stay untouched so the old screens keep their look
// until each phase replaces them. Tabs need no variant: use variant="line" colorScheme="brand".

export const Button = {
  variants: {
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
