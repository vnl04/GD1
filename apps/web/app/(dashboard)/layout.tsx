'use client'
import { useEffect } from 'react'
import { useRouter, usePathname } from 'next/navigation'
import Sidebar from '@/components/layout/Sidebar'
import { useAuthStore } from '@/lib/store'

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useAuthStore()
  const router = useRouter()
  const pathname = usePathname()

  // Check if accessing editor with temp card (no auth required)
  const isTempEditor = pathname?.match(/^\/editor\/temp-.+$/)

  useEffect(() => {
    if (!isAuthenticated && !isTempEditor) {
      router.push('/login')
    }
  }, [isAuthenticated, router, isTempEditor])

  if (!isAuthenticated && !isTempEditor) return null

  // For temp editor, show simplified layout without sidebar
  if (isTempEditor) {
    return (
      <div className="min-h-screen bg-muted/30 flex flex-col">
        <main className="flex-1">
          {children}
        </main>
      </div>
    )
  }

  return (
    <div className="flex min-h-screen bg-muted/30">
      <Sidebar />
      <div className="flex-1 min-w-0 flex flex-col">
        <main className="flex-1">
          {children}
        </main>
      </div>
    </div>
  )
}
