'use client'
import { useEffect, useState } from 'react'
import { Check, X, Loader2, FileHeart, Crown } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Skeleton } from '@/components/ui/skeleton'
import { toast } from 'sonner'
import { adminApi } from '@/lib/api'

interface Template {
  id: string
  name: string
  description?: string
  thumbnail?: string
  category?: string
  isPremium: boolean
  status: 'pending' | 'approved' | 'rejected'
  createdAt: string
}

export default function AdminTemplatesPage() {
  const [templates, setTemplates] = useState<Template[]>([])
  const [loading, setLoading] = useState(true)
  const [actionLoading, setActionLoading] = useState<string | null>(null)

  useEffect(() => {
    const load = async () => {
      try {
        const res = await adminApi.getTemplates()
        setTemplates(res.data?.data || res.data || [])
      } catch {
        toast.error('Không thể tải danh sách mẫu thiệp')
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  const handleApprove = async (id: string) => {
    setActionLoading(id + '_approve')
    try {
      await adminApi.approveTemplate(id)
      setTemplates((prev) => prev.map((t) => t.id === id ? { ...t, status: 'approved' } : t))
      toast.success('Đã duyệt mẫu thiệp')
    } catch {
      toast.error('Không thể duyệt mẫu thiệp')
    } finally {
      setActionLoading(null)
    }
  }

  const handleReject = async (id: string) => {
    setActionLoading(id + '_reject')
    try {
      await adminApi.rejectTemplate(id)
      setTemplates((prev) => prev.map((t) => t.id === id ? { ...t, status: 'rejected' } : t))
      toast.success('Đã từ chối mẫu thiệp')
    } catch {
      toast.error('Không thể từ chối mẫu thiệp')
    } finally {
      setActionLoading(null)
    }
  }

  const pending = templates.filter((t) => t.status === 'pending')
  const rest = templates.filter((t) => t.status !== 'pending')

  const statusBadge = (status: string) => {
    if (status === 'approved') return <Badge className="bg-green-100 text-green-700 text-xs">Đã duyệt</Badge>
    if (status === 'rejected') return <Badge variant="destructive" className="text-xs">Từ chối</Badge>
    return <Badge variant="outline" className="text-xs text-amber-600 border-amber-300">Chờ duyệt</Badge>
  }

  const TemplateCard = ({ t }: { t: Template }) => (
    <div className="bg-card rounded-xl border border-border overflow-hidden">
      <div className="aspect-video bg-gradient-to-br from-primary/10 to-primary/5 flex items-center justify-center">
        {t.thumbnail ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={t.thumbnail} alt={t.name} className="w-full h-full object-cover" />
        ) : (
          <FileHeart className="w-10 h-10 text-primary/30" />
        )}
      </div>
      <div className="p-4">
        <div className="flex items-start justify-between mb-2">
          <h3 className="font-semibold text-sm text-foreground">{t.name}</h3>
          <div className="flex items-center gap-1">
            {t.isPremium && <Crown className="w-3.5 h-3.5 text-amber-500" />}
            {statusBadge(t.status)}
          </div>
        </div>
        {t.description && (
          <p className="text-xs text-muted-foreground mb-3 line-clamp-2">{t.description}</p>
        )}
        {t.status === 'pending' && (
          <div className="flex gap-2">
            <Button
              size="sm"
              className="flex-1 bg-green-600 hover:bg-green-700 text-white"
              onClick={() => handleApprove(t.id)}
              disabled={!!actionLoading}
            >
              {actionLoading === t.id + '_approve' ? (
                <Loader2 className="w-3 h-3 animate-spin" />
              ) : (
                <><Check className="w-3 h-3 mr-1" />Duyệt</>
              )}
            </Button>
            <Button
              size="sm"
              variant="outline"
              className="flex-1 text-destructive hover:text-destructive hover:bg-destructive/10"
              onClick={() => handleReject(t.id)}
              disabled={!!actionLoading}
            >
              {actionLoading === t.id + '_reject' ? (
                <Loader2 className="w-3 h-3 animate-spin" />
              ) : (
                <><X className="w-3 h-3 mr-1" />Từ chối</>
              )}
            </Button>
          </div>
        )}
      </div>
    </div>
  )

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-serif font-bold">Quản lý mẫu thiệp</h1>
        <p className="text-muted-foreground mt-1">{pending.length} mẫu chờ duyệt</p>
      </div>

      {pending.length > 0 && (
        <div>
          <h2 className="text-base font-semibold mb-3 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-amber-400 inline-block" />
            Chờ duyệt ({pending.length})
          </h2>
          {loading ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {[...Array(4)].map((_, i) => <Skeleton key={i} className="h-48 rounded-xl" />)}
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {pending.map((t) => <TemplateCard key={t.id} t={t} />)}
            </div>
          )}
        </div>
      )}

      {rest.length > 0 && (
        <div>
          <h2 className="text-base font-semibold mb-3">Đã xử lý ({rest.length})</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {rest.map((t) => <TemplateCard key={t.id} t={t} />)}
          </div>
        </div>
      )}

      {!loading && templates.length === 0 && (
        <div className="text-center py-16 bg-card rounded-xl border border-dashed border-border">
          <FileHeart className="w-12 h-12 text-muted-foreground/20 mx-auto mb-3" />
          <p className="text-muted-foreground">Không có mẫu thiệp nào cần duyệt</p>
        </div>
      )}
    </div>
  )
}
