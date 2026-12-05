import { fetchSignInCall, useSelector, useDispatch, Button } from '.';
import { canSubmitSignIn } from '../validation';

const SignInButton = () => {
	const { username, password } = useSelector((state) => state.auth);
	const dispatch = useDispatch();

	return (
		<Button
			colorScheme='blue'
			size='lg'
			w='100%'
			disabled={!canSubmitSignIn(username, password)}
			onClick={() =>
				dispatch(fetchSignInCall({ username: username.trim(), password }))
			}>
			Sign In
		</Button>
	);
};

export default SignInButton;
