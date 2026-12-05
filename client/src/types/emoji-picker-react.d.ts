// emoji-picker-react 3.x ships no types. Only what the composer uses is declared.
declare module 'emoji-picker-react' {
  import type { ComponentType, MouseEvent } from 'react'

  export type EmojiData = { emoji: string }
  type PickerProps = {
    onEmojiClick: (event: MouseEvent, data: EmojiData) => void
    native?: boolean
    disableSearchBar?: boolean
    pickerStyle?: Record<string, string>
  }
  const Picker: ComponentType<PickerProps>
  export default Picker
}
