import { ChakraProvider } from '@chakra-ui/react'
import { render, RenderOptions } from '@testing-library/react'
import { ReactElement, ReactNode } from 'react'
import { Provider } from 'react-redux'
import { MemoryRouter } from 'react-router-dom'
import { makeStore, RootState } from '../app/store'
import theme from '../theme'

type Options = Omit<RenderOptions, 'wrapper'> & {
  preloadedState?: Partial<RootState>
  route?: string
}

// Renders `ui` with the same providers as the app: Chakra theme, a fresh Redux store, and a router at `route`.
export const renderWithProviders = (ui: ReactElement, { preloadedState, route = '/', ...options }: Options = {}) => {
  const store = makeStore(preloadedState)
  const Wrapper = ({ children }: { children?: ReactNode }) => (
    <ChakraProvider theme={theme}>
      <Provider store={store}>
        <MemoryRouter initialEntries={[route]}>{children}</MemoryRouter>
      </Provider>
    </ChakraProvider>
  )
  return { store, ...render(ui, { wrapper: Wrapper, ...options }) }
}
