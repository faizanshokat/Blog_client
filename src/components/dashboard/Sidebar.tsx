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

  const base = "px-3 py-2 rounded-lg flex items-center gap-3 text-sm"
  const active = "bg-black text-white"
  const idle = "text-gray-700 hover:bg-gray-100"

  return (
    <>
      {/* Backdrop for mobile */}
      <div
        aria-hidden
        onClick={onClose}
        className={`fixed inset-0 z-30 bg-black/30 lg:hidden ${open ? 'block' : 'hidden'}`}
      />
      <aside
        className={`fixed z-40 top-0 left-0 h-full w-72 bg-white border-r shadow-sm
                    transform transition-transform lg:translate-x-0
                    ${open ? 'translate-x-0' : '-translate-x-full'}`}
      >
        <div className="flex h-16 items-center justify-between px-4 border-b">
          <div className="font-semibold">Blog Dashboard</div>
          <button className="lg:hidden text-gray-500" onClick={onClose}>✕</button>
        </div>

        <div className="p-4">
          <div className="mb-4 rounded-xl bg-gray-50 p-3">
            <p className="text-sm text-gray-500">Signed in as</p>
            <p className="truncate font-medium">{user?.username ?? user?.email}</p>
          </div>

          <nav className="space-y-1">
            {NAV_ITEMS.map(item => {
              const isActive = pathname === item.href || pathname?.startsWith(item.href + '/')
              const Icon = item.icon
              return (
                <Link key={item.href} href={item.href} onClick={onClose}
                  className={`${base} ${isActive ? active : idle}`}>
                  {Icon ? <Icon size={18} className="shrink-0" /> : <span>•</span>}
                  <span>{item.label}</span>
                </Link>
              )
            })}
          </nav>

          <button
            onClick={() => logout()}
            className="mt-6 w-full rounded-lg border px-3 py-2 text-sm text-gray-700 hover:bg-gray-50"
          >
            Log out
          </button>
        </div>
      </aside>
    </>
  )
}
