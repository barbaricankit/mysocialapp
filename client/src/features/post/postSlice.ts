import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit'
import type { RootState } from 'app/store'
import { userClickedLogOut } from 'features/old/auth/authSlice'
import { toApiError } from 'lib/http'
import { toggleId } from 'lib/toggleId'
import type { Comment } from 'types/comment'
import type { Post } from 'types/post'
import { getComments, getPost, postComment } from './api'

type Status = 'idle' | 'loading' | 'success' | 'error'

// The post open on the detail page, when it had to be fetched (it wasn't in the feed or profile
// lists), plus that page's comments.
type PostState = {
  post: Post | null
  status: Status
  error: string
  comments: Comment[]
  commentsFor: string // post id of the latest comments request; older responses are ignored
  commentsStatus: Status
  commentsError: string
}

const initialState: PostState = {
  post: null,
  status: 'idle',
  error: '',
  comments: [],
  commentsFor: '',
  commentsStatus: 'idle',
  commentsError: '',
}

const POST_FAILED = "Couldn't load this post. Please try again."
const COMMENTS_FAILED = "Couldn't load the comments. Please try again."
const COMMENT_FAILED = "Couldn't post your comment."

type ThunkConfig = { state: RootState; rejectValue: string }

export const fetchPost = createAsyncThunk<Post, string, ThunkConfig>(
  'post/fetch',
  async (postId, { getState, rejectWithValue }) => {
    try {
      const { data } = await getPost(postId, getState().auth.token)
      return data.success && data.post ? data.post : rejectWithValue(POST_FAILED)
    } catch (error) {
      return rejectWithValue(toApiError(error).message)
    }
  },
)

export const fetchComments = createAsyncThunk<Comment[], string, ThunkConfig>(
  'post/fetchComments',
  async (postId, { getState, rejectWithValue }) => {
    try {
      const { data } = await getComments(postId, getState().auth.token)
      return data.success && data.comments ? data.comments : rejectWithValue(COMMENTS_FAILED)
    } catch (error) {
      return rejectWithValue(toApiError(error).message)
    }
  },
)

export const addComment = createAsyncThunk<Comment, { postId: string; description: string }, ThunkConfig>(
  'post/addComment',
  async ({ postId, description }, { getState, rejectWithValue }) => {
    try {
      const { data } = await postComment(postId, description, getState().auth.token)
      return data.success && data.comments ? data.comments : rejectWithValue(COMMENT_FAILED)
    } catch (error) {
      return rejectWithValue(toApiError(error).message)
    }
  },
)

const postSlice = createSlice({
  name: 'post',
  initialState,
  reducers: {
    togglePostLike: (state, { payload }: PayloadAction<{ postId: string; userId: string }>) => {
      if (state.post?._id === payload.postId) toggleId(state.post.likes, payload.userId)
    },
    toggleCommentLike: (state, { payload }: PayloadAction<{ commentId: string; userId: string }>) => {
      const comment = state.comments.find(({ _id }) => _id === payload.commentId)
      if (comment) toggleId(comment.likes, payload.userId)
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPost.pending, (state) => {
        state.status = 'loading'
        state.error = ''
      })
      .addCase(fetchPost.fulfilled, (state, { payload }) => {
        state.status = 'success'
        state.post = payload
      })
      .addCase(fetchPost.rejected, (state, { payload }) => {
        state.status = 'error'
        state.error = payload ?? POST_FAILED
      })
      .addCase(fetchComments.pending, (state, { meta }) => {
        // Cleared so the previous post's comments never flash on a newly opened post.
        state.commentsFor = meta.arg
        state.comments = []
        state.commentsStatus = 'loading'
        state.commentsError = ''
      })
      .addCase(fetchComments.fulfilled, (state, { payload, meta }) => {
        if (meta.arg !== state.commentsFor) return
        state.commentsStatus = 'success'
        state.comments = payload
      })
      .addCase(fetchComments.rejected, (state, { payload, meta }) => {
        if (meta.arg !== state.commentsFor) return
        state.commentsStatus = 'error'
        state.commentsError = payload ?? COMMENTS_FAILED
      })
      .addCase(addComment.fulfilled, (state, { payload, meta }) => {
        state.comments.unshift(payload)
        if (state.post?._id === meta.arg.postId) state.post.comments += 1
      })
      // Logout resets only `auth`; the next user must not see this user's open post or comments.
      .addCase(userClickedLogOut, () => initialState)
  },
})

export const { togglePostLike, toggleCommentLike } = postSlice.actions
export default postSlice.reducer
