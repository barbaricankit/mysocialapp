import { Box, IconButton, Image } from '@chakra-ui/react'
import { FiX } from 'react-icons/fi'
import { MIN_TAP_TARGET } from 'theme/foundations'
import type { Attachment } from 'types/post'

type ImagePreviewProps = {
  image: Attachment
  onRemove: () => void
}

// The attached image, with ✕ to remove it.
export const ImagePreview = ({ image, onRemove }: ImagePreviewProps) => (
  <Box position="relative" mt={3} w="fit-content" maxW="100%">
    <Image
      src={image.secure_url}
      alt={image.original_filename || 'Attached image'}
      maxH="320px"
      borderRadius="card"
      display="block" // natural proportions, left-aligned, never cropped or stretched
      maxW="100%"
    />
    <IconButton
      aria-label="Remove image"
      icon={<FiX size={18} />}
      onClick={onRemove}
      isRound
      position="absolute"
      top={2}
      right={2}
      minW={MIN_TAP_TARGET}
      h={MIN_TAP_TARGET}
      bg="blackAlpha.700"
      color="white"
      _hover={{ bg: 'blackAlpha.800' }}
      _active={{ bg: 'blackAlpha.800' }}
    />
  </Box>
)
