'use client'
import { useEffect, useState } from 'react'
import { Users, FileHeart, CreditCard, TrendingUp, MessageCircle, Gift, Loader2, ArrowUpRight } from 'lucide-react'
import { adminApi } from '@/lib/api'
import { Skeleton } from '@/components/ui/skeleton'
import Link from 'next/link'

interface DashboardStats {
  totalUsers?: number
  totalCards?: number
  totalPayments?: number
  totalRevenue?: number
  totalWishes?: number
  totalGifts?: number
  activeUsers?: number
  publishedCards?: number
}

const statConfigs = [
  { key: 'totalUsers', label: 'Tổng người dùng', icon: Users, color: 'text-blue-500', bg: 'bg-blue-50', link: '/admin/users' },
  { key: 'totalCards', label: 'Tổng thiệp cưới', icon: FileHeart, color: 'text-primary', bg: 'bg-primary/10', link: null },
  { key: 'totalPayments', label: 'Tổng giao dịch', icon: CreditCard, color: 'text-green-500', bg: 'bg-green-50', link: '/admin/payments' },
  { key: 'totalRevenue', label: 'Doanh thu (VND)', icon: TrendingUp, color: 'text-amber-500', bg: 'bg-amber-50', link: null },
  { key: 'totalWishes', label: 'Lời chúc chờ duyệt', icon: MessageCircle, color: 'text-violet-500', bg: 'bg-violet-50', link: '/admin/wishes' },
  { key: 'totalGifts', label: 'Quà tặng', icon: Gift, color: 'text-rose-500', bg: 'bg-rose-50', link: null },
]

export default function AdminDashboardPage() {
  const [stats, setStats] = useState<DashboardStats>({})
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const load = async () => {
      try {
        const res = await adminApi.getDashboard()
        setStats(res.data?.data || res.data || {})
      } catch {
        // Use empty stats on error
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  const formatValue = (key: string, value: unknown) => {
    if (value === undefined || value === null) return '—'
    if (key === 'totalRevenue') {
      return new Intl.NumberFormat('vi-VN').format(Number(value)) + 'đ'
    }
    return String(value)
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-serif font-bold text-foreground">Admin Dashboard</h1>
        <p className="text-muted-foreground mt-1">Tổng quan nền tảng Wedding Card</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
        {statConfigs.map(({ key, label, icon: Icon, color, bg, link }) => (
          <div key={key} className="bg-card rounded-xl border border-border p-5 hover:shadow-sm transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <div className={`w-10 h-10 rounded-lg ${bg} flex items-center justify-center`}>
                <Icon className={`w-5 h-5 ${color}`} />
              </div>
              {link && (
                <Link href={link} className="text-muted-foreground hover:text-primary transition-colors">
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              )}
            </div>
            {loading ? (
              <Skeleton className="h-7 w-20 mb-1" />
            ) : (
              <p className="text-2xl font-bold text-foreground mb-1">
                {formatValue(key, stats[key as keyof DashboardStats])}
              </p>
            )}
            <p className="text-sm text-muted-foreground">{label}</p>
          </div>
        ))}
      </div>

      {/* Quick Links */}
      <div>
        <h2 className="text-lg font-semibold mb-4">Quản lý nhanh</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { href: '/admin/users', label: 'Người dùng', desc: 'Xem & quản lý tài khoản', icon: Users },
            { href: '/admin/templates', label: 'Mẫu thiệp', desc: 'Duyệt mẫu thiệp mới', icon: FileHeart },
            { href: '/admin/wishes', label: 'Lời chúc', desc: 'Kiểm duyệt nội dung', icon: MessageCircle },
            { href: '/admin/payments', label: 'Thanh toán', desc: 'Lịch sử giao dịch', icon: CreditCard },
          ].map(({ href, label, desc, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className="bg-card rounded-xl border border-border p-4 hover:shadow-md hover:border-primary/30 transition-all group"
            >
              <Icon className="w-5 h-5 text-primary mb-3" />
              <p className="font-semibold text-sm text-foreground group-hover:text-primary transition-colors">{label}</p>
              <p className="text-xs text-muted-foreground mt-0.5">{desc}</p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
