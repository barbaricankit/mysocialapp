import { HStack, Text } from '@chakra-ui/layout';
import {
	NavLink,
	useTheme,
	useSelector,
	useDispatch,
	useNavigate,
	userClickedLogOut
} from '.';

const activeStyle = { fontWeight: 'bold' };

const NavButtonItem = ({ item }) => {
	const { mobileView, onToggle, btnColor, browserView } = useTheme();
	const { user } = useSelector((state) => state.auth);
	const dispatch = useDispatch();
	const navigate = useNavigate();
	const { Icon, label } = item;

	const handleMobileNavClose = () => {
		if (mobileView) onToggle();
	};

	const content = (
		<HStack
			spacing={2}
			justifyContent='flex-start'
			alignItems='center'
			w='100%'
			p={'2'}
			pl={0}
			cursor={item.action === 'logout' ? 'pointer' : undefined}
			onClick={
				item.action === 'logout'
					? () => {
							handleMobileNavClose();
							dispatch(userClickedLogOut());
							navigate('/');
					  }
					: handleMobileNavClose
			}>
			<Icon color={btnColor} fontSize='large' />
			{(mobileView || browserView) && <Text fontSize='sm'>{label}</Text>}
		</HStack>
	);

	if (item.action === 'logout') {
		return content;
	}

	return (
		<NavLink
			to={item.to}
			end={item.end}
			activeStyle={activeStyle}
			style={{ display: 'block', width: '100%' }}
			state={item.profileState ? user : undefined}>
			{content}
		</NavLink>
	);
};

export default NavButtonItem;