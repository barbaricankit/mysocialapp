import { IconButton, Menu, MenuButton, MenuItem, MenuList } from '@chakra-ui/react'
import { FiBookmark, FiMoreHorizontal } from 'react-icons/fi'
import { MIN_TAP_TARGET } from 'theme/foundations'
import type { Post } from 'types/post'
import { usePostBookmark } from 'features/post/hooks/usePostBookmark'

// ⋯ menu on a post. Holds Bookmark only for now; edit, delete and report need the backend (Phase 11).
export const PostMenu = ({ post }: { post: Post }) => {
  const { isBookmarked, toggleBookmark } = usePostBookmark(post)

  return (
    <Menu placement="bottom-end" isLazy>
      <MenuButton
        as={IconButton}
        aria-label="More options"
        icon={<FiMoreHorizontal />}
        variant="ghost"
        size="sm"
        minW={MIN_TAP_TARGET}
        h={MIN_TAP_TARGET}
        color="text.secondary"
      />
      <MenuList>
        <MenuItem icon={<FiBookmark />} onClick={toggleBookmark}>
          {isBookmarked ? 'Remove bookmark' : 'Bookmark'}
        </MenuItem>
      </MenuList>
    </Menu>
  )
}
