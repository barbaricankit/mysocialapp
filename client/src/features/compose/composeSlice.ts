import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import { userClickedLogOut } from 'features/old/auth/authSlice'
import type { Attachment } from 'types/post'

// The Create post draft, kept while the user is elsewhere in the app (Phase 5 Q3).
// Written once when the composer closes, never per keystroke. Not persisted across a refresh.
type ComposeState = { text: string; image: Attachment | null }

const initialState: ComposeState = { text: '', image: null }

const composeSlice = createSlice({
  name: 'compose',
  initialState,
  reducers: {
    saveDraft: (_, { payload }: PayloadAction<ComposeState>) => payload,
    clearDraft: () => initialState,
  },
  // Logout resets only `auth`, so a draft would otherwise carry over to the next user.
  extraReducers: (builder) => builder.addCase(userClickedLogOut, () => initialState),
})

export const { saveDraft, clearDraft } = composeSlice.actions
export default composeSlice.reducer
