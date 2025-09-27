import { createListenerMiddleware, isAnyOf } from '@reduxjs/toolkit'
import { logout, setAccessToken, setCredentials } from './../slices/auth/auth.slice'
import { safeLocalStorage } from './../../utils/safeLocalStorage'
import type { RootState } from '../store'

const KEY = 'auth' // one key keeps it simple

export const listenerMiddleware = createListenerMiddleware<RootState>()

listenerMiddleware.startListening({
  matcher: isAnyOf(setCredentials, setAccessToken, logout),
  effect: async (action, api) => {
    const state = api.getState()
    if (logout.match(action)) {
      safeLocalStorage.remove(KEY)
      return
    }
    const payload = {
      accessToken: state.auth.accessToken,
      refreshToken: state.auth.refreshToken,
      user: state.auth.user,
    }
    safeLocalStorage.set(KEY, JSON.stringify(payload))
  },
})
