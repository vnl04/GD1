'use client'
import { useEffect, useState } from 'react'
import { Check, X, CheckCheck, Loader2, BanknoteIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Skeleton } from '@/components/ui/skeleton'
import { toast } from 'sonner'
import { adminApi } from '@/lib/api'
import { format } from 'date-fns'
import { vi } from 'date-fns/locale'

interface Withdrawal {
  id: string
  amount: number
  status: 'pending' | 'approved' | 'rejected' | 'completed'
  bankAccountId?: string
  userName?: string
  userEmail?: string
  createdAt: string
}

const statusBadge = (status: string) => {
  if (status === 'completed') return <Badge className="bg-green-100 text-green-700 text-xs">Hoàn thành</Badge>
  if (status === 'approved') return <Badge className="bg-blue-100 text-blue-700 text-xs">Đã duyệt</Badge>
  if (status === 'rejected') return <Badge variant="destructive" className="text-xs">Từ chối</Badge>
  return <Badge variant="outline" className="text-xs text-amber-600 border-amber-300">Chờ duyệt</Badge>
}

export default function AdminWithdrawalsPage() {
  const [withdrawals, setWithdrawals] = useState<Withdrawal[]>([])
  const [loading, setLoading] = useState(true)
  const [actionLoading, setActionLoading] = useState<string | null>(null)

  useEffect(() => {
    const load = async () => {
      try {
        const res = await adminApi.getWithdrawals()
        setWithdrawals(res.data?.data || res.data || [])
      } catch {
        toast.error('Không thể tải yêu cầu rút tiền')
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  const handleAction = async (id: string, action: 'approve' | 'reject' | 'complete') => {
    setActionLoading(id + '_' + action)
    try {
      if (action === 'approve') await adminApi.approveWithdrawal(id)
      else if (action === 'reject') await adminApi.rejectWithdrawal(id)
      else await adminApi.completeWithdrawal(id)

      const newStatus = action === 'approve' ? 'approved' : action === 'reject' ? 'rejected' : 'completed'
      setWithdrawals((prev) =>
        prev.map((w) => w.id === id ? { ...w, status: newStatus as Withdrawal['status'] } : w)
      )
      toast.success(
        action === 'approve' ? 'Đã duyệt yêu cầu' :
        action === 'reject' ? 'Đã từ chối yêu cầu' :
        'Đã hoàn thành rút tiền'
      )
    } catch {
      toast.error('Không thể thực hiện hành động')
    } finally {
      setActionLoading(null)
    }
  }

  const formatAmount = (amount: number) =>
    new Intl.NumberFormat('vi-VN').format(amount) + 'đ'

  const pending = withdrawals.filter((w) => w.status === 'pending')
  const totalPending = pending.reduce((sum, w) => sum + w.amount, 0)

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-serif font-bold">Quản lý rút tiền</h1>
        <p className="text-muted-foreground mt-1">
          {pending.length} yêu cầu chờ xử lý — {formatAmount(totalPending)} tổng cộng
        </p>
      </div>

      <div className="space-y-3">
        {loading ? (
          [...Array(4)].map((_, i) => <Skeleton key={i} className="h-24 w-full rounded-xl" />)
        ) : withdrawals.length === 0 ? (
          <div className="text-center py-16 bg-card rounded-xl border border-dashed border-border">
            <BanknoteIcon className="w-12 h-12 text-muted-foreground/20 mx-auto mb-3" />
            <p className="text-muted-foreground">Không có yêu cầu rút tiền</p>
          </div>
        ) : (
          withdrawals.map((w) => (
            <div key={w.id} className="bg-card rounded-xl border border-border p-5">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-semibold text-foreground">{formatAmount(w.amount)}</span>
                    {statusBadge(w.status)}
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {w.userName || 'N/A'}
                    {w.userEmail && <span className="ml-1">({w.userEmail})</span>}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {format(new Date(w.createdAt), 'dd/MM/yyyy HH:mm', { locale: vi })}
                  </p>
                </div>
                <div className="flex gap-2 shrink-0">
                  {w.status === 'pending' && (
                    <>
                      <Button
                        size="sm"
                        className="bg-green-600 hover:bg-green-700 text-white h-8 px-3 text-xs"
                        onClick={() => handleAction(w.id, 'approve')}
                        disabled={!!actionLoading}
                      >
                        {actionLoading === w.id + '_approve' ? (
                          <Loader2 className="w-3 h-3 animate-spin" />
                        ) : (
                          <><Check className="w-3 h-3 mr-1" />Duyệt</>
                        )}
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        className="h-8 px-3 text-xs text-destructive hover:text-destructive hover:bg-destructive/10"
                        onClick={() => handleAction(w.id, 'reject')}
                        disabled={!!actionLoading}
                      >
                        {actionLoading === w.id + '_reject' ? (
                          <Loader2 className="w-3 h-3 animate-spin" />
                        ) : (
                          <><X className="w-3 h-3 mr-1" />Từ chối</>
                        )}
                      </Button>
                    </>
                  )}
                  {w.status === 'approved' && (
                    <Button
                      size="sm"
                      className="h-8 px-3 text-xs"
                      onClick={() => handleAction(w.id, 'complete')}
                      disabled={!!actionLoading}
                    >
                      {actionLoading === w.id + '_complete' ? (
                        <Loader2 className="w-3 h-3 animate-spin" />
                      ) : (
                        <><CheckCheck className="w-3 h-3 mr-1" />Hoàn thành</>
                      )}
                    </Button>
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
