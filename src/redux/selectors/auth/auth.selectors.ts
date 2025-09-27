import type { RootState } from './../../store'

export const selectAuth = (s: RootState) => s.auth
export const selectUser = (s: RootState) => s.auth.user
export const selectAccessToken = (s: RootState) => s.auth.accessToken
export const selectRefreshToken = (s: RootState) => s.auth.refreshToken
export const selectIsAuthenticated = (s: RootState) => Boolean(s.auth.accessToken && s.auth.user)
export const selectUserRole = (s: RootState) => s.auth.user?.role
export const selectUserId = (s: RootState) => s.auth.user?.id
