'use client'
import { useEffect } from 'react'
import { useRouter, usePathname } from 'next/navigation'
import { useAppSelector } from '@/redux/hooks'
import { selectIsAuthenticated } from '@/redux/selectors/auth/auth.selectors'

export default function RequireAuth({ children }: { children: React.ReactNode }) {
  const router = useRouter()
  const pathname = usePathname()
  const authed = useAppSelector(selectIsAuthenticated)

  useEffect(() => {
    if (!authed) {
      const next = encodeURIComponent(pathname || '/dashboard')
      router.replace(`/auth/login?next=${next}`)
    }
  }, [authed, pathname, router])

  if (!authed) return null
  return <>{children}</>
}
