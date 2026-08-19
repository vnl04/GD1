'use client'
import { useEffect, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import {
  Eye, Heart, MessageCircle, Gift, Users, TrendingUp,
  Calendar, BarChart3, PieChart, Download, Filter
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Skeleton } from '@/components/ui/skeleton'
import { useCardsStore } from '@/lib/store'
import { analyticsApi } from '@/lib/api'
import { toast } from 'sonner'

interface AnalyticsData {
  views: number
  uniqueVisitors: number
  likes: number
  wishes: number
  gifts: number
  guests: number
  rsvpRate: number
  avgTimeOnPage: number
  topReferrers: { source: string; count: number }[]
  viewsOverTime: { date: string; views: number }[]
}

export default function AnalyticsPage() {
  const searchParams = useSearchParams()
  const cardIdParam = searchParams.get('cardId')
  const { cards, fetchCards } = useCardsStore()
  
  const [selectedCardId, setSelectedCardId] = useState(cardIdParam || '')
  const [loading, setLoading] = useState(true)
  const [analytics, setAnalytics] = useState<AnalyticsData | null>(null)
  const [timeRange, setTimeRange] = useState('7d')

  useEffect(() => { fetchCards() }, [fetchCards])
  useEffect(() => {
    if (cards.length > 0 && !selectedCardId) setSelectedCardId(cards[0].id)
  }, [cards, selectedCardId])
  
  useEffect(() => {
    const fetchAnalytics = async () => {
      if (!selectedCardId) return
      setLoading(true)
      try {
        const [analyticsRes, viewsRes, referrersRes] = await Promise.all([
          analyticsApi.getCardAnalytics(selectedCardId),
          analyticsApi.getCardViews(selectedCardId),
          analyticsApi.getCardReferrers(selectedCardId),
        ])

        const analyticsData = analyticsRes.data?.data || analyticsRes.data
        const viewsData = viewsRes.data?.data || viewsRes.data
        const referrersData = referrersRes.data?.data || referrersRes

        const combinedData: AnalyticsData = {
          views: analyticsData.views || 0,
          uniqueVisitors: analyticsData.views || 0, // Using views as proxy for unique visitors
          likes: analyticsData.likes || 0,
          wishes: analyticsData.wishes || 0,
          gifts: analyticsData.gifts || 0,
          guests: analyticsData.guests || 0,
          rsvpRate: analyticsData.rsvpRate || 0,
          avgTimeOnPage: 180, // Mock value - not tracked yet
          topReferrers: referrersData || [],
          viewsOverTime: viewsData || [],
        }

        setAnalytics(combinedData)
      } catch (error) {
        console.error('Failed to fetch analytics:', error)
        toast.error('Không thể tải dữ liệu thống kê')
      } finally {
        setLoading(false)
      }
    }
    fetchAnalytics()
  }, [selectedCardId, timeRange])

  const stats = analytics ? [
    { label: 'Lượt xem', value: analytics.views.toLocaleString(), icon: Eye, color: 'text-blue-500', change: '+12%' },
    { label: 'Khách truy cập', value: analytics.uniqueVisitors.toLocaleString(), icon: Users, color: 'text-green-500', change: '+8%' },
    { label: 'Lượt thích', value: analytics.likes.toLocaleString(), icon: Heart, color: 'text-red-500', change: '+15%' },
    { label: 'Lời chúc', value: analytics.wishes.toLocaleString(), icon: MessageCircle, color: 'text-purple-500', change: '+20%' },
    { label: 'Quà tặng', value: analytics.gifts.toLocaleString(), icon: Gift, color: 'text-amber-500', change: '+5%' },
    { label: 'RSVP Rate', value: `${analytics.rsvpRate}%`, icon: TrendingUp, color: 'text-teal-500', change: '+3%' },
  ] : []

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-serif font-bold">Thống kê</h1>
          <Skeleton className="h-10 w-32" />
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {[...Array(6)].map((_, i) => (
            <Skeleton key={i} className="h-24" />
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-serif font-bold">Thống kê</h1>
          <p className="text-muted-foreground text-sm mt-1">Theo dõi hiệu suất thiệp cưới</p>
        </div>
        <div className="flex items-center gap-2">
          <Select value={timeRange} onValueChange={setTimeRange}>
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7d">7 ngày</SelectItem>
              <SelectItem value="30d">30 ngày</SelectItem>
              <SelectItem value="90d">90 ngày</SelectItem>
              <SelectItem value="all">Tất cả</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" size="sm">
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      {/* Card Selector */}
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

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {stats.map(({ label, value, icon: Icon, color, change }) => (
          <div key={label} className="bg-card rounded-xl border border-border p-4">
            <div className="flex items-center justify-between mb-2">
              <Icon className={`w-4 h-4 ${color}`} />
              <span className="text-xs text-green-500 font-medium">{change}</span>
            </div>
            <p className="text-xl font-bold">{value}</p>
            <p className="text-xs text-muted-foreground">{label}</p>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Views Over Time */}
        <div className="bg-card rounded-xl border border-border">
          <div className="p-6 border-b border-border">
            <h3 className="flex items-center gap-2 text-lg font-semibold">
              <BarChart3 className="w-5 h-5" />
              Lượt xem theo thời gian
            </h3>
          </div>
          <div className="p-6">
            <div className="h-64 flex items-end gap-2">
              {analytics?.viewsOverTime.map((item) => (
                <div key={item.date} className="flex-1 flex flex-col items-center gap-2">
                  <div
                    className="w-full bg-primary rounded-t"
                    style={{ height: `${(item.views / 250) * 100}%` }}
                  />
                  <span className="text-xs text-muted-foreground">
                    {new Date(item.date).toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit' })}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Top Referrers */}
        <div className="bg-card rounded-xl border border-border">
          <div className="p-6 border-b border-border">
            <h3 className="flex items-center gap-2 text-lg font-semibold">
              <PieChart className="w-5 h-5" />
              Nguồn truy cập
            </h3>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {analytics?.topReferrers.map((item) => (
                <div key={item.source} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full bg-primary" />
                    <span className="text-sm">{item.source}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-24 h-2 bg-muted rounded-full overflow-hidden">
                      <div
                        className="h-full bg-primary"
                        style={{ width: `${(item.count / 450) * 100}%` }}
                      />
                    </div>
                    <span className="text-sm font-medium">{item.count}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Additional Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-card rounded-xl border border-border">
          <div className="p-6 border-b border-border">
            <h3 className="flex items-center gap-2 text-lg font-semibold">
              <Calendar className="w-5 h-5" />
              Thời gian trung bình
            </h3>
          </div>
          <div className="p-6">
            <p className="text-3xl font-bold">{analytics?.avgTimeOnPage}s</p>
            <p className="text-sm text-muted-foreground mt-1">Thời gian trung bình trên trang</p>
          </div>
        </div>

        <div className="bg-card rounded-xl border border-border">
          <div className="p-6 border-b border-border">
            <h3 className="flex items-center gap-2 text-lg font-semibold">
              <Users className="w-5 h-5" />
              Tổng khách mời
            </h3>
          </div>
          <div className="p-6">
            <p className="text-3xl font-bold">{analytics?.guests}</p>
            <p className="text-sm text-muted-foreground mt-1">Tổng số khách mời đã thêm</p>
          </div>
        </div>
      </div>
    </div>
  )
}
