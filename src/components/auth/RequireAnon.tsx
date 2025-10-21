'use client'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { useAppSelector, useAppDispatch } from '@/redux/hooks'
import { selectUser } from '@/redux/selectors/auth/auth.selectors'
import { cookies } from '@/utils/cookies'

export default function RequireAnon({ children }: { children: React.ReactNode }) {
  const router = useRouter()
  const user = useAppSelector(selectUser)
  const [isChecking, setIsChecking] = useState(true)
  const [isRedirecting, setIsRedirecting] = useState(false)

  useEffect(() => {
    // Check if truly authenticated (has both token and user)
    const hasToken = !!cookies.getAccessToken()
    const hasUser = !!user
    
    console.log('[RequireAnon] Auth check:', { hasToken, hasUser })
    
    // Only consider authenticated if BOTH token and user exist
    const isAuthenticated = hasToken && hasUser
    
    if (isAuthenticated) {
      console.log('[RequireAnon] User is authenticated, redirecting to home')
      setIsRedirecting(true)
      router.replace('/')
    } else {
      // If token exists but no user, something is wrong - clear it
      if (hasToken && !hasUser) {
        console.log('[RequireAnon] Clearing stale token')
        cookies.clearAuthTokens()
      }
      // Allow form to show
      console.log('[RequireAnon] Showing auth form')
      setIsChecking(false)
    }
  }, [user, router])

  // Show loading during initial check
  if (isChecking && !isRedirecting) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
        <div className="flex flex-col items-center space-y-4">
          <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-gray-600 dark:text-gray-400">Loading...</p>
        </div>
      </div>
    )
  }

  // Show redirecting message
  if (isRedirecting) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
        <div className="flex flex-col items-center space-y-4">
          <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-gray-600 dark:text-gray-400">Redirecting...</p>
        </div>
      </div>
    )
  }

  // Show the auth form
  return <>{children}</>
}
