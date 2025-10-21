'use client'
import { useAppSelector } from '@/redux/hooks'
import { selectUser } from '@/redux/selectors/auth/auth.selectors'
import { ThemeToggle } from '@/components/ui/ThemeToggle'

export default function Topbar({ onToggle }: { onToggle: () => void }) {
  const user = useAppSelector(selectUser)
  return (
    <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b border-gray-200 px-4 shadow-sm backdrop-blur-sm bg-white/95">
      <button 
        className="lg:hidden rounded-md border border-gray-300 px-3 py-1.5 hover:bg-gray-100 transition-colors text-gray-700" 
        onClick={onToggle}
        aria-label="Toggle sidebar"
      >
        ☰
      </button>
      <div className="ml-auto flex items-center gap-4">
        <ThemeToggle />
        <div className="text-sm font-medium text-gray-700">
          Hi, {user?.username ?? 'there'} 👋
        </div>
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-semibold text-sm">
          {user?.username?.charAt(0).toUpperCase() ?? 'U'}
        </div>
      </div>
    </header>
  )
}
