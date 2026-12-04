import { UserDetail, NavDetails, NavHeader, useEffect, useTheme, Flex } from '.';

const BrowserNav = () => {
	const {
		mobileView,
		browserView,
		lgTabView,
		tabView,
		bodyBg,
		onToggle,
		onClose,
		isOpen,
		navRef,
		userProfileRef
	} = useTheme();

	useEffect(
		() => {
			if (mobileView && isOpen) {
				document.addEventListener('click', (e) => {
					if (
						navRef.current &&
						!navRef.current.contains(e.target) &&
						userProfileRef.current &&
						!userProfileRef.current.contains(e.target)
					) {
						onClose();
					}
				});
			}
		},
		[ mobileView, onToggle, isOpen, onClose, navRef, userProfileRef ]
	);

	const navWidth = () => {
		if (mobileView) return '80%';
		if (browserView) return '100%';
		return '4rem';
	};

	const showUserDetail = browserView || tabView || lgTabView;

	return (
		<Flex
			ref={navRef}
			pos='sticky'
			top='0'
			zIndex={3}
			alignSelf='start'
			h='100vh'
			maxH='100vh'
			flexDir='column'
			w={navWidth()}
			bg={bodyBg}
			borderRight='1px'
			p={6}
		>
			{mobileView && <NavHeader />}
			<NavDetails />
			{showUserDetail && <UserDetail />}
		</Flex>
	);
};

export default BrowserNav;