import { formatPostTime } from 'lib/formatPostTime'

const now = new Date('2026-12-05T12:00:00')
const ago = (ms: number) => new Date(now.getTime() - ms).toISOString()
const MINUTE = 60 * 1000
const HOUR = 60 * MINUTE

describe('formatPostTime', () => {
  test.each([
    ['30 seconds ago', ago(30 * 1000), 'just now'],
    ['a few seconds in the future (clock skew)', ago(-5000), 'just now'],
    ['5 minutes ago', ago(5 * MINUTE), '5min'],
    ['3 hours ago', ago(3 * HOUR), '3h'],
  ])('shows a relative time for a post from %s', (_, createdAt, expected) => {
    expect(formatPostTime(createdAt, now)).toBe(expected)
  })

  test('shows month and day for an older post from this year', () => {
    expect(formatPostTime(new Date('2026-12-03T12:00:00').toISOString(), now)).toBe('Dec 3')
  })

  test('adds the year for a post from an earlier year', () => {
    expect(formatPostTime(new Date('2025-12-03T12:00:00').toISOString(), now)).toBe('Dec 3, 2025')
  })
})
