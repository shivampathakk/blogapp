import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { createPost, deletePost, fetchAllPosts, fetchPostsByUser, getPost, updatePost } from '../api/posts';

export const fetchAllPostsThunk = createAsyncThunk('posts/fetchAll', async () => {
  return fetchAllPosts();
});

export const fetchMyPostsThunk = createAsyncThunk('posts/fetchMine', async (userId) => {
  return fetchPostsByUser(userId);
});

export const getPostThunk = createAsyncThunk('posts/getOne', async (postId) => {
  return getPost(postId);
});

export const createPostThunk = createAsyncThunk('posts/create', async (payload) => {
  return createPost(payload);
});

export const updatePostThunk = createAsyncThunk('posts/update', async ({ postId, updates }) => {
  return updatePost(postId, updates);
});

export const deletePostThunk = createAsyncThunk('posts/delete', async (postId) => {
  await deletePost(postId);
  return postId;
});

export const toggleLikeThunk = createAsyncThunk('posts/toggleLike', async ({ post, userId }, { rejectWithValue }) => {
  // Only allow liking other users' posts
  if (post.userId === userId) return rejectWithValue('You cannot like your own post');

  const likesBy = Array.isArray(post.likesBy) ? post.likesBy : [];
  const already = likesBy.includes(userId);

  const newLikesBy = already ? likesBy.filter((id) => id !== userId) : [...likesBy, userId];
  const likeCount = newLikesBy.length;

  return updatePost(post.id, { likesBy: newLikesBy, likeCount });
});

const postsSlice = createSlice({
  name: 'posts',
  initialState: {
    all: [],
    mine: [],
    selected: null,
    loading: false,
    error: null
  },
  reducers: {
    clearSelected: (state) => {
      state.selected = null;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchAllPostsThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchAllPostsThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.all = action.payload;
      })
      .addCase(fetchAllPostsThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(fetchMyPostsThunk.fulfilled, (state, action) => {
        state.mine = action.payload;
      })
      .addCase(getPostThunk.fulfilled, (state, action) => {
        state.selected = action.payload;
      })
      .addCase(createPostThunk.fulfilled, (state, action) => {
        state.mine = [action.payload, ...state.mine];
        state.all = [action.payload, ...state.all];
      })
      .addCase(updatePostThunk.fulfilled, (state, action) => {
        const updated = action.payload;
        state.mine = state.mine.map((p) => (p.id === updated.id ? updated : p));
        state.all = state.all.map((p) => (p.id === updated.id ? updated : p));
        if (state.selected?.id === updated.id) state.selected = updated;
      })
      .addCase(deletePostThunk.fulfilled, (state, action) => {
        const id = action.payload;
        state.mine = state.mine.filter((p) => p.id !== id);
        state.all = state.all.filter((p) => p.id !== id);
        if (state.selected?.id === id) state.selected = null;
      })
      .addCase(toggleLikeThunk.fulfilled, (state, action) => {
        const updated = action.payload;
        state.all = state.all.map((p) => (p.id === updated.id ? updated : p));
        state.mine = state.mine.map((p) => (p.id === updated.id ? updated : p));
        if (state.selected?.id === updated.id) state.selected = updated;
      })
      .addCase(toggleLikeThunk.rejected, (state, action) => {
        state.error = action.payload || action.error.message;
      });
  }
});

export const { clearSelected } = postsSlice.actions;
export default postsSlice.reducer;
