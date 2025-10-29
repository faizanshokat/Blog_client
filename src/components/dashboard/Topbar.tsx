'use client'
import { useAppSelector } from '@/redux/hooks'
import { selectUser } from '@/redux/selectors/auth/auth.selectors'
import { ThemeToggle } from '@/components/ui/ThemeToggle'

export default function Topbar({ onToggle }: { onToggle: () => void }) {
  const user = useAppSelector(selectUser)
  return (
    <header className="sticky top-0 z-20 flex h-16 items-center gap-2 sm:gap-3 border-b border-gray-200 dark:border-gray-800 px-3 sm:px-4 shadow-sm backdrop-blur-sm bg-white/95 dark:bg-gray-900/95">
      <button 
        className="lg:hidden rounded-md border border-gray-300 dark:border-gray-700 px-2 sm:px-3 py-1.5 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-gray-700 dark:text-gray-300" 
        onClick={onToggle}
        aria-label="Toggle sidebar"
      >
        ☰
      </button>
      <div className="ml-auto flex items-center gap-2 sm:gap-4">
        <ThemeToggle />
        <div className="hidden sm:block text-sm font-medium text-gray-700 dark:text-gray-300">
          Hi, {user?.username ?? 'there'} 👋
        </div>
        <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-semibold text-sm flex-shrink-0">
          {user?.username?.charAt(0).toUpperCase() ?? 'U'}
        </div>
      </div>
    </header>
  )
}
