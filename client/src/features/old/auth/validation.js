// ponytail: loose shape check only; the server is the real authority on email validity
export const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)

export const passwordsMismatch = (password, reEnterPassword) =>
  !!password && !!reEnterPassword && password !== reEnterPassword

const USERNAME_PATTERN = /^[a-zA-Z0-9._-]+$/

export const isEmailLike = (value) => /@/.test(value)

/** Sign-in identifier: username rules, or email shape when the value contains @ */
export const signInIdentifierError = (value) => {
  const trimmed = (value ?? '').trim()
  if (!trimmed) return ''
  if (isEmailLike(trimmed)) {
    return isValidEmail(trimmed) ? '' : 'Enter a valid email address'
  }
  return usernameError(trimmed)
}

/** Shared username rule so sign-up can never create a username that sign-in rejects */
export const usernameError = (value) => {
  const trimmed = (value ?? '').trim()
  if (!trimmed) return ''
  if (trimmed.length < 3) return 'Username must be at least 3 characters'
  if (!USERNAME_PATTERN.test(trimmed)) {
    return 'Username can only contain letters, numbers, dots, underscores, and hyphens'
  }
  return ''
}

export const signInPasswordError = (password) => {
  if (!password) return ''
  if (!password.trim()) return 'Password is required'
  return ''
}

export const canSubmitSignIn = (username, password) => {
  const trimmed = (username ?? '').trim()
  return !!trimmed && !!password && !signInIdentifierError(username) && !signInPasswordError(password)
}
