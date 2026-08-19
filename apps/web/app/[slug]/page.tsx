'use client'
import { useEffect, useState, use } from 'react'
import { Heart, MapPin, Calendar, Clock, Music, Gift, MessageCircleHeart, Loader2, ChevronDown, Check, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { toast } from 'sonner'
import { cardsApi, guestsApi, wishesApi } from '@/lib/api'
import { format } from 'date-fns'
import { vi } from 'date-fns/locale'
import CountdownTimer from '@/components/countdown-timer'
import LocationMap from '@/components/location-map'
import MediaGallery from '@/components/media-gallery'

interface PublicCard {
  id: string
  name: string
  title?: string
  slug: string
  brideName?: string
  groomName?: string
  weddingDate?: string
  location?: string
  story?: string
  published: boolean
  media?: Array<{ id: string; type: 'image' | 'video'; url: string; caption?: string }>
}

interface Wish {
  id: string
  content: string
  guestName?: string
  createdAt: string
}

export default function PublicCardPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params)
  const [card, setCard] = useState<PublicCard | null>(null)
  const [wishes, setWishes] = useState<Wish[]>([])
  const [loading, setLoading] = useState(true)
  const [notFound, setNotFound] = useState(false)

  // RSVP form
  const [rsvpName, setRsvpName] = useState('')
  const [rsvpEmail, setRsvpEmail] = useState('')
  const [rsvpPhone, setRsvpPhone] = useState('')
  const [rsvpStatus, setRsvpStatus] = useState<'attending' | 'not_attending' | ''>('')
  const [rsvpSubmitting, setRsvpSubmitting] = useState(false)
  const [rsvpDone, setRsvpDone] = useState(false)
  const [rsvpGuestId, setRsvpGuestId] = useState<string | null>(null)

  // Wish form
  const [wishContent, setWishContent] = useState('')
  const [wishName, setWishName] = useState('')
  const [wishSubmitting, setWishSubmitting] = useState(false)

  useEffect(() => {
    const load = async () => {
      try {
        const res = await cardsApi.getBySlug(slug)
        const data = res.data?.data || res.data
        setCard(data)
        // load wishes
        try {
          const wRes = await wishesApi.getApproved(data.id)
          setWishes(wRes.data?.data || wRes.data || [])
        } catch { /* no wishes yet */ }
      } catch {
        setNotFound(true)
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [slug])

  const handleRsvp = async () => {
    if (!rsvpName.trim()) { toast.error('Vui lòng nhập tên của bạn'); return }
    if (!rsvpStatus) { toast.error('Vui lòng chọn tham dự hay không'); return }
    setRsvpSubmitting(true)
    try {
      // Add guest first
      const res = await guestsApi.add(card!.id, { name: rsvpName, email: rsvpEmail, phone: rsvpPhone })
      const guest = res.data?.data || res.data
      // Submit RSVP
      await guestsApi.submitRsvp(guest.id, { rsvpStatus, rsvpCount: 1 })
      setRsvpGuestId(guest.id)
      setRsvpDone(true)
      toast.success('Đã gửi RSVP thành công!')
    } catch {
      toast.error('Không thể gửi RSVP. Vui lòng thử lại.')
    } finally {
      setRsvpSubmitting(false)
    }
  }

  const handleWish = async () => {
    if (!wishContent.trim()) { toast.error('Vui lòng nhập lời chúc'); return }
    setWishSubmitting(true)
    try {
      await wishesApi.submit(card!.id, { content: wishContent, guestName: wishName })
      toast.success('Đã gửi lời chúc! Lời chúc sẽ được hiển thị sau khi được duyệt.')
      setWishContent('')
      setWishName('')
    } catch {
      toast.error('Không thể gửi lời chúc')
    } finally {
      setWishSubmitting(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <Loader2 className="w-10 h-10 animate-spin text-primary mx-auto mb-4" />
          <p className="text-muted-foreground">Đang tải thiệp cưới...</p>
        </div>
      </div>
    )
  }

  if (notFound || !card) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <Heart className="w-16 h-16 text-muted-foreground/20 mx-auto mb-4" />
          <h1 className="text-2xl font-serif font-bold mb-2">Thiệp không tồn tại</h1>
          <p className="text-muted-foreground">Đường dẫn này không hợp lệ hoặc thiệp đã bị xóa.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen" style={{ background: 'oklch(0.99 0.004 15)' }}>
      {/* Hero */}
      <section className="relative min-h-screen flex flex-col items-center justify-center text-center overflow-hidden"
        style={{ background: 'linear-gradient(135deg, oklch(0.55 0.17 10) 0%, oklch(0.45 0.13 350) 50%, oklch(0.38 0.10 340) 100%)' }}>
        <div className="absolute inset-0 opacity-10">
          {[...Array(20)].map((_, i) => (
            <Heart
              key={i}
              className="absolute text-white fill-white"
              style={{
                width: `${Math.random() * 20 + 10}px`,
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                opacity: Math.random() * 0.5 + 0.1,
              }}
            />
          ))}
        </div>
        <div className="relative z-10 px-6 max-w-2xl mx-auto">
          <p className="text-white/70 text-sm tracking-[0.3em] uppercase mb-4">Trân trọng kính mời</p>
          <h1 className="font-serif text-4xl md:text-6xl font-bold text-white mb-2 text-balance">
            {card.brideName && card.groomName
              ? `${card.brideName} & ${card.groomName}`
              : card.name}
          </h1>
          {card.title && (
            <p className="text-white/80 text-lg mt-2 italic">{card.title}</p>
          )}
          {card.weddingDate && (
            <div className="flex items-center justify-center gap-2 text-white/80 mt-6 mb-8">
              <Calendar className="w-4 h-4" />
              <span>{format(new Date(card.weddingDate), 'EEEE, dd MMMM yyyy', { locale: vi })}</span>
            </div>
          )}
          {card.location && (
            <div className="flex items-center justify-center gap-2 text-white/80 mb-8">
              <MapPin className="w-4 h-4" />
              <span>{card.location}</span>
            </div>
          )}
          {card.weddingDate && new Date(card.weddingDate) > new Date() && (
            <div className="mt-6">
              <p className="text-white/60 text-sm mb-3">Đếm ngược đến ngày trọng đại</p>
              <CountdownTimer targetDate={card.weddingDate} />
            </div>
          )}
        </div>
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <ChevronDown className="w-6 h-6 text-white/60" />
        </div>
      </section>

      {/* Story */}
      {card.story && (
        <section className="py-20 bg-white">
          <div className="max-w-2xl mx-auto px-6 text-center">
            <div className="flex items-center justify-center gap-3 mb-8">
              <div className="h-px flex-1 bg-primary/20" />
              <Heart className="w-5 h-5 text-primary fill-primary" />
              <div className="h-px flex-1 bg-primary/20" />
            </div>
            <h2 className="text-2xl font-serif font-bold text-foreground mb-6">Câu chuyện của chúng tôi</h2>
            <p className="text-muted-foreground leading-relaxed whitespace-pre-line">{card.story}</p>
          </div>
        </section>
      )}

      {/* Location Map */}
      {card.location && (
        <section className="py-20" style={{ background: 'oklch(0.98 0.008 55)' }}>
          <div className="max-w-2xl mx-auto px-6">
            <LocationMap location={card.location} />
          </div>
        </section>
      )}

      {/* Media Gallery */}
      {card.media && card.media.length > 0 && (
        <section className="py-20 bg-white">
          <div className="max-w-4xl mx-auto px-6">
            <div className="text-center mb-10">
              <div className="flex items-center justify-center gap-3 mb-4">
                <div className="h-px flex-1 bg-primary/20" />
                <Heart className="w-5 h-5 text-primary fill-primary" />
                <div className="h-px flex-1 bg-primary/20" />
              </div>
              <h2 className="text-2xl font-serif font-bold text-foreground mb-2">Khoảnh khắc đẹp</h2>
              <p className="text-muted-foreground">Những kỷ niệm đáng nhớ của chúng tôi</p>
            </div>
            <MediaGallery media={card.media} editable={false} />
          </div>
        </section>
      )}

      {/* RSVP */}
      <section className="py-20" style={{ background: 'oklch(0.98 0.008 55)' }}>
        <div className="max-w-lg mx-auto px-6">
          <div className="text-center mb-10">
            <h2 className="text-2xl font-serif font-bold text-foreground mb-2">Xác nhận tham dự</h2>
            <p className="text-muted-foreground">Hãy cho chúng tôi biết bạn có thể tham dự không nhé</p>
          </div>
          {rsvpDone ? (
            <div className="bg-white rounded-2xl p-8 text-center shadow-sm">
              <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                <Check className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-lg font-semibold mb-2">
                {rsvpStatus === 'attending' ? 'Cảm ơn bạn sẽ tham dự!' : 'Cảm ơn bạn đã phản hồi!'}
              </h3>
              <p className="text-muted-foreground text-sm">
                {rsvpStatus === 'attending'
                  ? 'Chúng tôi rất vui khi được đón bạn trong ngày trọng đại.'
                  : 'Rất tiếc khi bạn không thể tham dự. Cảm ơn đã phản hồi.'}
              </p>
            </div>
          ) : (
            <div className="bg-white rounded-2xl p-6 shadow-sm space-y-4">
              <div className="space-y-2">
                <Label>Tên của bạn *</Label>
                <Input
                  placeholder="Nguyễn Văn An"
                  value={rsvpName}
                  onChange={(e) => setRsvpName(e.target.value)}
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-2">
                  <Label>Email</Label>
                  <Input
                    type="email"
                    placeholder="email@example.com"
                    value={rsvpEmail}
                    onChange={(e) => setRsvpEmail(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Số điện thoại</Label>
                  <Input
                    placeholder="0901234567"
                    value={rsvpPhone}
                    onChange={(e) => setRsvpPhone(e.target.value)}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Bạn có tham dự không? *</Label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={() => setRsvpStatus('attending')}
                    className={`flex items-center justify-center gap-2 p-3 rounded-xl border-2 transition-all text-sm font-medium ${
                      rsvpStatus === 'attending'
                        ? 'border-primary bg-primary/5 text-primary'
                        : 'border-border hover:border-primary/40'
                    }`}
                  >
                    <Heart className="w-4 h-4" />
                    Sẽ tham dự
                  </button>
                  <button
                    onClick={() => setRsvpStatus('not_attending')}
                    className={`flex items-center justify-center gap-2 p-3 rounded-xl border-2 transition-all text-sm font-medium ${
                      rsvpStatus === 'not_attending'
                        ? 'border-destructive bg-destructive/5 text-destructive'
                        : 'border-border hover:border-destructive/40'
                    }`}
                  >
                    <X className="w-4 h-4" />
                    Không thể đến
                  </button>
                </div>
              </div>
              <Button className="w-full" onClick={handleRsvp} disabled={rsvpSubmitting}>
                {rsvpSubmitting ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : null}
                Gửi xác nhận
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* Wishes */}
      <section className="py-20 bg-white">
        <div className="max-w-2xl mx-auto px-6">
          <div className="text-center mb-10">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="h-px flex-1 bg-primary/20" />
              <MessageCircleHeart className="w-5 h-5 text-primary" />
              <div className="h-px flex-1 bg-primary/20" />
            </div>
            <h2 className="text-2xl font-serif font-bold text-foreground mb-2">Lời chúc mừng</h2>
            <p className="text-muted-foreground">Gửi lời chúc tốt đẹp nhất đến cặp đôi</p>
          </div>

          {/* Send wish form */}
          <div className="bg-muted/40 rounded-2xl p-6 mb-8 space-y-4">
            <div className="space-y-2">
              <Label>Tên của bạn</Label>
              <Input
                placeholder="Để lại tên (không bắt buộc)"
                value={wishName}
                onChange={(e) => setWishName(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label>Lời chúc mừng *</Label>
              <Textarea
                placeholder="Gửi những lời chúc tốt đẹp nhất..."
                value={wishContent}
                onChange={(e) => setWishContent(e.target.value)}
                rows={3}
              />
            </div>
            <Button onClick={handleWish} disabled={wishSubmitting} className="w-full">
              {wishSubmitting ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : <Heart className="w-4 h-4 mr-2" />}
              Gửi lời chúc
            </Button>
          </div>

          {/* Wishes list */}
          {wishes.length > 0 && (
            <div className="space-y-4">
              {wishes.map((w) => (
                <div key={w.id} className="bg-muted/30 rounded-xl p-5">
                  <p className="text-foreground leading-relaxed mb-3 italic">&ldquo;{w.content}&rdquo;</p>
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span className="font-medium">{w.guestName || 'Ẩn danh'}</span>
                    <span>{format(new Date(w.createdAt), 'dd/MM/yyyy', { locale: vi })}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 text-center border-t border-border bg-white">
        <p className="text-sm text-muted-foreground">
          Được tạo bởi{' '}
          <a href="/" className="text-primary hover:underline">Thiệp Cưới</a>
        </p>
      </footer>
    </div>
  )
}
