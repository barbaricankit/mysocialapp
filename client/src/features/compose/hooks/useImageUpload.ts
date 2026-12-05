import { useToast } from '@chakra-ui/react'
import { useState } from 'react'
import { uploadImage } from 'features/compose/api'
import type { Attachment } from 'types/post'

export const ACCEPTED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/gif', 'image/webp']
const MAX_IMAGE_BYTES = 10 * 1024 * 1024

// Checks the chosen file, uploads it, and hands the result to `onUploaded`.
// The checks only spare the user a wasted upload; the Cloudinary preset is what really limits uploads (Phase 5 Q6).
export const useImageUpload = (onUploaded: (image: Attachment) => void) => {
  const toast = useToast()
  const [isUploading, setIsUploading] = useState(false)

  const upload = async (file: File) => {
    if (!ACCEPTED_IMAGE_TYPES.includes(file.type)) {
      toast({ status: 'error', title: 'Choose a JPG, PNG, GIF or WebP image' })
      return
    }
    if (file.size > MAX_IMAGE_BYTES) {
      toast({ status: 'error', title: 'Images must be 10 MB or smaller' })
      return
    }
    setIsUploading(true)
    try {
      onUploaded(await uploadImage(file))
    } catch {
      toast({ status: 'error', title: "Couldn't upload the image" })
    } finally {
      setIsUploading(false)
    }
  }

  return { isUploading, upload }
}
