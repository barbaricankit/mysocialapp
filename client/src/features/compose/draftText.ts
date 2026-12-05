export const MAX_POST_LENGTH = 500

// Characters as people see them: 🏏 is 1, not the 2 UTF-16 units of `.length` (Phase 5 Q8).
// ponytail: joined emoji (👨‍👩‍👧) still count as several; Intl.Segmenter if that ever matters.
export const countChars = (text: string) => Array.from(text).length

// `text` with `insert` replacing the selection from `start` to `end`.
export const insertAt = (text: string, insert: string, start: number, end: number) =>
  text.slice(0, start) + insert + text.slice(end)
