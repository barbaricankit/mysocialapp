export const MAX_POST_LENGTH = 500

// `text` with `insert` replacing the selection from `start` to `end`.
export const insertAt = (text: string, insert: string, start: number, end: number) =>
  text.slice(0, start) + insert + text.slice(end)
