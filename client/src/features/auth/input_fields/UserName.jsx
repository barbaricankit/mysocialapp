import { enteredUsername, useSelector, useDispatch } from '.'
import InputField from 'components/InputField'
import { signInIdentifierError, usernameError } from '../validation'

const UserName = ({ placeholder = 'Username', validateSignIn = false }) => {
  const { username } = useSelector((state) => state.auth)
  const dispatch = useDispatch()
  const error = validateSignIn ? signInIdentifierError(username) : usernameError(username)

  return (
    <InputField
      type="text"
      value={username}
      placeholder={placeholder}
      autoComplete="username"
      error={error}
      onChange={(e) => dispatch(enteredUsername({ value: e.target.value }))}
    />
  )
}

export default UserName
