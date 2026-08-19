'use client'
import { useEffect, useState } from 'react'
import { Check, X, Loader2, MessageCircleHeart } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Skeleton } from '@/components/ui/skeleton'
import { toast } from 'sonner'
import { adminApi } from '@/lib/api'
import { format } from 'date-fns'
import { vi } from 'date-fns/locale'

interface AdminWish {
  id: string
  content: string
  guestName?: string
  guestEmail?: string
  cardId: string
  status: 'pending' | 'approved' | 'rejected'
  createdAt: string
}

export default function AdminWishesPage() {
  const [wishes, setWishes] = useState<AdminWish[]>([])
  const [loading, setLoading] = useState(true)
  const [actionLoading, setActionLoading] = useState<string | null>(null)

  useEffect(() => {
    const load = async () => {
      try {
        const res = await adminApi.getWishes()
        setWishes(res.data?.data || res.data || [])
      } catch {
        toast.error('Không thể tải danh sách lời chúc')
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  const handleApprove = async (id: string) => {
    setActionLoading(id + '_approve')
    try {
      await adminApi.approveWish(id)
      setWishes((prev) => prev.map((w) => w.id === id ? { ...w, status: 'approved' } : w))
      toast.success('Đã duyệt lời chúc')
    } catch {
      toast.error('Không thể duyệt lời chúc')
    } finally {
      setActionLoading(null)
    }
  }

  const handleReject = async (id: string) => {
    setActionLoading(id + '_reject')
    try {
      await adminApi.rejectWish(id)
      setWishes((prev) => prev.map((w) => w.id === id ? { ...w, status: 'rejected' } : w))
      toast.success('Đã từ chối lời chúc')
    } catch {
      toast.error('Không thể từ chối lời chúc')
    } finally {
      setActionLoading(null)
    }
  }

  const statusBadge = (status: string) => {
    if (status === 'approved') return <Badge className="bg-green-100 text-green-700 text-xs">Đã duyệt</Badge>
    if (status === 'rejected') return <Badge variant="destructive" className="text-xs">Từ chối</Badge>
    return <Badge variant="outline" className="text-xs text-amber-600 border-amber-300">Chờ duyệt</Badge>
  }

  const pending = wishes.filter((w) => w.status === 'pending')

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-serif font-bold">Kiểm duyệt lời chúc</h1>
        <p className="text-muted-foreground mt-1">{pending.length} lời chúc chờ duyệt</p>
      </div>

      <div className="space-y-3">
        {loading ? (
          [...Array(4)].map((_, i) => <Skeleton key={i} className="h-28 w-full rounded-xl" />)
        ) : wishes.length === 0 ? (
          <div className="text-center py-16 bg-card rounded-xl border border-dashed border-border">
            <MessageCircleHeart className="w-12 h-12 text-muted-foreground/20 mx-auto mb-3" />
            <p className="text-muted-foreground">Không có lời chúc nào cần duyệt</p>
          </div>
        ) : (
          wishes.map((wish) => (
            <div key={wish.id} className="bg-card rounded-xl border border-border p-5">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="font-medium text-sm">{wish.guestName || 'Ẩn danh'}</span>
                    {wish.guestEmail && (
                      <span className="text-xs text-muted-foreground">({wish.guestEmail})</span>
                    )}
                    {statusBadge(wish.status)}
                  </div>
                  <p className="text-sm text-foreground leading-relaxed italic mb-2">
                    &ldquo;{wish.content}&rdquo;
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {format(new Date(wish.createdAt), 'dd/MM/yyyy HH:mm', { locale: vi })}
                  </p>
                </div>
                {wish.status === 'pending' && (
                  <div className="flex gap-2 shrink-0">
                    <Button
                      size="sm"
                      className="bg-green-600 hover:bg-green-700 text-white h-8 px-3"
                      onClick={() => handleApprove(wish.id)}
                      disabled={!!actionLoading}
                    >
                      {actionLoading === wish.id + '_approve' ? (
                        <Loader2 className="w-3 h-3 animate-spin" />
                      ) : (
                        <Check className="w-3 h-3" />
                      )}
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      className="h-8 px-3 text-destructive hover:text-destructive hover:bg-destructive/10"
                      onClick={() => handleReject(wish.id)}
                      disabled={!!actionLoading}
                    >
                      {actionLoading === wish.id + '_reject' ? (
                        <Loader2 className="w-3 h-3 animate-spin" />
                      ) : (
                        <X className="w-3 h-3" />
                      )}
                    </Button>
                  </div>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
