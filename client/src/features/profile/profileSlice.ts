import { AsyncThunkPayloadCreator, createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit'
import type { RootState } from 'app/store'
import { userClickedLogOut, userUpdated } from 'features/old/auth/authSlice'
import { toApiError } from 'lib/http'
import { toggleId } from 'lib/toggleId'
import type { Post } from 'types/post'
import type { ProfileUser, UpdatedUser } from 'types/user'
import { getBookmarks, getProfile } from './api'

type Status = 'idle' | 'loading' | 'success' | 'error'

type ProfileData = { user: ProfileUser; posts: Post[] }

// Profiles and the logged-in user's bookmarks (Phase 6 CR3):
// - Your own profile (`mine`) and your bookmarks are kept between visits: a revisit shows them at
//   once and refreshes in the background.
// - Someone else's profile (`user`, `posts`) is not kept: it is cleared and reloaded on every visit.
type ProfileState = {
  username: string // the other profile last requested; a slower answer for an earlier one is dropped
  user: ProfileUser | null
  posts: Post[]
  status: Status
  error: string
  mine: ProfileData | null
  mineStatus: Status
  mineError: string
  bookmarks: Post[]
  bookmarksStatus: Status
  bookmarksError: string
}

const initialState: ProfileState = {
  username: '',
  user: null,
  posts: [],
  status: 'idle',
  error: '',
  mine: null,
  mineStatus: 'idle',
  mineError: '',
  bookmarks: [],
  bookmarksStatus: 'idle',
  bookmarksError: '',
}

const PROFILE_FAILED = "Couldn't load this profile. Please try again."
const BOOKMARKS_FAILED = "Couldn't load your bookmarks. Please try again."

type ThunkConfig = { state: RootState; rejectValue: string }

// One request serves both the profile and its posts (Phase 6 Q2).
const loadProfile: AsyncThunkPayloadCreator<ProfileData, string, ThunkConfig> = async (
  username,
  { getState, rejectWithValue },
) => {
  try {
    const { data } = await getProfile(username, getState().auth.token)
    return data.success && data.user ? { user: data.user, posts: data.posts ?? [] } : rejectWithValue(PROFILE_FAILED)
  } catch (error) {
    return rejectWithValue(toApiError(error).message)
  }
}

// Someone else's profile.
export const fetchProfile = createAsyncThunk('profile/fetch', loadProfile)
// The logged-in user's own profile (kept between visits).
export const fetchMyProfile = createAsyncThunk('profile/fetchMine', loadProfile)

export const fetchBookmarks = createAsyncThunk<Post[], void, ThunkConfig>(
  'profile/fetchBookmarks',
  async (_, { getState, rejectWithValue }) => {
    try {
      const { data } = await getBookmarks(getState().auth.token)
      return data.success && data.posts ? data.posts : rejectWithValue(BOOKMARKS_FAILED)
    } catch (error) {
      return rejectWithValue(toApiError(error).message)
    }
  },
)

// Every stored post list, for reducers that change a post wherever it is shown.
const allPosts = (state: ProfileState) => [...state.posts, ...(state.mine?.posts ?? []), ...state.bookmarks]
const postsWithId = (state: ProfileState, postId: string) => allPosts(state).filter(({ _id }) => _id === postId)

// Kept data refreshes quietly: once loaded, a refresh shows no loader and a failed one no error.
const refreshing = (status: Status): Status => (status === 'success' ? 'success' : 'loading')
const failed = (status: Status): Status => (status === 'success' ? 'success' : 'error')

const profileSlice = createSlice({
  name: 'profile',
  initialState,
  reducers: {
    togglePostLike: (state, { payload }: PayloadAction<{ postId: string; userId: string }>) => {
      postsWithId(state, payload.postId).forEach((post) => toggleId(post.likes, payload.userId))
    },
    incrementCommentCount: (state, { payload }: PayloadAction<{ postId: string }>) => {
      postsWithId(state, payload.postId).forEach((post) => (post.comments += 1))
    },
    // The logged-in user (`userId`) followed or unfollowed `profileId`.
    toggleFollower: (state, { payload }: PayloadAction<{ profileId: string; userId: string }>) => {
      if (state.user?._id === payload.profileId) toggleId(state.user.followers, payload.userId)
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProfile.pending, (state, { meta }) => {
        // Nothing of the previous profile stays on screen while another one loads.
        Object.assign(state, { username: meta.arg, user: null, posts: [], status: 'loading', error: '' })
      })
      .addCase(fetchProfile.fulfilled, (state, { payload, meta }) => {
        if (meta.arg !== state.username) return
        Object.assign(state, { ...payload, status: 'success' })
      })
      .addCase(fetchProfile.rejected, (state, { payload, meta }) => {
        if (meta.arg !== state.username) return
        Object.assign(state, { status: 'error', error: payload ?? PROFILE_FAILED })
      })
      .addCase(fetchMyProfile.pending, (state) => {
        state.mineStatus = refreshing(state.mineStatus)
        state.mineError = ''
      })
      .addCase(fetchMyProfile.fulfilled, (state, { payload }) => {
        state.mine = payload
        state.mineStatus = 'success'
      })
      .addCase(fetchMyProfile.rejected, (state, { payload }) => {
        state.mineStatus = failed(state.mineStatus)
        if (state.mineStatus === 'error') state.mineError = payload ?? PROFILE_FAILED
      })
      .addCase(fetchBookmarks.pending, (state) => {
        state.bookmarksStatus = refreshing(state.bookmarksStatus)
        state.bookmarksError = ''
      })
      .addCase(fetchBookmarks.fulfilled, (state, { payload }) => {
        state.bookmarksStatus = 'success'
        state.bookmarks = payload
      })
      .addCase(fetchBookmarks.rejected, (state, { payload }) => {
        state.bookmarksStatus = failed(state.bookmarksStatus)
        if (state.bookmarksStatus === 'error') state.bookmarksError = payload ?? BOOKMARKS_FAILED
      })
      // The old auth slice is JS, so its action's payload is untyped; this is its shape.
      .addCase(userUpdated, (state, action) => {
        const { user } = action.payload as { user: UpdatedUser }
        ;[state.user, state.mine?.user]
          .filter((profile) => profile?._id === user._id)
          .forEach((profile) => {
            if (!profile) return
            profile.fullname = user.fullname
            if (user.bio !== undefined) profile.bio = user.bio
          })
        const theirPosts = allPosts(state).filter((post) => post.user._id === user._id)
        theirPosts.forEach((post) => (post.user.fullname = user.fullname))
      })
      // Logout resets only `auth`; the next user must not see this user's bookmarks.
      .addCase(userClickedLogOut, () => initialState)
  },
})

export const { togglePostLike, incrementCommentCount, toggleFollower } = profileSlice.actions
export default profileSlice.reducer
