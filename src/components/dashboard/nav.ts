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
  { href: '/manage-posts',       label: 'My Posts',     icon: FileText },
  { href: '/bookmarks',          label: 'Bookmarks',    icon: Bookmark },
  { href: '/drafts',             label: 'Drafts',       icon: Edit3 },
  { href: '/notifications',      label: 'Notifications', icon: Bell },
  { href: '/settings',           label: 'Settings',     icon: Settings },
]
