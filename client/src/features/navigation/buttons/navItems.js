import { FaHome, FaHashtag, FaRegBell, FaRegBookmark, FaRegUser } from 'react-icons/fa';
import { IoIosLogOut } from 'react-icons/io';

export const getNavItems = (user) => [
	{
		id: 'home',
		label: 'Home',
		to: '/',
		end: true,
		Icon: FaHome
	},
	{
		id: 'discover',
		label: 'Discover',
		to: '/discoverpeople',
		Icon: FaHashtag
	},
	{
		id: 'notifications',
		label: 'Notifications',
		to: `/${user._id}/notifications`,
		end: true,
		Icon: FaRegBell
	},
	{
		id: 'bookmarks',
		label: 'BookMarks',
		to: `/${user.username}/bookmarks`,
		end: true,
		Icon: FaRegBookmark
	},
	{
		id: 'profile',
		label: 'Profile',
		to: `/${user.username}`,
		end: true,
		profileState: true,
		Icon: FaRegUser
	},
	{
		id: 'logout',
		label: 'Logout',
		action: 'logout',
		Icon: IoIosLogOut
	}
];