'use client'
import { useEffect, useState, useCallback, lazy, Suspense } from 'react'
import { useParams } from 'next/navigation'
import { Save, Eye, Send, Plus, Loader2, ArrowLeft, Smartphone, Monitor, Layout } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import { toast } from 'sonner'
import Link from 'next/link'
import { cardsApi } from '@/lib/api'
import { useCardsStore, type Card } from '@/lib/store'
import CanvasEditor, { CanvasElement } from '@/components/canvas-editor'
import HtmlTemplateEditor from '@/components/html-template-editor'

// Lazy load template components
const GreenTemplate = lazy(() => import('@/components/templates/GreenTemplate'))
const GoldTemplate = lazy(() => import('@/components/templates/GoldTemplate'))
const PinkTemplate = lazy(() => import('@/components/templates/PinkTemplate'))
const BlueTemplate = lazy(() => import('@/components/templates/BlueTemplate'))
const RedTemplate = lazy(() => import('@/components/templates/RedTemplate'))
const ElegantTemplate = lazy(() => import('@/components/templates/ElegantTemplate'))
const FloralTemplate = lazy(() => import('@/components/templates/FloralTemplate'))
const MinimalistTemplate = lazy(() => import('@/components/templates/MinimalistTemplate'))
const RusticTemplate = lazy(() => import('@/components/templates/RusticTemplate'))
const LuxuryTemplate = lazy(() => import('@/components/templates/LuxuryTemplate'))
const PearlOrchidTemplate = lazy(() => import('@/components/templates/PearlOrchidTemplate'))
const RoyalBlueTemplate = lazy(() => import('@/components/templates/RoyalBlueTemplate'))
const BeigeRomanceTemplate = lazy(() => import('@/components/templates/BeigeRomanceTemplate'))
const AirlineTicketTemplate = lazy(() => import('@/components/templates/AirlineTicketTemplate'))
const MixColorTemplate = lazy(() => import('@/components/templates/MixColorTemplate'))
const AnhTuVaDieuNhiTemplate = lazy(() => import('@/components/templates/AnhTuVaDieuNhiTemplate'))
const TuVaNhiTemplate = lazy(() => import('@/components/templates/TuVaNhiTemplate'))
const ThiepMauCoBanTemplate = lazy(() => import('@/components/templates/ThiepMauCoBanTemplate'))
const ThiepMauDoVangTemplate = lazy(() => import('@/components/templates/ThiepMauDoVangTemplate'))
const ThiepMauHoSenTemplate = lazy(() => import('@/components/templates/ThiepMauHoSenTemplate'))
const MauThiepGiayTemplate = lazy(() => import('@/components/templates/MauThiepGiayTemplate'))
const MauHoaDoBeTemplate = lazy(() => import('@/components/templates/MauHoaDoBeTemplate'))
const ThiepDoMocNauTemplate = lazy(() => import('@/components/templates/ThiepDoMocNauTemplate'))
const ThiepMauXanhLaTemplate = lazy(() => import('@/components/templates/ThiepMauXanhLaTemplate'))
const ThiepMauDoTrangTemplate = lazy(() => import('@/components/templates/ThiepMauDoTrangTemplate'))
const ThiepMauXanhDuongTemplate = lazy(() => import('@/components/templates/ThiepMauXanhDuongTemplate'))
const ThiepMauHongTemplate = lazy(() => import('@/components/templates/ThiepMauHongTemplate'))
const ThiepMauVangTemplate = lazy(() => import('@/components/templates/ThiepMauVangTemplate'))
const ThiepMauDoKhongAnhTemplate = lazy(() => import('@/components/templates/ThiepMauDoKhongAnhTemplate'))
const ThiepMauTrangXanhDuongTemplate = lazy(() => import('@/components/templates/ThiepMauTrangXanhDuongTemplate'))
const ThiepMauDoTrauCauTemplate = lazy(() => import('@/components/templates/ThiepMauDoTrauCauTemplate'))
const ThiepMauVangXanhTemplate = lazy(() => import('@/components/templates/ThiepMauVangXanhTemplate'))
const MauHoaRumTemplate = lazy(() => import('@/components/templates/MauHoaRumTemplate'))
const IframeTemplate = lazy(() => import('@/components/templates/IframeTemplate'))

const TEMPLATE_COMPONENTS: Record<string, React.ComponentType<any>> = {
  GreenTemplate,
  GoldTemplate,
  PinkTemplate,
  BlueTemplate,
  RedTemplate,
  ElegantTemplate,
  FloralTemplate,
  MinimalistTemplate,
  RusticTemplate,
  LuxuryTemplate,
  PearlOrchidTemplate,
  RoyalBlueTemplate,
  BeigeRomanceTemplate,
  AirlineTicketTemplate,
  MixColorTemplate,
  AnhTuVaDieuNhiTemplate,
  TuVaNhiTemplate,
  ThiepMauCoBanTemplate,
  ThiepMauDoVangTemplate,
  ThiepMauHoSenTemplate,
  MauThiepGiayTemplate,
  MauHoaDoBeTemplate,
  ThiepDoMocNauTemplate,
  ThiepMauXanhLaTemplate,
  ThiepMauDoTrangTemplate,
  ThiepMauXanhDuongTemplate,
  ThiepMauHongTemplate,
  ThiepMauVangTemplate,
  ThiepMauDoKhongAnhTemplate,
  ThiepMauTrangXanhDuongTemplate,
  ThiepMauDoTrauCauTemplate,
  ThiepMauVangXanhTemplate,
  MauHoaRumTemplate,
  IframeTemplate,
}

interface CardForm {
  name: string
  title: string
  brideName: string
  groomName: string
  weddingDate: string
  location: string
  story: string
}

const BLOCK_TYPES = [
  { type: 'text', label: 'Văn bản', icon: '📝' },
  { type: 'image', label: 'Hình ảnh', icon: '🖼️' },
  { type: 'gallery', label: 'Bộ sưu tập', icon: '🎨' },
  { type: 'rsvp', label: 'RSVP', icon: '📋' },
  { type: 'wishes', label: 'Lời chúc', icon: '💝' },
  { type: 'gifts', label: 'Quà tặng', icon: '🎁' },
  { type: 'countdown', label: 'Đếm ngược', icon: '⏰' },
  { type: 'music', label: 'Âm nhạc', icon: '🎵' },
]

export default function EditorPage() {
  const { cardId } = useParams<{ cardId: string }>()
  const { updateCard } = useCardsStore()
  const [card, setCard] = useState<Card | null>(null)
  const [isTempCard, setIsTempCard] = useState(false)
  const [form, setForm] = useState<CardForm>({
    name: '', title: '', brideName: '', groomName: '',
    weddingDate: '', location: '', story: '',
  })
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [publishing, setPublishing] = useState(false)
  const [preview, setPreview] = useState<'desktop' | 'mobile'>('desktop')
  const [activeBlocks, setActiveBlocks] = useState<string[]>(['rsvp', 'wishes', 'gifts'])
  const [editorMode, setEditorMode] = useState<'form' | 'canvas' | 'html' | 'template'>('form')
  const [canvasElements, setCanvasElements] = useState<CanvasElement[]>([])

  useEffect(() => {
    // Check if this is a temp card (created without login)
    const isTemp = cardId.startsWith('temp-')
    setIsTempCard(isTemp)

    if (isTemp) {
      // Load from localStorage
      const tempCard = localStorage.getItem('temp_card')
      if (tempCard) {
        const data = JSON.parse(tempCard)
        setCard(data)
        setForm({
          name: data.name || '',
          title: data.title || '',
          brideName: data.brideName || '',
          groomName: data.groomName || '',
          weddingDate: data.weddingDate?.split('T')[0] || '',
          location: data.location || '',
          story: data.story || '',
        })
        // Load canvas elements if exists
        if (data.canvasLayout && Array.isArray(data.canvasLayout)) {
          setCanvasElements(data.canvasLayout)
        }
        // Load template component if exists
        const tempTemplate = localStorage.getItem('temp_card_template')
        if (tempTemplate) {
          const template = JSON.parse(tempTemplate)
          if (template.component) {
            setEditorMode('template')
          }
        }
        setLoading(false)
      }
    } else {
      // Load from API
      const fetchCard = async () => {
        try {
          const res = await cardsApi.getById(cardId)
          const data = res.data?.data || res.data
          setCard(data)
          setForm({
            name: data.name || '',
            title: data.title || '',
            brideName: data.brideName || '',
            groomName: data.groomName || '',
            weddingDate: data.weddingDate?.split('T')[0] || '',
            location: data.location || '',
            story: data.story || '',
          })
          // Load canvas elements if exists
          if (data.canvasLayout && Array.isArray(data.canvasLayout)) {
            setCanvasElements(data.canvasLayout)
          }
        } catch {
          toast.error('Không thể tải thông tin thiệp')
        } finally {
          setLoading(false)
        }
      }
      fetchCard()
    }
  }, [cardId])

  const handleSave = async () => {
    setSaving(true)
    try {
      if (isTempCard) {
        // Lưu vào localStorage cho temp card
        const updatedCard: Card = {
          id: cardId,
          name: form.name,
          title: form.title,
          slug: card?.slug || '',
          brideName: form.brideName,
          groomName: form.groomName,
          weddingDate: form.weddingDate,
          location: form.location,
          story: form.story,
          content: card?.content,
          theme: card?.theme,
          templateId: card?.templateId,
          published: false,
          views: card?.views || 0,
          canvasLayout: canvasElements,
          createdAt: card?.createdAt || new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        }
        localStorage.setItem('temp_card', JSON.stringify(updatedCard))
        setCard(updatedCard)
        toast.success('Đã lưu thay đổi (local)')
      } else {
        // Lưu lên server cho card đã đăng ký
        await updateCard(cardId, form)
        toast.success('Đã lưu thay đổi')
      }
    } catch {
      toast.error('Không thể lưu. Vui lòng thử lại.')
    } finally {
      setSaving(false)
    }
  }

  const handleCanvasSave = async (elements: CanvasElement[]) => {
    setCanvasElements(elements)
    try {
      if (isTempCard) {
        // Lưu vào localStorage cho temp card
        const updatedCard: Card = {
          id: cardId,
          name: card?.name || '',
          title: card?.title || '',
          slug: card?.slug || '',
          brideName: card?.brideName || '',
          groomName: card?.groomName || '',
          weddingDate: card?.weddingDate,
          location: card?.location || '',
          story: card?.story || '',
          content: card?.content,
          theme: card?.theme,
          templateId: card?.templateId,
          published: false,
          views: card?.views || 0,
          canvasLayout: elements,
          createdAt: card?.createdAt || new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        }
        localStorage.setItem('temp_card', JSON.stringify(updatedCard))
        setCard(updatedCard)
        toast.success('Đã lưu canvas layout (local)')
      } else {
        // Lưu lên server cho card đã đăng ký
        await cardsApi.update(cardId, { canvasLayout: elements })
        toast.success('Đã lưu canvas layout')
      }
    } catch {
      toast.error('Không thể lưu canvas. Vui lòng thử lại.')
    }
  }

  const handleHtmlTemplateSave = async (data: any) => {
    setSaving(true)
    try {
      if (isTempCard) {
        // Lưu vào localStorage cho temp card
        const updatedCard: Card = {
          id: cardId,
          name: card?.name || '',
          title: card?.title || '',
          slug: card?.slug || '',
          brideName: data.cardData.brideName,
          groomName: data.cardData.groomName,
          weddingDate: data.cardData.weddingDate,
          location: data.cardData.location,
          story: card?.story || '',
          content: { htmlContent: data.htmlContent },
          theme: card?.theme,
          templateId: card?.templateId,
          published: false,
          views: card?.views || 0,
          canvasLayout: card?.canvasLayout,
          createdAt: card?.createdAt || new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        }
        localStorage.setItem('temp_card', JSON.stringify(updatedCard))
        setCard(updatedCard)
        toast.success('Đã lưu template (local)')
      } else {
        // Lưu lên server cho card đã đăng ký
        await cardsApi.update(cardId, {
          brideName: data.cardData.brideName,
          groomName: data.cardData.groomName,
          weddingDate: data.cardData.weddingDate,
          location: data.cardData.location,
          htmlContent: data.htmlContent,
        })
        toast.success('Đã lưu template!')
      }
    } catch {
      toast.error('Không thể lưu template')
    } finally {
      setSaving(false)
    }
  }

  const handlePublish = async () => {
    if (!card) return
    
    // Check authentication
    const token = localStorage.getItem('wedding_token')
    const user = localStorage.getItem('wedding_user')
    const isAuth = !!token && !!user
    
    if (!isAuth) {
      // Nếu chưa đăng nhập, redirect đến login với callback
      toast.error('Bạn cần đăng nhập để xuất bản thiệp')
      localStorage.setItem('redirect_after_login', `/dashboard/editor/${cardId}?action=publish`)
      window.location.href = '/login'
      return
    }
    
    if (isTempCard) {
      // Nếu là temp card, cần sync lên server trước khi publish
      setPublishing(true)
      try {
        const res = await cardsApi.create({
          name: card.name,
          templateId: card.templateId,
          brideName: card.brideName,
          groomName: card.groomName,
          weddingDate: card.weddingDate,
          location: card.location,
          story: card.story,
          content: card.content,
          theme: card.theme,
          canvasLayout: card.canvasLayout,
          published: false,
        })
        const newCard = res.data?.data || res.data
        
        // Xóa temp card từ localStorage
        localStorage.removeItem('temp_card')
        localStorage.removeItem('temp_card_template')
        
        // Redirect đến card mới và publish
        toast.success('Đã đồng bộ thiệp lên server!')
        window.location.href = `/dashboard/editor/${newCard.id}?action=publish`
        return
      } catch {
        toast.error('Không thể đồng bộ thiệp. Vui lòng thử lại.')
        setPublishing(false)
        return
      }
    }
    
    setPublishing(true)
    try {
      await cardsApi.publish(cardId)
      setCard({ ...card, published: true })
      toast.success('Đã xuất bản thiệp!')
      // Redirect đến payment page
      window.location.href = `/dashboard/payment/${cardId}`
    } catch {
      toast.error('Không thể xuất bản. Vui lòng thử lại.')
    } finally {
      setPublishing(false)
    }
  }

  const toggleBlock = (type: string) => {
    setActiveBlocks((prev) =>
      prev.includes(type) ? prev.filter((b) => b !== type) : [...prev, type]
    )
  }

  // Sync form data to localStorage for real-time preview
  useEffect(() => {
    if (isTempCard) {
      const tempCard = localStorage.getItem('temp_card')
      if (tempCard) {
        const data = JSON.parse(tempCard)
        const updatedCard = {
          ...data,
          brideName: form.brideName,
          groomName: form.groomName,
          weddingDate: form.weddingDate,
          location: form.location,
          story: form.story,
        }
        localStorage.setItem('temp_card', JSON.stringify(updatedCard))
      }
    }
  }, [form, isTempCard])

  // Sync canvas elements to localStorage for real-time preview
  useEffect(() => {
    if (isTempCard) {
      const tempCard = localStorage.getItem('temp_card')
      if (tempCard) {
        const data = JSON.parse(tempCard)
        const updatedCard = {
          ...data,
          canvasLayout: canvasElements,
        }
        localStorage.setItem('temp_card', JSON.stringify(updatedCard))
      }
    }
  }, [canvasElements, isTempCard])

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    )
  }

  return (
    <div className="flex flex-col h-full p-6 lg:p-8 relative z-10">
      {/* Toolbar - Row 1: Back + Title + Action Buttons */}
      <div className="flex items-center gap-2 px-4 py-2 bg-card border-b border-border sticky top-0 z-50 pointer-events-auto">
        {/* Left: Back + Title */}
        <Button variant="ghost" size="sm" asChild className="shrink-0 gap-1">
          <Link href="/dashboard">
            <ArrowLeft className="w-4 h-4" />
            <span className="hidden sm:inline text-sm">Quay lại</span>
          </Link>
        </Button>

        <div className="hidden sm:block w-px h-5 bg-border mx-1 shrink-0" />

        <div className="flex-1 min-w-0">
          <h1 className="font-semibold text-sm truncate text-foreground">{form.name || 'Thiệp cưới'}</h1>
        </div>

        {/* Right: Status + Actions */}
        <div className="flex items-center gap-2 shrink-0">
          <Badge
            variant={card?.published ? 'default' : 'secondary'}
            className="text-xs hidden lg:inline-flex"
          >
            {card?.published ? 'Đã xuất bản' : 'Bản nháp'}
          </Badge>

          <Button
            size="sm"
            variant="outline"
            onClick={handleSave}
            disabled={saving}
            className="h-8 px-3"
          >
            {saving ? (
              <Loader2 className="w-3 h-3 animate-spin" />
            ) : (
              <Save className="w-3 h-3" />
            )}
            <span className="ml-1.5 hidden sm:inline">Lưu</span>
          </Button>

          {!card?.published && (
            <Button
              size="sm"
              onClick={handlePublish}
              disabled={publishing}
              className="h-8 px-3"
            >
              {publishing ? (
                <Loader2 className="w-3 h-3 animate-spin" />
              ) : (
                <Send className="w-3 h-3" />
              )}
              <span className="ml-1.5 hidden sm:inline">Xuất bản</span>
            </Button>
          )}

          {card?.published && (
            <Button size="sm" variant="outline" asChild className="h-8 px-3">
              <Link href={`/${card.slug}`} target="_blank">
                <Eye className="w-3 h-3" />
                <span className="ml-1.5 hidden sm:inline">Xem</span>
              </Link>
            </Button>
          )}
        </div>
      </div>

      {/* Toolbar - Row 2: Mode Tabs (always visible, centered) */}
      <div className="flex items-center justify-center bg-background border-b border-border px-4 py-2 gap-1 sticky top-[40px] z-40">
        <button
          className={`px-4 py-1.5 text-sm rounded-md font-medium transition-all whitespace-nowrap border ${
            editorMode === 'form'
              ? 'bg-primary text-primary-foreground border-primary shadow'
              : 'bg-card text-foreground border-border hover:bg-muted'
          }`}
          onClick={() => setEditorMode('form')}
        >
          Form
        </button>
        <button
          className={`px-4 py-1.5 text-sm rounded-md font-medium transition-all whitespace-nowrap border flex items-center gap-1.5 ${
            editorMode === 'canvas'
              ? 'bg-primary text-primary-foreground border-primary shadow'
              : 'bg-card text-foreground border-border hover:bg-muted'
          }`}
          onClick={() => setEditorMode('canvas')}
        >
          <Layout className="w-3.5 h-3.5" />
          Canvas
        </button>
        {card?.templateId && (
          <button
            className={`px-4 py-1.5 text-sm rounded-md font-medium transition-all whitespace-nowrap border ${
              editorMode === 'html'
                ? 'bg-primary text-primary-foreground border-primary shadow'
                : 'bg-card text-foreground border-border hover:bg-muted'
            }`}
            onClick={() => setEditorMode('html')}
          >
            Template
          </button>
        )}
        <button
          className={`px-4 py-1.5 text-sm rounded-md font-medium transition-all whitespace-nowrap border flex items-center gap-1.5 ${
            editorMode === 'template'
              ? 'bg-primary text-primary-foreground border-primary shadow'
              : 'bg-card text-foreground border-border hover:bg-muted'
          }`}
          onClick={() => setEditorMode('template')}
        >
          <Eye className="w-3.5 h-3.5" />
          Preview
        </button>
      </div>

      <div className="flex flex-1 overflow-hidden">
        {editorMode === 'form' ? (
          /* Form Editor */
          <>
            {/* Left Panel - Editor */}
            <div className="w-80 bg-card border-r border-border overflow-y-auto shrink-0">
              <Tabs defaultValue="info" className="w-full">
                <TabsList className="w-full rounded-none border-b border-border">
                  <TabsTrigger value="info" className="flex-1">Thông tin</TabsTrigger>
                  <TabsTrigger value="blocks" className="flex-1">Blocks</TabsTrigger>
                  <TabsTrigger value="theme" className="flex-1">Theme</TabsTrigger>
                </TabsList>

            <TabsContent value="info" className="p-4 space-y-4 m-0">
              <div className="space-y-2">
                <Label className="text-xs">Tên thiệp</Label>
                <Input
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="h-8 text-sm"
                />
              </div>
              <div className="space-y-2">
                <Label className="text-xs">Tiêu đề thiệp</Label>
                <Input
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  placeholder="Chúng tôi kết hôn!"
                  className="h-8 text-sm"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-2">
                  <Label className="text-xs">Tên cô dâu</Label>
                  <Input
                    value={form.brideName}
                    onChange={(e) => setForm({ ...form, brideName: e.target.value })}
                    className="h-8 text-sm"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-xs">Tên chú rể</Label>
                  <Input
                    value={form.groomName}
                    onChange={(e) => setForm({ ...form, groomName: e.target.value })}
                    className="h-8 text-sm"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label className="text-xs">Ngày cưới</Label>
                <Input
                  type="date"
                  value={form.weddingDate}
                  onChange={(e) => setForm({ ...form, weddingDate: e.target.value })}
                  className="h-8 text-sm"
                />
              </div>
              <div className="space-y-2">
                <Label className="text-xs">Địa điểm</Label>
                <Input
                  value={form.location}
                  onChange={(e) => setForm({ ...form, location: e.target.value })}
                  placeholder="Nhà hàng tiệc cưới..."
                  className="h-8 text-sm"
                />
              </div>
              <div className="space-y-2">
                <Label className="text-xs">Câu chuyện tình yêu</Label>
                <Textarea
                  value={form.story}
                  onChange={(e) => setForm({ ...form, story: e.target.value })}
                  placeholder="Kể câu chuyện của hai bạn..."
                  className="text-sm min-h-[100px]"
                />
              </div>
            </TabsContent>

            <TabsContent value="blocks" className="p-4 m-0">
              <p className="text-xs text-muted-foreground mb-3">Bật/tắt các section trên thiệp</p>
              <div className="space-y-2">
                {BLOCK_TYPES.map(({ type, label, icon }) => (
                  <div
                    key={type}
                    className={`flex items-center justify-between p-3 rounded-lg border cursor-pointer transition-colors ${
                      activeBlocks.includes(type)
                        ? 'border-primary bg-primary/5'
                        : 'border-border hover:bg-muted'
                    }`}
                    onClick={() => toggleBlock(type)}
                  >
                    <div className="flex items-center gap-2">
                      <span className="text-sm">{icon}</span>
                      <span className="text-sm font-medium">{label}</span>
                    </div>
                    <div className={`w-4 h-4 rounded-full border-2 ${
                      activeBlocks.includes(type)
                        ? 'bg-primary border-primary'
                        : 'border-muted-foreground/30'
                    }`} />
                  </div>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="theme" className="p-4 m-0">
              <p className="text-xs text-muted-foreground mb-3">Màu sắc và phong cách</p>
              <div className="space-y-3">
                <Label className="text-xs">Màu chủ đạo</Label>
                <div className="grid grid-cols-5 gap-2">
                  {['#be4b6e', '#d4956a', '#6a9eb5', '#7b9e6a', '#9e6ab5'].map((color) => (
                    <button
                      key={color}
                      className="w-8 h-8 rounded-full border-2 border-transparent hover:border-foreground/30 transition-all"
                      style={{ backgroundColor: color }}
                      title={color}
                    />
                  ))}
                </div>
                <Label className="text-xs mt-3">Font chữ</Label>
                <div className="space-y-1">
                  {['Playfair Display', 'Cormorant', 'Great Vibes'].map((font) => (
                    <button
                      key={font}
                      className="w-full text-left px-3 py-2 rounded-lg border border-border hover:bg-muted text-sm"
                    >
                      {font}
                    </button>
                  ))}
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>

        {/* Right Panel - Preview */}
        <div className="flex-1 bg-muted/30 overflow-y-auto">
          <div className="flex items-center justify-center gap-2 py-4 border-b border-border bg-background">
            <Button
              size="sm"
              variant={preview === 'desktop' ? 'default' : 'ghost'}
              onClick={() => setPreview('desktop')}
            >
              <Monitor className="w-4 h-4 mr-1" />
              Desktop
            </Button>
            <Button
              size="sm"
              variant={preview === 'mobile' ? 'default' : 'ghost'}
              onClick={() => setPreview('mobile')}
            >
              <Smartphone className="w-4 h-4 mr-1" />
              Mobile
            </Button>
          </div>

          <div className="flex items-start justify-center p-6">
            <div
              className={`bg-white shadow-xl rounded-2xl overflow-hidden transition-all ${
                preview === 'mobile' ? 'w-[390px]' : 'w-full max-w-2xl'
              }`}
            >
              {/* Preview Header */}
              <div className="bg-primary px-8 py-16 text-center text-primary-foreground">
                <p className="text-sm tracking-widest uppercase mb-2 opacity-80">
                  Trân trọng kính mời
                </p>
                <h2 className="text-4xl font-serif font-bold mb-2">
                  {form.brideName || 'Cô Dâu'} &amp; {form.groomName || 'Chú Rể'}
                </h2>
                <p className="text-lg opacity-90 mt-4">{form.title || 'Chúng tôi kết hôn!'}</p>
                {form.weddingDate && (
                  <p className="mt-3 text-sm opacity-80">
                    {new Date(form.weddingDate).toLocaleDateString('vi-VN', {
                      weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
                    })}
                  </p>
                )}
                {form.location && (
                  <p className="mt-1 text-sm opacity-80">📍 {form.location}</p>
                )}
              </div>

              {/* Story */}
              {form.story && (
                <div className="px-8 py-8 text-center border-b">
                  <h3 className="font-serif text-xl font-semibold mb-4 text-foreground">Chuyện tình của chúng tôi</h3>
                  <p className="text-muted-foreground leading-relaxed text-sm">{form.story}</p>
                </div>
              )}

              {/* Active Blocks preview */}
              {activeBlocks.includes('rsvp') && (
                <div className="px-8 py-6 border-b bg-muted/20">
                  <h3 className="font-serif text-lg font-semibold text-center mb-4">Xác nhận tham dự</h3>
                  <div className="space-y-2">
                    <div className="h-8 bg-muted rounded-md" />
                    <div className="h-8 bg-muted rounded-md" />
                    <div className="h-9 bg-primary/20 rounded-md" />
                  </div>
                </div>
              )}
              {activeBlocks.includes('wishes') && (
                <div className="px-8 py-6 border-b bg-muted/20">
                  <h3 className="font-serif text-lg font-semibold text-center mb-4">Lời chúc mừng</h3>
                  <div className="space-y-2">
                    {[...Array(2)].map((_, i) => (
                      <div key={i} className="h-12 bg-muted rounded-lg" />
                    ))}
                  </div>
                </div>
              )}
              {activeBlocks.includes('gifts') && (
                <div className="px-8 py-6">
                  <h3 className="font-serif text-lg font-semibold text-center mb-4">Quà tặng</h3>
                  <div className="w-24 h-24 bg-muted rounded-lg mx-auto" />
                </div>
              )}
            </div>
          </div>
        </div>
          </>
        ) : editorMode === 'canvas' ? (
          /* Canvas Editor */
          <CanvasEditor cardId={cardId} onSave={handleCanvasSave} initialElements={canvasElements} />
        ) : editorMode === 'html' && card?.templateId ? (
          /* HTML Template Editor */
          <HtmlTemplateEditor 
            templateId={card.templateId} 
            cardId={cardId}
            onSave={handleHtmlTemplateSave}
          />
        ) : editorMode === 'template' ? (
          /* Template Preview Mode */
          <div className="flex-1 bg-muted/30 overflow-y-auto">
            <div className="flex items-center justify-center gap-2 py-4 border-b border-border bg-background sticky top-0 z-30">
              <Button
                size="sm"
                variant={preview === 'desktop' ? 'default' : 'ghost'}
                onClick={() => setPreview('desktop')}
              >
                <Monitor className="w-4 h-4 mr-1" />
                Desktop
              </Button>
              <Button
                size="sm"
                variant={preview === 'mobile' ? 'default' : 'ghost'}
                onClick={() => setPreview('mobile')}
              >
                <Smartphone className="w-4 h-4 mr-1" />
                Mobile
              </Button>
            </div>
            <div className="flex items-start justify-center p-6 min-h-0">
              <div
                className={`bg-white shadow-xl rounded-2xl overflow-hidden transition-all ${
                  preview === 'mobile' ? 'w-[390px] min-h-[800px]' : 'w-full max-w-2xl min-h-screen'
                }`}
              >
                <Suspense fallback={<div className="flex items-center justify-center h-full"><Loader2 className="w-8 h-8 animate-spin text-muted-foreground" /></div>}>
                  {(() => {
                    const tempTemplate = localStorage.getItem('temp_card_template')
                    if (tempTemplate) {
                      const template = JSON.parse(tempTemplate)
                      const TemplateComponent = template.component ? TEMPLATE_COMPONENTS[template.component] : null
                      if (TemplateComponent) {
                        return (
                          <div className="w-full h-full overflow-auto">
                            {template.htmlFile ? (
                              <TemplateComponent htmlFile={template.htmlFile} />
                            ) : (
                              <TemplateComponent
                                brideName={form.brideName || undefined}
                                groomName={form.groomName || undefined}
                                weddingDate={form.weddingDate || undefined}
                                location={form.location || undefined}
                                story={form.story || undefined}
                              />
                            )}
                          </div>
                        )
                      }
                    }
                    return <div className="p-8 text-center text-muted-foreground">Không có template</div>
                  })()}
                </Suspense>
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  )
}
