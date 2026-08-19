'use client'
import { useEffect, useState } from 'react'
import { Gift, TrendingUp, Loader2 } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Skeleton } from '@/components/ui/skeleton'
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from '@/components/ui/select'
import { toast } from 'sonner'
import { useCardsStore } from '@/lib/store'
import { giftsApi } from '@/lib/api'
import { format } from 'date-fns'
import { vi } from 'date-fns/locale'

interface GiftRecord {
  id: string
  amount: number
  currency: string
  paymentMethod: string
  senderName?: string
  senderEmail?: string
  message?: string
  createdAt: string
}

export default function GiftsPage() {
  const { cards, fetchCards } = useCardsStore()
  const [selectedCardId, setSelectedCardId] = useState('')
  const [gifts, setGifts] = useState<GiftRecord[]>([])
  const [total, setTotal] = useState(0)
  const [loading, setLoading] = useState(false)

  useEffect(() => { fetchCards() }, [fetchCards])
  useEffect(() => {
    if (cards.length > 0 && !selectedCardId) setSelectedCardId(cards[0].id)
  }, [cards, selectedCardId])

  useEffect(() => {
    if (!selectedCardId) return
    const fetch = async () => {
      setLoading(true)
      try {
        const [giftsRes, totalRes] = await Promise.all([
          giftsApi.getAll(selectedCardId),
          giftsApi.getTotal(selectedCardId),
        ])
        setGifts(giftsRes.data?.data || giftsRes.data || [])
        setTotal(totalRes.data?.total || 0)
      } catch {
        setGifts([])
      } finally {
        setLoading(false)
      }
    }
    fetch()
  }, [selectedCardId])

  const formatCurrency = (amount: number) =>
    new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount)

  const PAYMENT_LABELS: Record<string, string> = {
    vnpay: 'VNPay', momo: 'MoMo', bank_transfer: 'Chuyển khoản', cash: 'Tiền mặt',
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-serif font-bold">Theo dõi quà tặng</h1>
        <p className="text-muted-foreground text-sm mt-1">Tổng hợp quà tặng từ khách mời</p>
      </div>

      {cards.length > 1 && (
        <Select value={selectedCardId} onValueChange={setSelectedCardId}>
          <SelectTrigger className="w-full sm:w-64">
            <SelectValue placeholder="Chọn thiệp cưới" />
          </SelectTrigger>
          <SelectContent>
            {cards.map((c) => (
              <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      )}

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-card rounded-xl border border-border p-5 md:col-span-1">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-primary" />
            </div>
            <span className="text-sm text-muted-foreground">Tổng quà tặng</span>
          </div>
          <p className="text-3xl font-bold text-primary">{formatCurrency(total)}</p>
        </div>
        <div className="bg-card rounded-xl border border-border p-5">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center">
              <Gift className="w-5 h-5 text-blue-500" />
            </div>
            <span className="text-sm text-muted-foreground">Số lượt tặng</span>
          </div>
          <p className="text-3xl font-bold text-foreground">{gifts.length}</p>
        </div>
        <div className="bg-card rounded-xl border border-border p-5">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-xl bg-amber-50 flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-amber-500" />
            </div>
            <span className="text-sm text-muted-foreground">Trung bình/lượt</span>
          </div>
          <p className="text-3xl font-bold text-foreground">
            {gifts.length > 0 ? formatCurrency(total / gifts.length) : '—'}
          </p>
        </div>
      </div>

      {/* Table */}
      <div className="bg-card rounded-xl border border-border overflow-hidden">
        <div className="px-5 py-4 border-b border-border">
          <h2 className="font-semibold">Lịch sử quà tặng</h2>
        </div>
        {loading ? (
          <div className="p-4 space-y-3">
            {[...Array(5)].map((_, i) => <Skeleton key={i} className="h-14 w-full" />)}
          </div>
        ) : gifts.length === 0 ? (
          <div className="text-center py-16">
            <Gift className="w-12 h-12 text-muted-foreground/20 mx-auto mb-4" />
            <p className="text-muted-foreground">Chưa có quà tặng nào.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-muted/50 border-b border-border">
                <tr>
                  <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground">Người gửi</th>
                  <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground">Số tiền</th>
                  <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground">Phương thức</th>
                  <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground">Lời nhắn</th>
                  <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground">Thời gian</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {gifts.map((gift) => (
                  <tr key={gift.id} className="hover:bg-muted/20 transition-colors">
                    <td className="px-4 py-3">
                      <p className="text-sm font-medium">{gift.senderName || 'Ẩn danh'}</p>
                      {gift.senderEmail && (
                        <p className="text-xs text-muted-foreground">{gift.senderEmail}</p>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      <span className="text-sm font-semibold text-primary">
                        {formatCurrency(gift.amount)}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <Badge variant="secondary" className="text-xs">
                        {PAYMENT_LABELS[gift.paymentMethod] || gift.paymentMethod}
                      </Badge>
                    </td>
                    <td className="px-4 py-3">
                      <p className="text-sm text-muted-foreground truncate max-w-[200px]">
                        {gift.message || '—'}
                      </p>
                    </td>
                    <td className="px-4 py-3 text-xs text-muted-foreground">
                      {format(new Date(gift.createdAt), 'dd/MM/yyyy HH:mm', { locale: vi })}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}
