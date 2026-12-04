import { enteredEmail, useSelector, useDispatch } from '.'
import InputField from 'components/InputField'
import { isValidEmail } from '../validation'

const Email = () => {
  const { email } = useSelector((state) => state.auth)
  const dispatch = useDispatch()
  return (
    <InputField
      type="email"
      value={email}
      placeholder="Email"
      autoComplete="email"
      error={email && !isValidEmail(email) ? 'Enter a valid email address' : ''}
      onChange={(e) => dispatch(enteredEmail({ value: e.target.value }))}
    />
  )
}

export default Email
