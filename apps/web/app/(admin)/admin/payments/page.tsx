'use client'
import { useEffect, useState } from 'react'
import { CreditCard, Loader2, TrendingUp } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Skeleton } from '@/components/ui/skeleton'
import { toast } from 'sonner'
import { adminApi } from '@/lib/api'
import { format } from 'date-fns'
import { vi } from 'date-fns/locale'

interface Payment {
  id: string
  amount: number
  currency?: string
  provider: string
  status: string
  userId?: string
  userName?: string
  createdAt: string
}

const statusBadge = (status: string) => {
  if (status === 'completed' || status === 'success') return <Badge className="bg-green-100 text-green-700 text-xs">Thành công</Badge>
  if (status === 'failed' || status === 'error') return <Badge variant="destructive" className="text-xs">Thất bại</Badge>
  return <Badge variant="outline" className="text-xs text-amber-600 border-amber-300">Đang xử lý</Badge>
}

export default function AdminPaymentsPage() {
  const [payments, setPayments] = useState<Payment[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const load = async () => {
      try {
        const res = await adminApi.getPayments()
        setPayments(res.data?.data || res.data || [])
      } catch {
        toast.error('Không thể tải lịch sử thanh toán')
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  const totalRevenue = payments
    .filter((p) => p.status === 'completed' || p.status === 'success')
    .reduce((sum, p) => sum + p.amount, 0)

  const formatAmount = (amount: number) =>
    new Intl.NumberFormat('vi-VN').format(amount) + 'đ'

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-serif font-bold">Lịch sử thanh toán</h1>
        <p className="text-muted-foreground mt-1">{payments.length} giao dịch</p>
      </div>

      {/* Revenue summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-card rounded-xl border border-border p-5">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-9 h-9 rounded-lg bg-green-50 flex items-center justify-center">
              <TrendingUp className="w-4 h-4 text-green-500" />
            </div>
            <span className="text-sm text-muted-foreground">Tổng doanh thu</span>
          </div>
          <p className="text-2xl font-bold text-foreground">{formatAmount(totalRevenue)}</p>
        </div>
        <div className="bg-card rounded-xl border border-border p-5">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-9 h-9 rounded-lg bg-blue-50 flex items-center justify-center">
              <CreditCard className="w-4 h-4 text-blue-500" />
            </div>
            <span className="text-sm text-muted-foreground">Tổng giao dịch</span>
          </div>
          <p className="text-2xl font-bold text-foreground">{payments.length}</p>
        </div>
        <div className="bg-card rounded-xl border border-border p-5">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-9 h-9 rounded-lg bg-green-50 flex items-center justify-center">
              <CreditCard className="w-4 h-4 text-green-500" />
            </div>
            <span className="text-sm text-muted-foreground">Giao dịch thành công</span>
          </div>
          <p className="text-2xl font-bold text-foreground">
            {payments.filter((p) => p.status === 'completed' || p.status === 'success').length}
          </p>
        </div>
      </div>

      <div className="bg-card rounded-xl border border-border overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border bg-muted/40">
              <th className="text-left px-4 py-3 font-medium text-muted-foreground">Người dùng</th>
              <th className="text-left px-4 py-3 font-medium text-muted-foreground">Số tiền</th>
              <th className="text-left px-4 py-3 font-medium text-muted-foreground hidden md:table-cell">Phương thức</th>
              <th className="text-left px-4 py-3 font-medium text-muted-foreground hidden lg:table-cell">Ngày</th>
              <th className="text-left px-4 py-3 font-medium text-muted-foreground">Trạng thái</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              [...Array(5)].map((_, i) => (
                <tr key={i} className="border-b border-border last:border-0">
                  <td className="px-4 py-3"><Skeleton className="h-4 w-32" /></td>
                  <td className="px-4 py-3"><Skeleton className="h-4 w-20" /></td>
                  <td className="px-4 py-3 hidden md:table-cell"><Skeleton className="h-4 w-16" /></td>
                  <td className="px-4 py-3 hidden lg:table-cell"><Skeleton className="h-4 w-24" /></td>
                  <td className="px-4 py-3"><Skeleton className="h-5 w-20" /></td>
                </tr>
              ))
            ) : payments.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-4 py-12 text-center text-muted-foreground">
                  <CreditCard className="w-8 h-8 mx-auto mb-2 opacity-20" />
                  Chưa có giao dịch nào
                </td>
              </tr>
            ) : (
              payments.map((p) => (
                <tr key={p.id} className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors">
                  <td className="px-4 py-3">
                    <p className="font-medium text-foreground">{p.userName || 'N/A'}</p>
                    <p className="text-xs text-muted-foreground">{p.id.substring(0, 8)}...</p>
                  </td>
                  <td className="px-4 py-3 font-semibold text-foreground">
                    {formatAmount(p.amount)}
                  </td>
                  <td className="px-4 py-3 hidden md:table-cell text-muted-foreground capitalize">
                    {p.provider}
                  </td>
                  <td className="px-4 py-3 hidden lg:table-cell text-muted-foreground text-xs">
                    {format(new Date(p.createdAt), 'dd/MM/yyyy HH:mm', { locale: vi })}
                  </td>
                  <td className="px-4 py-3">{statusBadge(p.status)}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
