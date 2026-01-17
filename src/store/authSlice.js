import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { createUser, findUserByEmail, loginUser, updateUser } from '../api/users';
import { clearUserStorage, getUserFromStorage, saveUserToStorage } from '../utils/storage';

export const bootstrapAuth = createAsyncThunk('auth/bootstrap', async () => {
  const user = await getUserFromStorage();
  return user;
});

export const signupThunk = createAsyncThunk('auth/signup', async (payload, { rejectWithValue }) => {
  const existing = await findUserByEmail(payload.email);
  if (existing) return rejectWithValue('Email already exists');
  const created = await createUser(payload);
  return created;
});

export const loginThunk = createAsyncThunk('auth/login', async ({ email, password }, { rejectWithValue }) => {
  const user = await loginUser(email, password);
  if (!user) return rejectWithValue('Invalid email or password');
  await saveUserToStorage(user);
  return user;
});

export const logoutThunk = createAsyncThunk('auth/logout', async () => {
  await clearUserStorage();
  return true;
});

export const updateProfileThunk = createAsyncThunk('auth/updateProfile', async ({ userId, updates }, { rejectWithValue }) => {
  try {
    const updated = await updateUser(userId, updates);
    // Keep storage in sync
    await saveUserToStorage(updated);
    return updated;
  } catch (e) {
    return rejectWithValue(e.message);
  }
});

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    user: null,
    bootstrapped: false,
    loading: false,
    error: null
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(bootstrapAuth.fulfilled, (state, action) => {
        state.user = action.payload;
        state.bootstrapped = true;
      })
      .addCase(bootstrapAuth.rejected, (state) => {
        state.user = null;
        state.bootstrapped = true;
      })
      .addCase(signupThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(signupThunk.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(signupThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Signup failed';
      })
      .addCase(loginThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
      })
      .addCase(loginThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Login failed';
      })
      .addCase(logoutThunk.fulfilled, (state) => {
        state.user = null;
      })
      .addCase(updateProfileThunk.fulfilled, (state, action) => {
        state.user = action.payload;
      })
      .addCase(updateProfileThunk.rejected, (state, action) => {
        state.error = action.payload || 'Update failed';
      });
  }
});

export default authSlice.reducer;
