'use client'
import { useEffect, useState } from 'react'
import { useRouter, usePathname } from 'next/navigation'
import { useAppSelector } from '@/redux/hooks'
import { selectIsAuthenticated } from '@/redux/selectors/auth/auth.selectors'

export default function RequireAuth({ children }: { children: React.ReactNode }) {
  const router = useRouter()
  const pathname = usePathname()
  const authed = useAppSelector(selectIsAuthenticated)
  const [isRedirecting, setIsRedirecting] = useState(false)

  useEffect(() => {
    if (!authed) {
      setIsRedirecting(true)
      const next = encodeURIComponent(pathname || '/dashboard')
      router.replace(`/auth/login?next=${next}`)
    }
  }, [authed, pathname, router])

  if (!authed || isRedirecting) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
        <div className="flex flex-col items-center space-y-4">
          <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-gray-600 dark:text-gray-400">Loading...</p>
        </div>
      </div>
    )
  }

  return <>{children}</>
}
