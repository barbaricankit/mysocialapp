import { enteredPassword, useSelector, useDispatch } from '.'
import InputField from 'components/InputField'
import { signInPasswordError } from '../validation'

const Password = ({ validateSignIn = false, autoComplete = 'current-password' }) => {
  const { password } = useSelector((state) => state.auth)
  const dispatch = useDispatch()
  const error = validateSignIn ? signInPasswordError(password) : ''

  return (
    <InputField
      type="password"
      value={password}
      placeholder="Password"
      autoComplete={autoComplete}
      error={error}
      onChange={(e) => dispatch(enteredPassword({ value: e.target.value }))}
    />
  )
}

export default Password
