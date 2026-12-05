import { useEffect, useRef, useState } from 'react'
import { useAppDispatch, useAppSelector } from 'app/hooks'
import { clearDraft, saveDraft } from 'features/compose/composeSlice'
import type { Attachment } from 'types/post'

// The text and image being written. Typing only touches this component's state; the store gets
// the draft once, when the composer closes (Phase 5 Q3), so nothing else re-renders per keystroke.
export const useDraft = () => {
  const dispatch = useAppDispatch()
  const saved = useAppSelector((state) => state.compose)
  const [text, setText] = useState(saved.text)
  const [image, setImage] = useState<Attachment | null>(saved.image)

  // Read by the unmount cleanup, which only sees the first render's variables.
  const latest = useRef({ text, image })
  latest.current = { text, image }
  const isPosted = useRef(false)

  useEffect(() => {
    const draft = latest
    const posted = isPosted
    return () => {
      dispatch(posted.current ? clearDraft() : saveDraft(draft.current))
    }
  }, [dispatch])

  // After a successful post: closing the page then clears the draft instead of saving it.
  const markPosted = () => {
    isPosted.current = true
  }

  return { text, setText, image, setImage, markPosted }
}
