'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { NAV_ITEMS } from './nav'
import { useAppSelector } from '@/redux/hooks'
import { selectUser } from '@/redux/selectors/auth/auth.selectors'
import { useLogoutMutation } from '@/redux/api/auth/auth.api'

type Props = { open: boolean; onClose: () => void }

export default function Sidebar({ open, onClose }: Props) {
  const pathname = usePathname()
  const user = useAppSelector(selectUser)
  const [logout] = useLogoutMutation()

  const base = "px-3 py-2 rounded-lg flex items-center gap-3 text-sm font-medium transition-all duration-200"
  const active = "bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-md"
  const idle = "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"

  return (
    <>
      {/* Backdrop for mobile */}
      <div
        aria-hidden
        onClick={onClose}
        className={`fixed inset-0 z-30 bg-black/50 lg:hidden transition-opacity ${open ? 'block' : 'hidden'}`}
      />
      <aside
        className={`fixed z-40 top-0 left-0 h-full w-72 sm:w-80
                    bg-white dark:bg-gray-900
                    border-r border-gray-200 dark:border-gray-800
                    shadow-xl
                    transform transition-transform lg:translate-x-0
                    ${open ? 'translate-x-0' : '-translate-x-full'}`}
      >
        <div className="flex h-16 items-center justify-between px-4 border-b border-gray-200 dark:border-gray-800">
          <div className="font-bold text-lg bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Blog Dashboard
          </div>
          <button 
            className="lg:hidden text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 transition-colors p-2" 
            onClick={onClose}
            aria-label="Close sidebar"
          >
            ✕
          </button>
        </div>

        <div className="p-3 sm:p-4 h-[calc(100%-4rem)] overflow-y-auto">
          <div className="mb-4 sm:mb-6 rounded-xl bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 p-3 sm:p-4 border border-blue-100 dark:border-blue-800">
            <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">Signed in as</p>
            <p className="truncate font-semibold text-gray-900 dark:text-white text-sm sm:text-base">
              {user?.username ?? user?.email}
            </p>
          </div>

          <nav className="space-y-1">
            {NAV_ITEMS.map(item => {
              const isActive = pathname === item.href || pathname?.startsWith(item.href + '/')
              const Icon = item.icon
              return (
                <Link 
                  key={item.href} 
                  href={item.href} 
                  onClick={onClose}
                  className={`${base} ${isActive ? active : idle}`}
                >
                  {Icon ? <Icon size={18} className="shrink-0" /> : <span>•</span>}
                  <span>{item.label}</span>
                </Link>
              )
            })}
          </nav>

          <button
            onClick={() => logout()}
            className="mt-4 sm:mt-6 w-full rounded-lg border border-gray-300 dark:border-gray-700 px-3 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          >
            Log out
          </button>
        </div>
      </aside>
    </>
  )
}
