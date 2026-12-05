import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit'
import type { RootState } from 'app/store'
import { toApiError } from 'lib/http'
import { toggleId } from 'lib/toggleId'
import type { Post } from 'types/post'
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

type PostUserDetails = { firstname: string; lastname: string; email: string; bio: string }

const feedSlice = createSlice({
  name: 'feed',
  initialState,
  reducers: {
    togglePostLike: (state, { payload }: PayloadAction<{ postId: string; userId: string }>) => {
      const post = state.feeds.find(({ _id }) => _id === payload.postId)
      if (post) toggleId(post.likes, payload.userId)
    },

    // TODO(Phase 5): addNewFeed is dispatched by old/tweet after posting; it goes with that screen.
    addNewFeed: (state, { payload }: PayloadAction<{ feed: Post }>) => {
      if (!state.feeds.some(({ _id }) => _id === payload.feed._id)) state.feeds.unshift(payload.feed)
    },
    // Dispatched by the post detail page after a comment is saved.
    updateCommentCountInFeeds: (state, { payload }: PayloadAction<{ postId: string }>) => {
      const post = state.feeds.find(({ _id }) => _id === payload.postId)
      if (post) post.comments += 1
    },
    // TODO(Phase 6): dispatched by old/profile after editing the profile; it goes with that screen.
    updatePostUserDetails: (state, { payload }: PayloadAction<{ userId: string; user: PostUserDetails }>) => {
      const { firstname, lastname } = payload.user
      state.feeds
        .filter((post) => post.user._id === payload.userId)
        // firstname/lastname too: the old post detail page still renders those fields.
        .forEach((post) => Object.assign(post.user, { ...payload.user, fullname: `${firstname} ${lastname}` }))
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchFeed.pending, (state) => {
        state.status = 'loading'
        state.error = ''
      })
      .addCase(fetchFeed.fulfilled, (state, { payload }) => {
        state.status = 'success'
        state.feeds = payload
      })
      .addCase(fetchFeed.rejected, (state, { payload }) => {
        state.status = 'error'
        state.error = payload ?? FEED_FAILED
      })
  },
})

export const { togglePostLike, addNewFeed, updateCommentCountInFeeds, updatePostUserDetails } = feedSlice.actions
export default feedSlice.reducer
