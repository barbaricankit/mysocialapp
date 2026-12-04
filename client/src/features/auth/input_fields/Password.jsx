import { enteredPassword, useSelector, useDispatch } from '.'
import InputField from 'components/InputField'

const Password = () => {
  const { password } = useSelector((state) => state.auth)
  const dispatch = useDispatch()
  return (
    <InputField
      type="password"
      value={password}
      placeholder="Password"
      autoComplete="current-password"
      onChange={(e) => dispatch(enteredPassword({ value: e.target.value }))}
    />
  )
}

export default Password
