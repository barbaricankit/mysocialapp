import { Stack } from '@chakra-ui/layout';
import { useSelector } from '.';
import { getNavItems } from './navItems';
import NavButtonItem from './NavButtonItem';

const NavButtons = () => {
	const { user } = useSelector((state) => state.auth);
	const items = getNavItems(user);

	return (
		<Stack spacing={0} w='100%'>
			{items.map((item) => (
				<NavButtonItem key={item.id} item={item} />
			))}
		</Stack>
	);
};

export default NavButtons;