import { useToast } from '@chakra-ui/react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from 'app/hooks'
import { createPost } from 'features/compose/api'
import { MAX_POST_LENGTH } from 'features/compose/draftText'
import { countChars } from 'lib/countChars'
import { addNewFeed } from 'features/feed/feedSlice'
import type { Attachment } from 'types/post'

type Draft = { text: string; image: Attachment | null; isUploading: boolean; onPosted: () => void }

// Sends the post once the server can accept it. Not optimistic: on failure the draft stays as it
// was and a toast explains (Phase 5 Q5). On success the post tops the feed and the user goes home.
export const useSubmitPost = ({ text, image, isUploading, onPosted }: Draft) => {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const toast = useToast()
  const token = useAppSelector((state) => state.auth.token)
  const [isPosting, setIsPosting] = useState(false)

  const description = text.trim()
  const isTooLong = countChars(text) > MAX_POST_LENGTH
  const canPost = !isPosting && !isUploading && !isTooLong && (description !== '' || image !== null)

  const submit = async () => {
    if (!canPost) return
    setIsPosting(true)
    try {
      const { data } = await createPost(description, image, token)
      if (!data.success || !data.post) throw new Error('Post was not created')
      dispatch(addNewFeed({ feed: data.post }))
      onPosted()
      // replace: Back from the feed shouldn't reopen an empty composer.
      navigate('/', { replace: true })
    } catch {
      toast({ status: 'error', title: "Couldn't create your post" })
      setIsPosting(false)
    }
  }

  return { canPost, isTooLong, submit }
}
