import { makeStore, RootState } from 'app/store'
import type { User } from 'types/user'

const user: User = {
  _id: 'u1',
  username: 'ankit',
  firstname: 'Ankit',
  lastname: 'Singhania',
  fullname: 'Ankit Singhania',
  email: 'ankit@example.test',
  bio: 'Cricket fan',
  following: [],
  bookmarks: [],
}

// The old auth slice is JS, so TS infers `token: null` and `user: {}`. Cast once here (typed in Phase 16).
export const loggedInState = (): Partial<RootState> => ({
  auth: {
    ...makeStore().getState().auth,
    token: 't0k3n',
    user,
  } as unknown as RootState['auth'],
})
