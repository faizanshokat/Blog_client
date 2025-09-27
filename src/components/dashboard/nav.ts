import { type ComponentType } from 'react'
// If you installed icons: npm i lucide-react
import { Home, FileText, Bookmark, Edit3, Bell, Settings } from 'lucide-react'

export type NavItem = {
  href: string
  label: string
  icon?: ComponentType<{ size?: number; className?: string }>
  roles?: string[]                // If you want to restrict items by role
}

export const NAV_ITEMS: NavItem[] = [
  { href: '/dashboard',          label: 'Overview',     icon: Home },
  { href: '/dashboard/posts',    label: 'My Posts',     icon: FileText },
  { href: '/dashboard/bookmarks',label: 'Bookmarks',    icon: Bookmark },
  { href: '/dashboard/drafts',   label: 'Drafts',       icon: Edit3 },
  { href: '/dashboard/notifications', label: 'Notifications', icon: Bell },
  { href: '/dashboard/settings', label: 'Settings',     icon: Settings },
]
