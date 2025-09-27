'use client'
import { useAppSelector } from '@/redux/hooks'
import { selectUser } from '@/redux/selectors/auth/auth.selectors'

export default function Topbar({ onToggle }: { onToggle: () => void }) {
  const user = useAppSelector(selectUser)
  return (
    <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b bg-white px-4">
      <button className="lg:hidden rounded-md border px-3 py-1.5" onClick={onToggle}>☰</button>
      <div className="ml-auto flex items-center gap-3">
        <div className="text-sm text-gray-600">Hi, {user?.username ?? 'there'} 👋</div>
        {/* place for avatar later */}
      </div>
    </header>
  )
}
