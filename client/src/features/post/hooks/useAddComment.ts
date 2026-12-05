import { useToast } from '@chakra-ui/react'
import { unwrapResult } from '@reduxjs/toolkit'
import { useState } from 'react'
import { useAppDispatch } from 'app/hooks'
import { updateCommentCountInFeeds } from 'features/feed/feedSlice'
import { updateCommentCountInProfilePosts } from 'features/old/profile/profileSlice'
import { addComment } from 'features/post/postSlice'

// The comment box. Not optimistic (Phase 4 Q5): the text is cleared and the counts go up only
// once the server has saved the comment, so a failure never loses what the user typed.
export const useAddComment = (postId: string) => {
  const dispatch = useAppDispatch()
  const toast = useToast()
  const [text, setText] = useState('')
  const [isSending, setIsSending] = useState(false)
  const description = text.trim()

  const send = async () => {
    if (!description || isSending) return
    setIsSending(true)
    try {
      unwrapResult(await dispatch(addComment({ postId, description })))
      setText('')
      // The post's comment count shows in the lists too (the detail page's own copy is updated by the slice).
      dispatch(updateCommentCountInFeeds({ postId }))
      dispatch(updateCommentCountInProfilePosts({ postId }))
    } catch {
      toast({ status: 'error', title: "Couldn't post your comment" })
    } finally {
      setIsSending(false)
    }
  }

  return { text, setText, isSending, canSend: description !== '' && !isSending, send }
}
