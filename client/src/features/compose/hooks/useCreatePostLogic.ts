import { useDraft } from 'features/compose/hooks/useDraft'
import { useImageUpload } from 'features/compose/hooks/useImageUpload'
import { useSubmitPost } from 'features/compose/hooks/useSubmitPost'

// Wires the draft to the image upload (which fills it) and the submit (which reads and clears it).
export const useCreatePostLogic = () => {
  const { text, setText, image, setImage, markPosted } = useDraft()
  const { isUploading, upload } = useImageUpload(setImage)
  const { canPost, isTooLong, submit } = useSubmitPost({ text, image, isUploading, onPosted: markPosted })

  return {
    text,
    setText,
    image,
    removeImage: () => setImage(null),
    isUploading,
    upload,
    canPost,
    isTooLong,
    submit,
  }
}
