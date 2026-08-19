'use client'
import { useEffect } from 'react'
import { useRouter, usePathname } from 'next/navigation'
import { useAuthStore } from '@/lib/store'
import Navbar from '@/components/layout/Navbar'

export default function EditorLayout({ children }: { children: React.ReactNode }) {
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

  return (
    <div className="min-h-screen bg-muted/30 flex flex-col">
      <Navbar />
      <main className="flex-1 overflow-hidden">
        {children}
      </main>
    </div>
  )
}
