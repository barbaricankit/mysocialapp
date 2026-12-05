import 'App.css'
import { ThemeProvider } from 'features/old/theme-context'
import { AppRoutes } from './routes'

// TODO(Phase 16): remove ThemeProvider. Only old screens use it (through useTheme()),
// and the last of them (AuthLayout) is rebuilt in Phase 16.
const App = () => (
  <ThemeProvider>
    <AppRoutes />
  </ThemeProvider>
)

export default App
