import { Box, Flex, IconButton, Text, Textarea } from '@chakra-ui/react'
import Picker, { EmojiData } from 'emoji-picker-react'
import { MouseEvent, useRef, useState } from 'react'
import { FiSmile } from 'react-icons/fi'
import { MIN_TAP_TARGET } from 'theme/foundations'
import { countChars } from 'lib/countChars'
import { insertAt, MAX_POST_LENGTH } from './draftText'

type PostTextFieldProps = {
  text: string
  onChange: (text: string) => void
  isTooLong: boolean
}

const COUNTER_ID = 'create-post-length'

// The post's text box with the 😊 emoji picker and the n/500 counter.
export const PostTextField = ({ text, onChange, isTooLong }: PostTextFieldProps) => {
  const textareaRef = useRef<HTMLTextAreaElement>(null)
  const [isPickerOpen, setIsPickerOpen] = useState(false)

  // Inserted where the cursor was (the textarea keeps its selection while the picker has focus).
  const addEmoji = (_: MouseEvent, { emoji }: EmojiData) => {
    const textarea = textareaRef.current
    const start = textarea?.selectionStart ?? text.length
    const end = textarea?.selectionEnd ?? text.length
    onChange(insertAt(text, emoji, start, end))
    // React moves the cursor to the end when it sets the value; put it back after the emoji.
    const cursor = start + emoji.length
    requestAnimationFrame(() => textarea?.setSelectionRange(cursor, cursor))
  }

  return (
    <Box position="relative">
      <Textarea
        ref={textareaRef}
        aria-label="What's on your mind?"
        aria-describedby={COUNTER_ID}
        placeholder="What's on your mind?"
        value={text}
        onChange={(event) => onChange(event.target.value)}
        isInvalid={isTooLong}
        rows={5}
        resize="vertical"
        pr={MIN_TAP_TARGET}
        bg="bg.surface"
        border="1px solid"
        borderColor="border.subtle"
        borderRadius="input"
        fontSize="sm"
        _placeholder={{ color: 'text.secondary' }}
        _focus={{ borderColor: 'accent' }}
        _invalid={{ borderColor: 'like' }}
      />
      <IconButton
        aria-label="Add emoji"
        aria-expanded={isPickerOpen}
        icon={<FiSmile size={22} />}
        onClick={() => setIsPickerOpen((open) => !open)}
        variant="plain"
        position="absolute"
        top={0}
        right={0}
        zIndex={1}
        minW={MIN_TAP_TARGET}
        h={MIN_TAP_TARGET}
      />
      <Flex justify="flex-end" pt={1}>
        <Text id={COUNTER_ID} fontSize="sm" color={isTooLong ? 'like' : 'text.secondary'}>
          {countChars(text)}/{MAX_POST_LENGTH}
        </Text>
      </Flex>
      {isPickerOpen && (
        <Box position="absolute" top={MIN_TAP_TARGET} right={0} zIndex="dropdown">
          {/* native: system emoji, so the picker loads no images from a third-party CDN. */}
          <Picker onEmojiClick={addEmoji} native />
        </Box>
      )}
    </Box>
  )
}
