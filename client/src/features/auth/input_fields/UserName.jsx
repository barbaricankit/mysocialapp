import { enteredUsername, useSelector, useDispatch } from '.'
import InputField from 'components/InputField'

const UserName = () => {
  const { username } = useSelector((state) => state.auth)
  const dispatch = useDispatch()
  return (
    <InputField
      type="text"
      value={username}
      placeholder="Username"
      autoComplete="username"
      onChange={(e) => dispatch(enteredUsername({ value: e.target.value }))}
    />
  )
}

export default UserName
