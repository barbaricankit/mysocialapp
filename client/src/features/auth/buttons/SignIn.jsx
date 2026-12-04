import { fetchSignInCall, useSelector, useDispatch, Button } from '.';

const SignInButton = () => {
	const { username, password } = useSelector((state) => state.auth);
	const dispatch = useDispatch();

	return (
		<Button
			colorScheme='blue'
			size='lg'
			w='100%'
			disabled={username && password ? false : true}
			onClick={() => dispatch(fetchSignInCall({ username, password }))}>
			Sign In
		</Button>
	);
};

export default SignInButton;
