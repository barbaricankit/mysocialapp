import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import type { RootState } from 'app/store'
import { userClickedLogOut } from 'features/old/auth/authSlice'
import { toApiError } from 'lib/http'
import type { Notification } from 'types/notification'
import { getNotifications } from './api'

type NotificationsState = {
  notifications: Notification[] // newest first
  status: 'idle' | 'loading' | 'success' | 'error'
  error: string
}

const initialState: NotificationsState = { notifications: [], status: 'idle', error: '' }

const LOAD_FAILED = "Couldn't load your notifications. Please try again."

// The server's own sort compares a field that doesn't exist, so the list arrives oldest first (Phase 7 Q2).
const newestFirst = (a: Notification, b: Notification) => Date.parse(b.created_at) - Date.parse(a.created_at)

export const fetchNotifications = createAsyncThunk<Notification[], void, { state: RootState; rejectValue: string }>(
  'notifications/fetch',
  async (_, { getState, rejectWithValue }) => {
    try {
      const { data } = await getNotifications(getState().auth.token)
      if (!data.success) return rejectWithValue(LOAD_FAILED)
      return [...(data.notifications?.notifications ?? [])].sort(newestFirst)
    } catch (error) {
      return rejectWithValue(toApiError(error).message)
    }
  },
)

const notificationsSlice = createSlice({
  name: 'notifications',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Once loaded, a refresh shows no loader and a failed one no error: the list stays (Phase 6 CR3).
      .addCase(fetchNotifications.pending, (state) => {
        if (state.status !== 'success') state.status = 'loading'
        state.error = ''
      })
      .addCase(fetchNotifications.fulfilled, (state, { payload }) => {
        state.status = 'success'
        state.notifications = payload
      })
      .addCase(fetchNotifications.rejected, (state, { payload }) => {
        if (state.status === 'success') return
        state.status = 'error'
        state.error = payload ?? LOAD_FAILED
      })
      // The next user must not see this user's notifications.
      .addCase(userClickedLogOut, () => initialState)
  },
})

export default notificationsSlice.reducer
