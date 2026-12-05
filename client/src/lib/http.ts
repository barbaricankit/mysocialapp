import axios from 'axios'

export type ApiError = { status: number; message: string }

const GENERIC_MESSAGE = 'Something went wrong. Please try again.'
const NETWORK_MESSAGE = 'Network error. Check your connection.'

// REACT_APP_* values are bundled into the client: never put secrets in them.
export const http = axios.create({ baseURL: process.env.REACT_APP_SERVER_URL })

export const authHeader = (token?: string | null): Record<string, string> =>
  token ? { Authorization: `Bearer ${token}` } : {}

// Reduces any thrown value to { status, message } so UI code never handles raw axios errors
// (which carry the request config, including the Authorization header).
// ponytail: assumes the server puts its error text in `data.message`; adjust once the server contract is confirmed.
export const toApiError = (error: unknown): ApiError => {
  if (!axios.isAxiosError(error)) return { status: 0, message: GENERIC_MESSAGE }
  if (!error.response) return { status: 0, message: NETWORK_MESSAGE }

  const data: unknown = error.response.data
  const serverMessage =
    typeof data === 'object' && data !== null && typeof (data as { message?: unknown }).message === 'string'
      ? (data as { message: string }).message
      : ''
  return { status: error.response.status, message: serverMessage || GENERIC_MESSAGE }
}
