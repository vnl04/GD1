'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Plus, Eye, Edit2, Trash2, Send, FileHeart, Users, Heart, BarChart2, MoreHorizontal } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Skeleton } from '@/components/ui/skeleton'
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { toast } from 'sonner'
import { useAuthStore, useCardsStore, type Card } from '@/lib/store'
import { cardsApi } from '@/lib/api'
import { format } from 'date-fns'
import { vi } from 'date-fns/locale'

export default function DashboardPage() {
  const { user } = useAuthStore()
  const { cards, loading, fetchCards, deleteCard } = useCardsStore()
  const router = useRouter()
  const [totalGuests, setTotalGuests] = useState<number | null>(null)

  useEffect(() => { fetchCards() }, [fetchCards])

  useEffect(() => {
    if (cards.length === 0) { setTotalGuests(null); return }
    const fetchAllStats = async () => {
      try {
        const results = await Promise.all(cards.map((c) => cardsApi.getStats(c.id)))
        const total = results.reduce((sum, res) => sum + (res.data?.totalGuests ?? 0), 0)
        setTotalGuests(total)
      } catch {
        setTotalGuests(null)
      }
    }
    fetchAllStats()
  }, [cards])

  const stats = [
    { label: 'Tổng thiệp', value: cards.length, icon: FileHeart, color: 'text-primary' },
    { label: 'Đã xuất bản', value: cards.filter(c => c.published === true).length, icon: Send, color: 'text-green-500' },
    { label: 'Khách mời', value: totalGuests !== null ? totalGuests : '--', icon: Users, color: 'text-blue-500' },
    { label: 'Lượt xem', value: cards.reduce((a, c) => a + (c.views || 0), 0), icon: Eye, color: 'text-orange-500' },
  ]

  const handleDelete = async (card: Card) => {
    if (!confirm(`Bạn chắc chắn muốn xóa thiệp "${card.name}"?`)) return
    try {
      await deleteCard(card.id)
      toast.success('Đã xóa thiệp')
    } catch {
      toast.error('Không thể xóa thiệp')
    }
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-serif font-bold text-foreground">
            Xin chào, {user?.name} 👋
          </h1>
          <p className="text-muted-foreground mt-1">Quản lý thiệp cưới của bạn</p>
        </div>
        <Button onClick={() => router.push('/templates')}>
          <Plus className="w-4 h-4 mr-2" />
          Tạo thiệp mới
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="bg-card rounded-xl border border-border p-5">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm text-muted-foreground">{label}</span>
              <Icon className={`w-5 h-5 ${color}`} />
            </div>
            <p className="text-2xl font-bold text-foreground">{value}</p>
          </div>
        ))}
      </div>

      {/* Cards List */}
      <div>
        <h2 className="text-lg font-semibold mb-4">Thiệp cưới của bạn</h2>
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="bg-card rounded-xl border border-border p-5 space-y-3">
                <Skeleton className="h-5 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
                <Skeleton className="h-8 w-full" />
              </div>
            ))}
          </div>
        ) : cards.length === 0 ? (
          <div className="text-center py-16 bg-card rounded-xl border border-border border-dashed">
            <Heart className="w-12 h-12 text-muted-foreground/20 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-foreground mb-2">Chưa có thiệp cưới</h3>
            <p className="text-muted-foreground mb-6">Tạo thiệp cưới đầu tiên của bạn ngay!</p>
            <Button onClick={() => router.push('/templates')}>
              <Plus className="w-4 h-4 mr-2" />
              Tạo thiệp mới
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {cards.map((card) => (
              <div key={card.id} className="bg-card rounded-xl border border-border p-5 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-3">
                  <div className="min-w-0 flex-1">
                    <h3 className="font-semibold text-foreground truncate">{card.name}</h3>
                    {(card.brideName || card.groomName) && (
                      <p className="text-sm text-muted-foreground mt-0.5">
                        {[card.brideName, card.groomName].filter(Boolean).join(' & ')}
                      </p>
                    )}
                  </div>
                  <DropdownMenu>
                    <DropdownMenuTrigger>
                      <Button variant="ghost" size="icon" className="shrink-0 h-8 w-8">
                        <MoreHorizontal className="w-4 h-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem asChild>
                        <Link href={`/dashboard/editor/${card.id}`} className="flex items-center gap-2">
                          <Edit2 className="w-4 h-4" />
                          Chỉnh sửa
                        </Link>
                      </DropdownMenuItem>
                      {card.published && (
                        <DropdownMenuItem asChild>
                          <Link href={`/${card.slug}`} target="_blank" className="flex items-center gap-2">
                            <Eye className="w-4 h-4" />
                            Xem thiệp
                          </Link>
                        </DropdownMenuItem>
                      )}
                      <DropdownMenuItem
                        className="text-destructive"
                        onClick={() => handleDelete(card)}
                      >
                        <Trash2 className="w-4 h-4 mr-2" />
                        Xóa thiệp
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>

                {card.weddingDate && (
                  <p className="text-xs text-muted-foreground mb-3">
                    {format(new Date(card.weddingDate), 'dd MMM yyyy', { locale: vi })}
                  </p>
                )}

                <div className="flex items-center justify-between">
                  <Badge variant={card.published ? 'default' : 'secondary'} className="text-xs">
                    {card.published ? 'Đã xuất bản' : 'Bản nháp'}
                  </Badge>
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Eye className="w-3 h-3" />
                    {card.views ?? 0}
                  </div>
                </div>

                <div className="flex gap-2 mt-4">
                  <Button size="sm" variant="outline" className="flex-1" asChild>
                    <Link href={`/dashboard/editor/${card.id}`}>
                      <Edit2 className="w-3 h-3 mr-1" />
                      Sửa
                    </Link>
                  </Button>
                  <Button size="sm" className="flex-1" variant="outline" asChild>
                    <Link href={`/guests?cardId=${card.id}`}>
                      <Users className="w-3 h-3 mr-1" />
                      Khách
                    </Link>
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="text-lg font-semibold mb-4">Truy cập nhanh</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { href: '/guests', icon: Users, label: 'Khách mời', color: 'bg-blue-50 text-blue-600' },
            { href: '/wishes', icon: Heart, label: 'Lời chúc', color: 'bg-pink-50 text-pink-600' },
            { href: '/gifts', icon: BarChart2, label: 'Quà tặng', color: 'bg-amber-50 text-amber-600' },
            { href: '/subscription', icon: FileHeart, label: 'Gói đăng ký', color: 'bg-green-50 text-green-600' },
          ].map(({ href, icon: Icon, label, color }) => (
            <Link
              key={href}
              href={href}
              className="flex items-center gap-3 p-4 rounded-xl border border-border bg-card hover:shadow-md transition-all"
            >
              <div className={`w-9 h-9 rounded-lg ${color} flex items-center justify-center shrink-0`}>
                <Icon className="w-4 h-4" />
              </div>
              <span className="text-sm font-medium">{label}</span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
