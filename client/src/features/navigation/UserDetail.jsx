import { UserName, useSelector, Flex, Avatar, Box, useTheme } from '.';

const UserDetail = ({ size }) => {
	const { user } = useSelector((state) => state.auth);
	const { browserView, tabView, mobileView, lgTabView } = useTheme();
	return (
		<Box mt={'auto'}>
			<Flex
				justifyContent='space-between'
				alignItems='center'
				pb={0}
				>
				<Avatar name={user.fullname} size={size} />
			</Flex>
			{(browserView || mobileView) && <UserName user={user} size={size || 'sm'} />}
		</Box>
	);
};

export default UserDetail;
