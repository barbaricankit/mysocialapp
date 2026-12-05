import '@testing-library/jest-dom'
import { toast } from '@chakra-ui/react'
import { waitFor } from '@testing-library/react'

// jsdom has no matchMedia, but Chakra (media queries, colour mode) needs it.
// Width queries are evaluated against window.innerWidth (jsdom default: 1024px); anything else is false.
const evaluate = (query: string): boolean => {
  const min = /min-width:\s*(\d+)px/.exec(query)
  const max = /max-width:\s*(\d+)px/.exec(query)
  if (!min && !max) return false
  const width = window.innerWidth
  return (!min || width >= Number(min[1])) && (!max || width <= Number(max[1]))
}

window.matchMedia = (query: string): MediaQueryList => ({
  matches: evaluate(query),
  media: query,
  onchange: null,
  addListener: () => {},
  removeListener: () => {},
  addEventListener: () => {},
  removeEventListener: () => {},
  dispatchEvent: () => false,
})

// jsdom throws "Not implemented" when Testing Library asks for pseudo-element styles (::before)
// while computing accessible names; ignore the pseudo-element argument.
const { getComputedStyle } = window
window.getComputedStyle = (element: Element) => getComputedStyle(element)

// Chakra renders toasts into one shared manager on <body>, outside each test's container, so a
// toast would otherwise outlive its test and match the next test's queries (seen as a flaky
// "Couldn't save your profile" test). Close them and wait until they are gone.
afterEach(async () => {
  localStorage.clear()
  toast.closeAll()
  await waitFor(() => expect(document.querySelector('[id^="chakra-toast-manager"] li')).toBeNull())
})
