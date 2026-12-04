import { Box, Stack } from '@chakra-ui/react';
import {
	NavButtons,
	useSelector,
	useTheme,
	FollowersAndFollowing,
	RiChatSmileFill,
	SearchFloatingButton,
} from '.';

const NavDetails = () => {
	const { mobileView, browserView, tabView, lgTabView } = useTheme();
	const { user } = useSelector((state) => state.auth);
	return (
		<Box pl={mobileView && 4}>
			{(browserView || tabView) && (
				<Box mb={6}>
					<RiChatSmileFill color='rgb(29, 161, 242)' fontSize='xx-large' style={{ alignSelf: 'center' }} />
				</Box>
			)}
			<Stack spacing={0}>
				{mobileView && <FollowersAndFollowing user={user} />}
				<NavButtons />
			</Stack>
			{(tabView || lgTabView) && <SearchFloatingButton className='search_btn_tab_view' />}
		</Box>
	);
};

export default NavDetails;
