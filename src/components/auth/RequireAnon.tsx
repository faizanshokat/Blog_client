'use client'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'
import { useAppSelector } from '@/redux/hooks'
import { selectIsAuthenticated } from '@/redux/selectors/auth/auth.selectors'

export default function RequireAnon({ children }: { children: React.ReactNode }) {
  const router = useRouter()
  const authed = useAppSelector(selectIsAuthenticated)
  useEffect(() => { if (authed) router.replace('/') }, [authed, router])
  if (authed) return null
  return <>{children}</>
}
