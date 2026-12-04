import { enteredFirstname, useSelector, useDispatch } from '.'
import InputField from 'components/InputField'

const FirstName = () => {
  const { firstname } = useSelector((state) => state.auth)
  const dispatch = useDispatch()
  return (
    <InputField
      type="text"
      value={firstname}
      placeholder="First name"
      autoComplete="given-name"
      onChange={(e) => dispatch(enteredFirstname({ value: e.target.value }))}
    />
  )
}

export default FirstName
