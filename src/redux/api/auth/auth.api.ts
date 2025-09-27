import { baseApi } from '../baseApi'
import type {
  ApiEnvelope,
  ForgotPasswordDto,
  LoginData,
  LoginDto,
  RefreshData,
  RefreshTokenDto,
  RegisterDto,
  ResetPasswordDto,
  User,
} from '../../types/auth/auth'
import { setCredentials, logout } from './../../slices/auth/auth.slice'

export const authApi = baseApi.injectEndpoints({
  endpoints: (b) => ({
    register: b.mutation<ApiEnvelope<User>, RegisterDto>({
      query: (body) => ({ url: '/auth/register', method: 'POST', body }),
      async onQueryStarted(_, { queryFulfilled, dispatch }) {
        try {
          const { data } = await queryFulfilled
          // Optional: auto-login after register only if backend returns tokens (yours returns only user)
          // We just keep user in state if you want:
          if (data.user) {
            dispatch(setCredentials({ accessToken: '', refreshToken: '', user: data.user }))
          }
        } catch {}
      },
    }),

    login: b.mutation<ApiEnvelope<LoginData>, LoginDto>({
      query: (body) => ({ url: '/auth/login', method: 'POST', body }),
      async onQueryStarted(_, { queryFulfilled, dispatch }) {
        try {
          const { data } = await queryFulfilled
          const payload = data.data
          if (payload) {
            dispatch(setCredentials({
              accessToken: payload.accessToken,
              refreshToken: payload.refreshToken,
              user: payload.user,
            }))
          }
        } catch {}
      },
      invalidatesTags: ['Auth', 'User'],
    }),

    refresh: b.mutation<ApiEnvelope<RefreshData>, RefreshTokenDto>({
      query: (body) => ({ url: '/auth/refresh', method: 'POST', body }),
      async onQueryStarted(_, { queryFulfilled, dispatch }) {
        try {
          const { data } = await queryFulfilled
          const access = data.data?.accessToken ?? null
          if (access) dispatch(setCredentials({ accessToken: access }))
          else dispatch(logout())
        } catch { dispatch(logout()) }
      },
    }),

    logout: b.mutation<ApiEnvelope<{ ok: true }>, void>({
      query: () => ({ url: '/auth/logout', method: 'POST', body: {} }),
      async onQueryStarted(_, { queryFulfilled, dispatch }) {
        try { await queryFulfilled } finally { dispatch(logout()) }
      },
      invalidatesTags: ['Auth', 'User'],
    }),

    forgotPassword: b.mutation<ApiEnvelope<unknown>, ForgotPasswordDto>({
      query: (body) => ({ url: '/auth/forgot-password', method: 'POST', body }),
    }),

    resetPassword: b.mutation<ApiEnvelope<unknown>, ResetPasswordDto>({
      query: (body) => ({ url: '/auth/reset-password', method: 'POST', body }),
    }),
  }),
  overrideExisting: false,
})

export const {
  useRegisterMutation,
  useLoginMutation,
  useRefreshMutation,
  useLogoutMutation,
  useForgotPasswordMutation,
  useResetPasswordMutation,
} = authApi
