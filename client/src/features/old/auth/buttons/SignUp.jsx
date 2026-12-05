import { fetchSignUpCall, useSelector, useDispatch, Button } from '.';
import { isValidEmail, passwordsMismatch, usernameError } from '../validation';

const SignUpButton = () => {
	const { firstname, lastname, username, password, email, reEnterPassword } = useSelector((state) => state.auth);
	const dispatch = useDispatch();

	// at least one of username/email is required; field-level errors (email format, password mismatch) are shown by the inputs themselves
	const canSubmit =
		firstname && lastname && password && reEnterPassword &&
		(username.trim() || email) && !usernameError(username) && (!email || isValidEmail(email)) &&
		!passwordsMismatch(password, reEnterPassword);

	return (
		<Button
			disabled={!canSubmit}
			onClick={() => dispatch(fetchSignUpCall({ firstname, lastname, username, password, email }))}
			colorScheme='blue'
			size='lg'
			w='100%'>
			Sign Up
		</Button>
	);
};

export default SignUpButton;
