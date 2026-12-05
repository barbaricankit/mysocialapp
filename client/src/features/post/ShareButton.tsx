import { IconButton } from '@chakra-ui/react'
import { FiShare } from 'react-icons/fi'
import { MIN_TAP_TARGET } from 'theme/foundations'
import { useSharePost } from 'features/post/hooks/useSharePost'

export const ShareButton = ({ path }: { path: string }) => {
  const { sharePost } = useSharePost(path)

  return (
    <IconButton
      aria-label="Share"
      icon={<FiShare />}
      onClick={sharePost}
      variant="ghost"
      size="sm"
      minW={MIN_TAP_TARGET}
      h={MIN_TAP_TARGET}
      color="text.secondary"
    />
  )
}
