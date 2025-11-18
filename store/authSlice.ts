// store/authSlice.ts
import { loginRequest } from '@/services/api';
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

interface LoginArgs {
  email: string;
  password: string;
}

interface AuthState {
  token: string | null;
  userName: string;
  loading: boolean;
  error: string | null;
}

const initialState: AuthState = {
  token: null,
  userName: '',
  loading: false,
  error: null,
};

export const login = createAsyncThunk('auth/login', async ({ email, password }: LoginArgs) => {
  const payload = await loginRequest(email, password);
  const token = payload.data.token ?? payload.data.access_token;
  if (!token) {
    throw new Error('Token missing in response');
  }
  return {
    token,
    name: payload.data.user?.name ?? payload.data.name ?? 'Guest',
  };
});

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logout: () => initialState,
  },
  extraReducers: builder => {
    builder
      .addCase(login.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.loading = false;
        state.token = action.payload.token;
        state.userName = action.payload.name;
      })
      .addCase(login.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message ?? 'Unable to login';
      });
  },
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;