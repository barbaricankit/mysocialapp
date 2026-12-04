// ponytail: loose shape check only; the server is the real authority on email validity
export const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)

export const passwordsMismatch = (password, reEnterPassword) =>
  !!password && !!reEnterPassword && password !== reEnterPassword
