'use client'
import { useEffect, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import {
  Plus, Search, Upload, Users, CheckCircle2, XCircle, Clock,
  Loader2, Mail, Phone, Trash2, Download
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Skeleton } from '@/components/ui/skeleton'
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter,
} from '@/components/ui/dialog'
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from '@/components/ui/select'
import { toast } from 'sonner'
import { useCardsStore, useGuestsStore, type Guest } from '@/lib/store'

const STATUS_CONFIG = {
  attending: { label: 'Tham dự', color: 'bg-green-100 text-green-700', icon: CheckCircle2 },
  not_attending: { label: 'Vắng mặt', color: 'bg-red-100 text-red-700', icon: XCircle },
  pending: { label: 'Chờ xác nhận', color: 'bg-yellow-100 text-yellow-700', icon: Clock },
}

export default function GuestsPage() {
  const searchParams = useSearchParams()
  const cardIdParam = searchParams.get('cardId')
  const { cards, fetchCards } = useCardsStore()
  const { guests, loading, fetchGuests, addGuest, importGuests } = useGuestsStore()

  const [selectedCardId, setSelectedCardId] = useState(cardIdParam || '')
  const [search, setSearch] = useState('')
  const [showAdd, setShowAdd] = useState(false)
  const [adding, setAdding] = useState(false)
  const [importing, setImporting] = useState(false)
  const [newGuest, setNewGuest] = useState({ name: '', email: '', phone: '' })

  useEffect(() => { fetchCards() }, [fetchCards])
  useEffect(() => {
    if (cards.length > 0 && !selectedCardId) setSelectedCardId(cards[0].id)
  }, [cards, selectedCardId])
  useEffect(() => {
    if (selectedCardId) fetchGuests(selectedCardId)
  }, [selectedCardId, fetchGuests])

  const filtered = guests.filter((g) =>
    g.name.toLowerCase().includes(search.toLowerCase()) ||
    g.email?.toLowerCase().includes(search.toLowerCase()) ||
    g.phone?.includes(search)
  )

  const stats = {
    total: guests.length,
    attending: guests.filter((g) => g.rsvpStatus === 'attending').length,
    not_attending: guests.filter((g) => g.rsvpStatus === 'not_attending').length,
    pending: guests.filter((g) => g.rsvpStatus === 'pending').length,
  }

  const handleAdd = async () => {
    if (!newGuest.name.trim()) { toast.error('Vui lòng nhập tên khách'); return }
    if (!selectedCardId) { toast.error('Vui lòng chọn thiệp'); return }
    setAdding(true)
    try {
      await addGuest(selectedCardId, newGuest)
      toast.success('Đã thêm khách mời')
      setShowAdd(false)
      setNewGuest({ name: '', email: '', phone: '' })
    } catch {
      toast.error('Không thể thêm khách')
    } finally {
      setAdding(false)
    }
  }

  const handleImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file || !selectedCardId) return
    setImporting(true)
    try {
      await importGuests(selectedCardId, file)
      await fetchGuests(selectedCardId)
      toast.success('Import danh sách khách thành công!')
    } catch {
      toast.error('Import thất bại. Kiểm tra định dạng CSV.')
    } finally {
      setImporting(false)
      e.target.value = ''
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-serif font-bold">Quản lý khách mời</h1>
          <p className="text-muted-foreground text-sm mt-1">Quản lý danh sách và RSVP</p>
        </div>
        <div className="flex items-center gap-2">
          <Label htmlFor="csvImport" className="cursor-pointer">
            <Button variant="outline" size="sm" asChild disabled={importing}>
              <span>
                {importing ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : <Upload className="w-4 h-4 mr-2" />}
                Import CSV
              </span>
            </Button>
          </Label>
          <input id="csvImport" type="file" accept=".csv" className="hidden" onChange={handleImport} />
          <Button size="sm" onClick={() => setShowAdd(true)}>
            <Plus className="w-4 h-4 mr-2" />
            Thêm khách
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

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Tổng khách', value: stats.total, icon: Users, color: 'text-primary' },
          { label: 'Tham dự', value: stats.attending, icon: CheckCircle2, color: 'text-green-500' },
          { label: 'Vắng mặt', value: stats.not_attending, icon: XCircle, color: 'text-red-500' },
          { label: 'Chờ xác nhận', value: stats.pending, icon: Clock, color: 'text-yellow-500' },
        ].map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="bg-card rounded-xl border border-border p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs text-muted-foreground">{label}</span>
              <Icon className={`w-4 h-4 ${color}`} />
            </div>
            <p className="text-xl font-bold">{value}</p>
          </div>
        ))}
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          placeholder="Tìm kiếm theo tên, email, số điện thoại..."
          className="pl-9"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Table */}
      <div className="bg-card rounded-xl border border-border overflow-hidden">
        {loading ? (
          <div className="p-4 space-y-3">
            {[...Array(5)].map((_, i) => <Skeleton key={i} className="h-12 w-full" />)}
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-16">
            <Users className="w-12 h-12 text-muted-foreground/20 mx-auto mb-4" />
            <p className="text-muted-foreground">
              {guests.length === 0 ? 'Chưa có khách mời nào. Thêm khách hoặc import CSV.' : 'Không tìm thấy khách mời.'}
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-muted/50 border-b border-border">
                <tr>
                  <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground">Tên</th>
                  <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground">Email</th>
                  <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground">Điện thoại</th>
                  <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground">RSVP</th>
                  <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground">Số người</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filtered.map((guest) => {
                  const status = STATUS_CONFIG[guest.rsvpStatus] || STATUS_CONFIG.pending
                  return (
                    <tr key={guest.id} className="hover:bg-muted/30 transition-colors">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                            <span className="text-xs font-semibold text-primary">
                              {guest.name.charAt(0).toUpperCase()}
                            </span>
                          </div>
                          <span className="text-sm font-medium">{guest.name}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-sm text-muted-foreground">
                        {guest.email ? (
                          <span className="flex items-center gap-1">
                            <Mail className="w-3 h-3" />
                            {guest.email}
                          </span>
                        ) : '—'}
                      </td>
                      <td className="px-4 py-3 text-sm text-muted-foreground">
                        {guest.phone ? (
                          <span className="flex items-center gap-1">
                            <Phone className="w-3 h-3" />
                            {guest.phone}
                          </span>
                        ) : '—'}
                      </td>
                      <td className="px-4 py-3">
                        <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${status.color}`}>
                          <status.icon className="w-3 h-3" />
                          {status.label}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-sm text-muted-foreground">
                        {guest.rsvpCount ?? '—'}
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Add Guest Dialog */}
      <Dialog open={showAdd} onOpenChange={setShowAdd}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="font-serif">Thêm khách mời</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <div className="space-y-2">
              <Label>Tên khách *</Label>
              <Input
                placeholder="Nguyễn Văn A"
                value={newGuest.name}
                onChange={(e) => setNewGuest({ ...newGuest, name: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label>Email</Label>
              <Input
                type="email"
                placeholder="email@example.com"
                value={newGuest.email}
                onChange={(e) => setNewGuest({ ...newGuest, email: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label>Số điện thoại</Label>
              <Input
                placeholder="0901234567"
                value={newGuest.phone}
                onChange={(e) => setNewGuest({ ...newGuest, phone: e.target.value })}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowAdd(false)}>Hủy</Button>
            <Button onClick={handleAdd} disabled={adding}>
              {adding ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : null}
              Thêm khách
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
