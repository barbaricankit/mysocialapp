// Characters as people see them: 🏏 is 1, not the 2 UTF-16 units of `.length` (Phase 5 Q8).
// Used by the post counter and the bio counter. B11/B12 must count the same way on the server.
// ponytail: joined emoji (👨‍👩‍👧) still count as several; Intl.Segmenter if that ever matters.
export const countChars = (text: string) => Array.from(text).length
