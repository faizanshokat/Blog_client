import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import type { RootState } from '../store'
import { setAccessToken, logout } from './../slices/auth/auth.slice'

interface RefreshResponse {
  data?: {
    data?: {
      accessToken?: string
    }
  }
}

const rawBaseQuery = fetchBaseQuery({
  baseUrl: process.env.NEXT_PUBLIC_API_URL,
  credentials: 'include', // harmless; your refresh token is DB-stored, not cookie-based
  prepareHeaders: (headers, { getState }) => {
    const token = (getState() as RootState).auth.accessToken
    if (token) headers.set('authorization', `Bearer ${token}`)
    return headers
  },
})

const baseQueryWithReauth: typeof rawBaseQuery = async (args, api, extra) => {
  let result = await rawBaseQuery(args, api, extra)

  if (result.error && 'status' in result.error && result.error.status === 401) {
    const refreshToken = (api.getState() as RootState).auth.refreshToken
    if (!refreshToken) {
      api.dispatch(logout())
      return result
    }
    // try to refresh using body { refreshToken }
    const refresh = await rawBaseQuery(
      { url: '/auth/refresh', method: 'POST', body: { refreshToken } },
      api,
      extra
    )

    const newAccess = (refresh as RefreshResponse)?.data?.data?.accessToken
    if (newAccess) {
      api.dispatch(setAccessToken(newAccess))
      // retry original request with new token
      result = await rawBaseQuery(args, api, extra)
    } else {
      api.dispatch(logout())
    }
  }

  return result
}

export const baseApi = createApi({
  reducerPath: 'api',
  baseQuery: baseQueryWithReauth,
  tagTypes: ['Auth', 'User'],
  endpoints: () => ({}),
})
