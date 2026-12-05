const MINUTE = 60 * 1000
const HOUR = 60 * MINUTE
const DAY = 24 * HOUR

// Short post timestamp: "just now", "5min", "3h", then "Dec 3", or "Dec 3, 2025" for an earlier year.
// `now` is a parameter so tests need no fake timers.
export const formatPostTime = (createdAt: string, now: Date = new Date()): string => {
  const date = new Date(createdAt)
  if (Number.isNaN(date.getTime())) return ''

  const elapsed = now.getTime() - date.getTime()
  if (elapsed < MINUTE) return 'just now' // also covers small clock skew (negative elapsed)
  if (elapsed < HOUR) return `${Math.floor(elapsed / MINUTE)}min`
  if (elapsed < DAY) return `${Math.floor(elapsed / HOUR)}h`

  const sameYear = date.getFullYear() === now.getFullYear()
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: sameYear ? undefined : 'numeric' })
}
