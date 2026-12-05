import { IconButton, Menu, MenuButton, MenuItem, MenuList, useColorMode } from '@chakra-ui/react'
import { FiLogOut, FiMoon, FiSettings, FiSun } from 'react-icons/fi'
import { useNavigate } from 'react-router-dom'
import { useAppDispatch } from 'app/hooks'
import { userClickedLogOut } from 'features/old/auth/authSlice'
import { MIN_TAP_TARGET } from 'theme/foundations'

// ⚙ menu with the colour-mode toggle and Log out. Shown only on your own profile (Phase 6 Q8).
export const SettingsMenu = () => {
  const { colorMode, toggleColorMode } = useColorMode()
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const isLightMode = colorMode === 'light'

  const logOut = () => {
    dispatch(userClickedLogOut())
    navigate('/login')
  }

  return (
    <Menu placement="bottom-end">
      <MenuButton
        as={IconButton}
        aria-label="Settings"
        icon={<FiSettings />}
        variant="plain"
        color="text.primary"
        minW={MIN_TAP_TARGET}
        h={MIN_TAP_TARGET}
      />
      <MenuList>
        <MenuItem icon={isLightMode ? <FiMoon /> : <FiSun />} onClick={toggleColorMode}>
          {isLightMode ? 'Dark mode' : 'Light mode'}
        </MenuItem>
        <MenuItem icon={<FiLogOut />} onClick={logOut}>
          Log out
        </MenuItem>
      </MenuList>
    </Menu>
  )
}
