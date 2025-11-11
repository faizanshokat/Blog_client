'use client'
import { useRef } from 'react'
import { Provider } from 'react-redux'
import { store } from '@/redux/store'
import { hydrateFromStorage } from '@/redux/slices/auth/auth.slice'
import { safeLocalStorage } from '@/utils/safeLocalStorage'

export default function ReduxProvider({ children }: { children: React.ReactNode }) {
  const initialized = useRef(false)

  // Hydrate immediately before rendering
  if (!initialized.current) {
    initialized.current = true
    
    const savedAuth = safeLocalStorage.get('auth')
    if (savedAuth) {
      try {
        const parsed = JSON.parse(savedAuth)
        if (parsed.user) {
          store.dispatch(hydrateFromStorage({ user: parsed.user }))
        }
      } catch (error) {
        console.error('Failed to hydrate auth state:', error)
        safeLocalStorage.remove('auth')
      }
    }
  }

  return <Provider store={store}>{children}</Provider>
}
