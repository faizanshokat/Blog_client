import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import type { User } from './../../types/auth/auth'

type AuthState = {
  accessToken: string | null
  refreshToken: string | null
  user: User | null
}

const initialState: AuthState = {
  accessToken: null,
  refreshToken: null,
  user: null,
}

const slice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    // Set both tokens & user (login/register, or a successful rehydrate)
    setCredentials: (
      state,
      action: PayloadAction<{ accessToken: string; refreshToken?: string | null; user?: User | null }>
    ) => {
      state.accessToken = action.payload.accessToken ?? null
      if (action.payload.refreshToken !== undefined) {
        state.refreshToken = action.payload.refreshToken
      }
      if (action.payload.user !== undefined) {
        state.user = action.payload.user
      }
    },
    // Only update the access token (from /auth/refresh)
    setAccessToken: (state, action: PayloadAction<string | null>) => {
      state.accessToken = action.payload
    },
    // Set everything from persisted storage on app boot
    hydrateFromStorage: (
      state,
      action: PayloadAction<{ accessToken?: string | null; refreshToken?: string | null; user?: User | null }>
    ) => {
      state.accessToken = action.payload.accessToken ?? null
      state.refreshToken = action.payload.refreshToken ?? null
      state.user = action.payload.user ?? null
    },
    logout: (state) => {
      state.accessToken = null
      state.refreshToken = null
      state.user = null
    },
  },
})

export const { setCredentials, setAccessToken, hydrateFromStorage, logout } = slice.actions
export default slice.reducer
