import { Flex, IconButton, Textarea } from '@chakra-ui/react'
import { FormEvent, KeyboardEvent } from 'react'
import { FiSend } from 'react-icons/fi'
import { MIN_TAP_TARGET } from 'theme/foundations'
import { useAddComment } from 'features/post/hooks/useAddComment'

// Sticky "Add a comment…" bar at the bottom of the post detail page.
export const CommentInput = ({ postId }: { postId: string }) => {
  const { text, setText, canSend, send } = useAddComment(postId)

  const onSubmit = (event: FormEvent) => {
    event.preventDefault()
    send()
  }
  // Enter sends, as in chat apps; Shift+Enter adds a new line.
  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key !== 'Enter' || event.shiftKey) return
    event.preventDefault()
    send()
  }

  return (
    <Flex
      as="form"
      onSubmit={onSubmit}
      position="sticky"
      bottom={0}
      gap={2}
      align="center"
      px={3}
      py={2}
      bg="bg.canvas"
      borderTop="1px solid"
      borderColor="border.subtle"
    >
      <Textarea
        aria-label="Add a comment"
        placeholder="Add a comment…"
        value={text}
        onChange={(event) => setText(event.target.value)}
        onKeyDown={onKeyDown}
        rows={1}
        resize="none"
        minH={MIN_TAP_TARGET}
        py="10px"
        bg="bg.surface"
        border="1px solid"
        borderColor="border.subtle"
        borderRadius="input"
        _placeholder={{ color: 'text.secondary' }}
        _focus={{ borderColor: 'accent' }}
      />
      <IconButton
        type="submit"
        aria-label="Send"
        icon={<FiSend />}
        isDisabled={!canSend}
        variant="primary"
        isRound
        flexShrink={0}
        w={MIN_TAP_TARGET}
        h={MIN_TAP_TARGET}
        // Press feedback is a quick scale-down only; the fill stays the same colour.
        _active={{ bg: 'accent' }}
        sx={{ '&:active': { transform: 'scale(0.88)' } }}
      />
    </Flex>
  )
}
