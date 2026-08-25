import authService from "@/src/services/authServices";
import type { RegisterRequest, User } from "@/src/types/auth";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  loading: boolean;
  error: string | null;
  initialized: boolean;
}

const initialState: AuthState = {
  user: null,
  isAuthenticated: false,
  loading: false,
  error: null,
  initialized: false
};

// Login
export const loginThunk = createAsyncThunk<
  User,
  { email: string; password: string },
  { rejectValue: string }
>("auth/login", async ({ email, password }, { rejectWithValue }) => {
  try {
    return authService.login(email, password);
  } catch (error) {
    return rejectWithValue((error as Error).message);
  }
});

// Register
export const registerThunk = createAsyncThunk<
  User,
  RegisterRequest,
  { rejectValue: string }
>("auth/register", async (data, { rejectWithValue }) => {
  try {
    return authService.register(data);
  } catch (error) {
    return rejectWithValue((error as Error).message);
  }
});

// Logout
export const logoutThunk = createAsyncThunk("auth/logout", async () => {
  authService.logout();
});

// Current User
export const getCurrentUserThunk = createAsyncThunk<User | null>(
  "auth/currentUSer",
  async () => {
    return authService.getCurrentUser();
  },
);


const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {},
  extraReducers: (builder) => {

    // login
    builder
      .addCase(loginThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
        state.isAuthenticated = true;
      })
      .addCase(loginThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? "خطایی رخ داد.";
      });

    // Register
    builder
      .addCase(registerThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(registerThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
        state.isAuthenticated = true;
      })
      .addCase(registerThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? "خطایی رخ داد.";
      });


    // Logout 
    builder.addCase(logoutThunk.fulfilled, (state) => {
      state.user = null;
      state.isAuthenticated = false;
      state.loading = false;
      state.error = null;
    });

    // current User
    builder.addCase(getCurrentUserThunk.fulfilled, (state, action) => {
      state.user = action.payload
      state.isAuthenticated = !!action.payload
      state.initialized = true
    })
  },
});

export default authSlice.reducer;
