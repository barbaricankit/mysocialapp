import { authHeader, toApiError } from './http'

// Shape of an axios error, built by hand so no request is made.
const axiosError = (response?: { status: number; data: unknown }) => ({
  isAxiosError: true,
  message: 'Request failed',
  config: { headers: { Authorization: 'Bearer secret-token' } },
  response,
})

describe('http client (T5)', () => {
  const original = process.env.REACT_APP_SERVER_URL

  afterEach(() => {
    if (original === undefined) delete process.env.REACT_APP_SERVER_URL
    else process.env.REACT_APP_SERVER_URL = original
  })

  test('uses REACT_APP_SERVER_URL as the base URL', () => {
    process.env.REACT_APP_SERVER_URL = 'https://api.example.test'

    // fresh copy so the module re-reads the env var (isolateModules returns the cached copy
    // when the module is also statically imported in this file, on Jest 26)
    jest.resetModules()
    const { http } = require('./http') as typeof import('./http')

    expect(http.defaults.baseURL).toBe('https://api.example.test')
  })
})

describe('authHeader (T5)', () => {
  test('returns a Bearer header for a token', () => {
    expect(authHeader('abc')).toEqual({ Authorization: 'Bearer abc' })
  })

  test.each([[''], [null], [undefined]])('returns no header for a missing token (%p)', (token) => {
    expect(authHeader(token)).toEqual({})
  })
})

describe('toApiError (T5)', () => {
  test("uses the server's status and message", () => {
    const error = axiosError({ status: 404, data: { message: 'Post not found' } })

    expect(toApiError(error)).toEqual({ status: 404, message: 'Post not found' })
  })

  test('falls back to a generic message when the server sends none', () => {
    const error = axiosError({ status: 500, data: '<html>Internal Server Error</html>' })

    expect(toApiError(error)).toEqual({ status: 500, message: 'Something went wrong. Please try again.' })
  })

  test('maps a network error (no response) to status 0', () => {
    expect(toApiError(axiosError())).toEqual({
      status: 0,
      message: 'Network error. Check your connection.',
    })
  })

  test('never copies request headers, so the token cannot leak', () => {
    const result = toApiError(axiosError({ status: 401, data: { message: 'Unauthorized' } }))

    expect(Object.keys(result).sort()).toEqual(['message', 'status'])
    expect(JSON.stringify(result)).not.toContain('secret-token')
  })
})
