'use client'
import { useState } from 'react'
import RequireAuth from '@/components/auth/RequireAuth'
import Sidebar from '@/components/dashboard/Sidebar'
import Topbar from '@/components/dashboard/Topbar'

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false)
  return (
    <RequireAuth>
      <div className="min-h-screen bg-gray-50">
        <Topbar onToggle={() => setOpen(o => !o)} />
        <div className="flex">
          <Sidebar open={open} onClose={() => setOpen(false)} />
          <main className="flex-1 p-6 lg:ml-72">{children}</main>
        </div>
      </div>
    </RequireAuth>
  )
}
