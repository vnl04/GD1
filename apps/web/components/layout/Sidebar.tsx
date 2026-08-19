'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  LayoutDashboard, FileHeart, Users, MessageSquareHeart, Gift,
  CreditCard, BarChart3, Settings, LogOut, Shield, Heart,
  BanknoteIcon, PackageOpen
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { useAuthStore } from '@/lib/store'
import { useRouter } from 'next/navigation'

const userLinks = [
  { href: '/dashboard', label: 'Tổng quan', icon: LayoutDashboard },
  { href: '/templates', label: 'Mẫu thiệp', icon: FileHeart },
  { href: '/guests', label: 'Khách mời', icon: Users },
  { href: '/wishes', label: 'Lời chúc', icon: MessageSquareHeart },
  { href: '/gifts', label: 'Quà tặng', icon: Gift },
  { href: '/analytics', label: 'Thống kê', icon: BarChart3 },
  { href: '/settings/domain', label: 'Tên miền', icon: Settings },
  { href: '/bank-account', label: 'Tài khoản ngân hàng', icon: BanknoteIcon },
  { href: '/subscription', label: 'Gói đăng ký', icon: CreditCard },
]

const adminLinks = [
  { href: '/admin', label: 'Admin Tổng quan', icon: BarChart3 },
  { href: '/admin/users', label: 'Người dùng', icon: Users },
  { href: '/admin/templates', label: 'Mẫu thiệp', icon: FileHeart },
  { href: '/admin/wishes', label: 'Lời chúc', icon: MessageSquareHeart },
  { href: '/admin/payments', label: 'Thanh toán', icon: CreditCard },
  { href: '/admin/withdrawals', label: 'Rút tiền', icon: PackageOpen },
]

export default function Sidebar() {
  const pathname = usePathname()
  const { user, logout } = useAuthStore()
  const router = useRouter()
  const isAdmin = pathname.startsWith('/admin')

  const links = isAdmin ? adminLinks : userLinks

  return (
    <aside className="w-64 min-h-screen bg-card border-r border-border flex flex-col">
      {/* Logo */}
      <div className="p-6 border-b border-border">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
            <Heart className="w-4 h-4 text-primary-foreground fill-primary-foreground" />
          </div>
          <span className="font-serif text-lg font-semibold">Thiệp Cưới</span>
        </Link>
      </div>

      {/* Mode Toggle */}
      {user?.role === 'ADMIN' && (
        <div className="px-4 pt-4">
          <div className="flex rounded-lg overflow-hidden border border-border">
            <Link
              href="/dashboard"
              className={cn(
                'flex-1 py-1.5 text-xs font-medium text-center transition-colors',
                !isAdmin ? 'bg-primary text-primary-foreground' : 'hover:bg-muted text-muted-foreground'
              )}
            >
              User
            </Link>
            <Link
              href="/admin"
              className={cn(
                'flex-1 py-1.5 text-xs font-medium text-center transition-colors',
                isAdmin ? 'bg-primary text-primary-foreground' : 'hover:bg-muted text-muted-foreground'
              )}
            >
              Admin
            </Link>
          </div>
        </div>
      )}

      {/* Nav Links */}
      <nav className="flex-1 px-3 py-4 space-y-0.5">
        {links.map(({ href, label, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            className={cn(
              'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors',
              pathname === href
                ? 'bg-primary/10 text-primary'
                : 'text-muted-foreground hover:bg-muted hover:text-foreground'
            )}
          >
            <Icon className="w-4 h-4 shrink-0" />
            {label}
          </Link>
        ))}
      </nav>

      {/* User Info & Logout */}
      <div className="p-4 border-t border-border">
        <div className="flex items-center gap-3 mb-3 px-1">
          <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
            <span className="text-primary text-xs font-semibold">
              {user?.name?.charAt(0)?.toUpperCase()}
            </span>
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-medium truncate">{user?.name}</p>
            <p className="text-xs text-muted-foreground truncate">{user?.email}</p>
          </div>
          {user?.role === 'ADMIN' && (
            <Shield className="w-4 h-4 text-primary shrink-0" />
          )}
        </div>
        <button
          onClick={() => { logout(); router.push('/') }}
          className="flex items-center gap-2 w-full px-3 py-2 rounded-lg text-sm text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition-colors"
        >
          <LogOut className="w-4 h-4" />
          Đăng xuất
        </button>
      </div>
    </aside>
  )
}
