import { Button } from '@chakra-ui/react'
import { FaHeart } from 'react-icons/fa'
import { FiHeart } from 'react-icons/fi'
import { MIN_TAP_TARGET } from 'theme/foundations'
import type { Post } from 'types/post'
import { usePostLike } from 'features/post/hooks/usePostLike'

export const LikeButton = ({ post }: { post: Post }) => {
  const { isLiked, likeCount, toggleLike } = usePostLike(post)

  return (
    <Button
      aria-label="Like"
      aria-pressed={isLiked}
      onClick={toggleLike}
      variant="press"
      size="sm"
      minW={MIN_TAP_TARGET}
      h={MIN_TAP_TARGET}
      fontWeight="normal"
      color={isLiked ? 'like' : 'text.secondary'}
      leftIcon={isLiked ? <FaHeart /> : <FiHeart />}
    >
      {likeCount || null}
    </Button>
  )
}
