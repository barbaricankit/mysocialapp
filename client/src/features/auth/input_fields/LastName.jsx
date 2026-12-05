import { enteredLastname, useSelector, useDispatch } from '.'
import InputField from 'components/InputField'

const LastName = () => {
  const { lastname } = useSelector((state) => state.auth)
  const dispatch = useDispatch()
  return (
    <InputField
      type="text"
      value={lastname}
      placeholder="Last name"
      autoComplete="family-name"
      onChange={(e) => dispatch(enteredLastname({ value: e.target.value }))}
    />
  )
}

export default LastName
