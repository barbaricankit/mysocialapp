import { reEnteredPassword, useSelector, useDispatch } from '.'
import InputField from 'components/InputField'
import { passwordsMismatch } from '../validation'

const ReEnterPassword = () => {
  const { password, reEnterPassword } = useSelector((state) => state.auth)
  const dispatch = useDispatch()
  return (
    <InputField
      type="password"
      value={reEnterPassword}
      placeholder="Confirm password"
      autoComplete="new-password"
      error={passwordsMismatch(password, reEnterPassword) ? 'The passwords do not match' : ''}
      onChange={(e) => dispatch(reEnteredPassword({ value: e.target.value }))}
    />
  )
}

export default ReEnterPassword
