'use client'
import { useEffect, useState } from 'react'
import { useRouter, usePathname } from 'next/navigation'
import { useAppSelector } from '@/redux/hooks'
import { selectIsAuthenticated } from '@/redux/selectors/auth/auth.selectors'

export default function RequireAuth({ children }: { children: React.ReactNode }) {
  const router = useRouter()
  const pathname = usePathname()
  const authed = useAppSelector(selectIsAuthenticated)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (mounted && !authed) {
      const next = encodeURIComponent(pathname || '/dashboard')
      router.replace(`/auth/login?next=${next}`)
    }
  }, [authed, pathname, router, mounted])

  if (!mounted) {
    return null
  }

  if (!authed) {
    return null
  }

  return <>{children}</>
}
