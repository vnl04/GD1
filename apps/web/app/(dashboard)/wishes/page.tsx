'use client'
import { useEffect, useState } from 'react'
import { Heart, Search, CheckCircle2, EyeOff, Loader2, MessageSquareHeart } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Skeleton } from '@/components/ui/skeleton'
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from '@/components/ui/select'
import { toast } from 'sonner'
import { useCardsStore } from '@/lib/store'
import { wishesApi } from '@/lib/api'
import { format } from 'date-fns'
import { vi } from 'date-fns/locale'

interface Wish {
  id: string
  content: string
  guestName?: string
  guestEmail?: string
  status: 'pending' | 'approved' | 'hidden'
  createdAt: string
}

export default function WishesPage() {
  const { cards, fetchCards } = useCardsStore()
  const [selectedCardId, setSelectedCardId] = useState('')
  const [wishes, setWishes] = useState<Wish[]>([])
  const [loading, setLoading] = useState(false)
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('all')

  useEffect(() => { fetchCards() }, [fetchCards])
  useEffect(() => {
    if (cards.length > 0 && !selectedCardId) setSelectedCardId(cards[0].id)
  }, [cards, selectedCardId])

  useEffect(() => {
    if (!selectedCardId) return
    const fetchWishes = async () => {
      setLoading(true)
      try {
        const res = await wishesApi.getAll(selectedCardId)
        setWishes(res.data?.data || res.data || [])
      } catch {
        setWishes([])
      } finally {
        setLoading(false)
      }
    }
    fetchWishes()
  }, [selectedCardId])

  const handleApprove = async (id: string) => {
    try {
      await wishesApi.approve(id)
      setWishes((prev) => prev.map((w) => w.id === id ? { ...w, status: 'approved' } : w))
      toast.success('Đã duyệt lời chúc')
    } catch {
      toast.error('Không thể duyệt lời chúc')
    }
  }

  const handleHide = async (id: string) => {
    try {
      await wishesApi.hide(id)
      setWishes((prev) => prev.map((w) => w.id === id ? { ...w, status: 'hidden' } : w))
      toast.success('Đã ẩn lời chúc')
    } catch {
      toast.error('Không thể ẩn lời chúc')
    }
  }

  const filtered = wishes.filter((w) => {
    const matchSearch = w.content.toLowerCase().includes(search.toLowerCase()) ||
      w.guestName?.toLowerCase().includes(search.toLowerCase())
    const matchFilter = filter === 'all' || w.status === filter
    return matchSearch && matchFilter
  })

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-serif font-bold">Lời chúc mừng</h1>
          <p className="text-muted-foreground text-sm mt-1">Duyệt và quản lý lời chúc từ khách mời</p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: 'Tổng lời chúc', value: wishes.length, color: 'text-primary' },
          { label: 'Đã duyệt', value: wishes.filter(w => w.status === 'approved').length, color: 'text-green-500' },
          { label: 'Chờ duyệt', value: wishes.filter(w => w.status === 'pending').length, color: 'text-yellow-500' },
        ].map(({ label, value, color }) => (
          <div key={label} className="bg-card rounded-xl border border-border p-4 text-center">
            <p className={`text-2xl font-bold ${color}`}>{value}</p>
            <p className="text-xs text-muted-foreground mt-1">{label}</p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        {cards.length > 1 && (
          <Select value={selectedCardId} onValueChange={setSelectedCardId}>
            <SelectTrigger className="w-full sm:w-52">
              <SelectValue placeholder="Chọn thiệp" />
            </SelectTrigger>
            <SelectContent>
              {cards.map((c) => (
                <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        )}
        <Select value={filter} onValueChange={setFilter}>
          <SelectTrigger className="w-full sm:w-40">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Tất cả</SelectItem>
            <SelectItem value="pending">Chờ duyệt</SelectItem>
            <SelectItem value="approved">Đã duyệt</SelectItem>
            <SelectItem value="hidden">Đã ẩn</SelectItem>
          </SelectContent>
        </Select>
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Tìm kiếm lời chúc..."
            className="pl-9"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {/* Wishes List */}
      {loading ? (
        <div className="space-y-3">
          {[...Array(4)].map((_, i) => <Skeleton key={i} className="h-28 w-full rounded-xl" />)}
        </div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-16 bg-card rounded-xl border border-border">
          <MessageSquareHeart className="w-12 h-12 text-muted-foreground/20 mx-auto mb-4" />
          <p className="text-muted-foreground">
            {wishes.length === 0 ? 'Chưa có lời chúc nào.' : 'Không tìm thấy lời chúc phù hợp.'}
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((wish) => (
            <div key={wish.id} className="bg-card rounded-xl border border-border p-5">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                      <Heart className="w-4 h-4 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm font-medium">{wish.guestName || 'Khách ẩn danh'}</p>
                      {wish.guestEmail && (
                        <p className="text-xs text-muted-foreground">{wish.guestEmail}</p>
                      )}
                    </div>
                    <Badge
                      variant="secondary"
                      className={`ml-auto text-xs ${
                        wish.status === 'approved' ? 'bg-green-100 text-green-700' :
                        wish.status === 'hidden' ? 'bg-red-100 text-red-700' :
                        'bg-yellow-100 text-yellow-700'
                      }`}
                    >
                      {wish.status === 'approved' ? 'Đã duyệt' :
                       wish.status === 'hidden' ? 'Đã ẩn' : 'Chờ duyệt'}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed pl-10">&ldquo;{wish.content}&rdquo;</p>
                  <p className="text-xs text-muted-foreground mt-2 pl-10">
                    {format(new Date(wish.createdAt), 'dd/MM/yyyy HH:mm', { locale: vi })}
                  </p>
                </div>
              </div>
              {wish.status !== 'hidden' && (
                <div className="flex gap-2 mt-3 pl-10">
                  {wish.status !== 'approved' && (
                    <Button size="sm" variant="outline" className="text-green-600 hover:text-green-700 hover:bg-green-50" onClick={() => handleApprove(wish.id)}>
                      <CheckCircle2 className="w-3 h-3 mr-1" />
                      Duyệt
                    </Button>
                  )}
                  <Button size="sm" variant="outline" className="text-red-500 hover:text-red-600 hover:bg-red-50" onClick={() => handleHide(wish.id)}>
                    <EyeOff className="w-3 h-3 mr-1" />
                    Ẩn
                  </Button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
