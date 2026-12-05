import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit'
import type { RootState } from 'app/store'
import { userClickedLogOut, userUpdated } from 'features/old/auth/authSlice'
import { toApiError } from 'lib/http'
import { toggleId } from 'lib/toggleId'
import type { Post } from 'types/post'
import type { UpdatedUser } from 'types/user'
import { getFeed } from './api'

type FeedState = {
  feeds: Post[]
  status: 'idle' | 'loading' | 'success' | 'error'
  error: string
}

const initialState: FeedState = { feeds: [], status: 'idle', error: '' }

const FEED_FAILED = "Couldn't load your feed. Please try again."

export const fetchFeed = createAsyncThunk<Post[], void, { state: RootState; rejectValue: string }>(
  'feed/fetch',
  async (_, { getState, rejectWithValue }) => {
    try {
      const { data } = await getFeed(getState().auth.token)
      return data.success && data.feeds ? data.feeds : rejectWithValue(FEED_FAILED)
    } catch (error) {
      return rejectWithValue(toApiError(error).message)
    }
  },
)

const feedSlice = createSlice({
  name: 'feed',
  initialState,
  reducers: {
    togglePostLike: (state, { payload }: PayloadAction<{ postId: string; userId: string }>) => {
      const post = state.feeds.find(({ _id }) => _id === payload.postId)
      if (post) toggleId(post.likes, payload.userId)
    },

    // Dispatched by Create post: the new post shows at the top without refetching the feed.
    addNewFeed: (state, { payload }: PayloadAction<{ feed: Post }>) => {
      if (!state.feeds.some(({ _id }) => _id === payload.feed._id)) state.feeds.unshift(payload.feed)
    },
    // Dispatched by the post detail page after a comment is saved.
    updateCommentCountInFeeds: (state, { payload }: PayloadAction<{ postId: string }>) => {
      const post = state.feeds.find(({ _id }) => _id === payload.postId)
      if (post) post.comments += 1
    },
  },
  extraReducers: (builder) => {
    builder
      // Once loaded, a refresh shows no loader and a failed one no error: the posts stay (CR3).
      .addCase(fetchFeed.pending, (state) => {
        if (state.status !== 'success') state.status = 'loading'
        state.error = ''
      })
      .addCase(fetchFeed.fulfilled, (state, { payload }) => {
        state.status = 'success'
        state.feeds = payload
      })
      .addCase(fetchFeed.rejected, (state, { payload }) => {
        if (state.status === 'success') return
        state.status = 'error'
        state.error = payload ?? FEED_FAILED
      })
      // A saved profile renames its author's posts. The old auth slice is JS, so the payload is untyped.
      .addCase(userUpdated, (state, action) => {
        const { user } = action.payload as { user: UpdatedUser }
        const theirPosts = state.feeds.filter((post) => post.user._id === user._id)
        theirPosts.forEach((post) => (post.user.fullname = user.fullname))
      })
      // Logout resets only `auth`; the next user must not see this user's feed.
      .addCase(userClickedLogOut, () => initialState)
  },
})

export const { togglePostLike, addNewFeed, updateCommentCountInFeeds } = feedSlice.actions
export default feedSlice.reducer
