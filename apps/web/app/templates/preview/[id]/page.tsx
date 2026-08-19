'use client'
import { useEffect, useState, lazy, Suspense } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { ArrowLeft, Crown, Heart, Share2, Download, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Skeleton } from '@/components/ui/skeleton'
import Navbar from '@/components/layout/Footer'
import { templatesApi } from '@/lib/api'
import type { Template } from '@/lib/store'
import { toast } from 'sonner'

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
}

const MOCK_TEMPLATES: Template[] = [
  {
    id: 'anhtuvadieunhi',
    name: 'Anh Tú & Diệu Nhi',
    thumbnail: 'https://picsum.photos/seed/anhtuvadieunhi/400/300',
    component: 'IframeTemplate',
    htmlFile: 'ANHTUVADIEUNHI/www.ewedinvite.site/AnhTuvaDieuNhi.html',
    description: 'Mẫu thiệp Anh Tú & Diệu Nhi',
    category: 'Lãng mạn',
    isPremium: false,
    status: 'approved' as const,
  },
  {
    id: 'tuvanhi',
    name: 'Tú & Nhi',
    thumbnail: 'https://picsum.photos/seed/tuvanhi/400/300',
    component: 'IframeTemplate',
    htmlFile: 'TUVANHI/www.ewedinvite.site/TuvaNhi.html',
    description: 'Mẫu thiệp Tú & Nhi',
    category: 'Lãng mạn',
    isPremium: false,
    status: 'approved' as const,
  },
  {
    id: 'thiepmaucoban',
    name: 'Thiệp Mẫu Cơ Bản',
    thumbnail: 'https://picsum.photos/seed/thiepmaucoban/400/300',
    component: 'IframeTemplate',
    htmlFile: 'THIEPMAUCOBAN/www.ewedinvite.site/THIEPMAUCOBAN.html',
    description: 'Mẫu thiệp cơ bản đơn giản',
    category: 'Tối giản',
    isPremium: false,
    status: 'approved' as const,
  },
  {
    id: 'thiepmaudovang',
    name: 'Thiệp Mẫu Đỏ Vàng',
    thumbnail: 'https://picsum.photos/seed/thiepmaudovang/400/300',
    component: 'IframeTemplate',
    htmlFile: 'THIEPMAUDOVANG/www.ewedinvite.site/THIEPMAUDOVANG.html',
    description: 'Mẫu thiệp đỏ vàng sang trọng',
    category: 'Sang trọng',
    isPremium: false,
    status: 'approved' as const,
  },
  {
    id: 'thiepmauhosen',
    name: 'Thiệp Mẫu Hoa Sen',
    thumbnail: 'https://picsum.photos/seed/thiepmauhosen/400/300',
    component: 'IframeTemplate',
    htmlFile: 'THIEPMAUHOASEN/www.ewedinvite.site/THIEPMAUHOASEN.html',
    description: 'Mẫu thiệp hoa sen đẹp',
    category: 'Thiên nhiên',
    isPremium: false,
    status: 'approved' as const,
  },
  {
    id: 'mauthiepgiay',
    name: 'Mẫu Thiệp Giấy',
    thumbnail: 'https://picsum.photos/seed/mauthiepgiay/400/300',
    component: 'IframeTemplate',
    htmlFile: 'MAUTHIEPGIAY/www.ewedinvite.site/MAUTHIEPGIAY.html',
    description: 'Mẫu thiệp giấy truyền thống',
    category: 'Truyền thống',
    isPremium: false,
    status: 'approved' as const,
  },
  {
    id: 'mauhoadobe',
    name: 'Mẫu Hoa Đỏ Be',
    thumbnail: 'https://picsum.photos/seed/mauhoadobe/400/300',
    component: 'IframeTemplate',
    htmlFile: 'MAUHOADOBE/www.ewedinvite.site/MAUHOADOBE.html',
    description: 'Mẫu thiệp hoa đỏ be',
    category: 'Lãng mạn',
    isPremium: false,
    status: 'approved' as const,
  },
  {
    id: 'thiepdomocnau',
    name: 'Thiệp Đỏ Mộc Nâu',
    thumbnail: 'https://picsum.photos/seed/thiepdomocnau/400/300',
    component: 'IframeTemplate',
    htmlFile: 'THIEPDOMOCNAU/www.ewedinvite.site/THIEPDOMOCNAU.html',
    description: 'Mẫu thiệp đỏ mộc nâu',
    category: 'Cổ điển',
    isPremium: false,
    status: 'approved' as const,
  },
  {
    id: 'thiepmauxanhla',
    name: 'Thiệp Mẫu Xanh Lá',
    thumbnail: 'https://picsum.photos/seed/thiepmauxanhla/400/300',
    component: 'IframeTemplate',
    htmlFile: 'THIEPMAUXANHLA/www.ewedinvite.site/THIEPMAUXANHLA.html',
    description: 'Mẫu thiệp xanh lá',
    category: 'Thiên nhiên',
    isPremium: false,
    status: 'approved' as const,
  },
  {
    id: 'thiepmaudotrang',
    name: 'Thiệp Mẫu Đỏ Trắng',
    thumbnail: 'https://picsum.photos/seed/thiepmaudotrang/400/300',
    component: 'IframeTemplate',
    htmlFile: 'THIEPMAUDOTRANG/www.ewedinvite.site/THIEPMAUDOTRANG.html',
    description: 'Mẫu thiệp đỏ trắng',
    category: 'Truyền thống',
    isPremium: false,
    status: 'approved' as const,
  },
  {
    id: 'thiepmauxanhduong',
    name: 'Thiệp Mẫu Xanh Dương',
    thumbnail: 'https://picsum.photos/seed/thiepmauxanhduong/400/300',
    component: 'IframeTemplate',
    htmlFile: 'THIEPMAUXANHDUONG/www.ewedinvite.site/THIEPMAUXANHDUONG.html',
    description: 'Mẫu thiệp xanh dương',
    category: 'Hiện đại',
    isPremium: false,
    status: 'approved' as const,
  },
  {
    id: 'thiepmauhong',
    name: 'Thiệp Mẫu Hồng',
    thumbnail: 'https://picsum.photos/seed/thiepmauhong/400/300',
    component: 'IframeTemplate',
    htmlFile: 'THIEPMAUHONG/www.ewedinvite.site/THIEPMAUHONG.html',
    description: 'Mẫu thiệp hồng',
    category: 'Lãng mạn',
    isPremium: false,
    status: 'approved' as const,
  },
  {
    id: 'thiepmauvang',
    name: 'Thiệp Mẫu Vàng',
    thumbnail: 'https://picsum.photos/seed/thiepmauvang/400/300',
    component: 'IframeTemplate',
    htmlFile: 'THIEPMAUVANG/www.ewedinvite.site/THIEPMAUVANG.html',
    description: 'Mẫu thiệp vàng',
    category: 'Sang trọng',
    isPremium: false,
    status: 'approved' as const,
  },
  {
    id: 'thiepmaudokhonganh',
    name: 'Thiệp Mẫu Đỏ Không Ảnh',
    thumbnail: 'https://picsum.photos/seed/thiepmaudokhonganh/400/300',
    component: 'IframeTemplate',
    htmlFile: 'THIEPMAUDOKHONGANH/www.ewedinvite.site/THIEPMAUDOKHONGANH.html',
    description: 'Mẫu thiệp đỏ không ảnh',
    category: 'Tối giản',
    isPremium: false,
    status: 'approved' as const,
  },
  {
    id: 'thiepmautrangxanhduong',
    name: 'Thiệp Mẫu Trắng Xanh Dương',
    thumbnail: 'https://picsum.photos/seed/thiepmautrangxanhduong/400/300',
    component: 'IframeTemplate',
    htmlFile: 'THIEPMAUTRANGXANHDUONG/www.ewedinvite.site/THIEPMAUTRANGXANHDUONG.html',
    description: 'Mẫu thiệp trắng xanh dương',
    category: 'Hiện đại',
    isPremium: false,
    status: 'approved' as const,
  },
  {
    id: 'mauvangxanh',
    name: 'Mẫu Vàng Xanh',
    thumbnail: 'https://picsum.photos/seed/mauvangxanh/400/300',
    component: 'IframeTemplate',
    htmlFile: 'MAUVANGXANH/www.ewedinvite.site/MAUVANGXANH.html',
    description: 'Mẫu thiệp vàng xanh',
    category: 'Sang trọng',
    isPremium: false,
    status: 'approved' as const,
  },
  {
    id: 'mauhoadum',
    name: 'Mẫu Hoa Rum',
    thumbnail: 'https://picsum.photos/seed/mauhoadum/400/300',
    component: 'IframeTemplate',
    htmlFile: 'MAUHOARUM/www.ewedinvite.site/MAUHOARUM.html',
    description: 'Mẫu thiệp hoa rum',
    category: 'Lãng mạn',
    isPremium: false,
    status: 'approved' as const,
  },
]

export default function TemplatePreviewPage() {
  const params = useParams()
  const router = useRouter()
  const [template, setTemplate] = useState<Template | null>(null)
  const [loading, setLoading] = useState(true)
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  useEffect(() => {
    const checkAuth = () => {
      const token = localStorage.getItem('wedding_token')
      const user = localStorage.getItem('wedding_user')
      setIsAuthenticated(!!token && !!user)
    }
    checkAuth()
    window.addEventListener('storage', checkAuth)
    return () => window.removeEventListener('storage', checkAuth)
  }, [])

  useEffect(() => {
    const fetchTemplate = async () => {
      try {
        const res = await templatesApi.getAll()
        const templates = res.data?.data || res.data || []
        const found = templates.find((t: Template) => t.id === params.id)
        setTemplate(found || null)
      } catch {
        // Fallback to mock templates
        const found = MOCK_TEMPLATES.find((t: Template) => t.id === params.id)
        setTemplate(found || null)
      } finally {
        setLoading(false)
      }
    }
    fetchTemplate()
  }, [params.id])

  const handleUseTemplate = () => {
    if (!template) return
    
    const cardId = `temp-${Date.now()}`
    const cardData = {
      id: cardId,
      name: `${template.name} - Thiệp cưới`,
      templateId: template.id,
      templateName: template.name,
      published: false,
      brideName: '',
      groomName: '',
      weddingDate: '',
      location: '',
      story: '',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
    
    localStorage.setItem('temp_card', JSON.stringify(cardData))
    localStorage.setItem('temp_card_template', JSON.stringify(template))
    
    toast.success('Đã tạo thiệp từ mẫu!')
    router.push(`/editor/${cardId}`)
  }

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: template?.name,
        text: `Xem mẫu thiệp ${template?.name} đẹp này!`,
        url: window.location.href,
      })
    } else {
      navigator.clipboard.writeText(window.location.href)
      toast.success('Đã copy link!')
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <div className="max-w-4xl mx-auto px-4 py-8">
          <Skeleton className="h-8 w-32 mb-6" />
          <Skeleton className="h-[600px] w-full rounded-xl" />
        </div>
      </div>
    )
  }

  if (!template) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <Heart className="w-16 h-16 text-muted-foreground/30 mx-auto mb-4" />
          <h2 className="text-xl font-semibold mb-2">Không tìm thấy mẫu thiệp</h2>
          <Button onClick={() => router.push('/templates')}>Quay lại danh sách</Button>
        </div>
      </div>
    )
  }

  const TemplateComponent = template.component ? TEMPLATE_COMPONENTS[template.component] : null

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <Button variant="ghost" size="sm" onClick={() => router.back()}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Quay lại
          </Button>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={handleShare}>
              <Share2 className="w-4 h-4 mr-2" />
              Chia sẻ
            </Button>
          </div>
        </div>
      </div>

      {/* Preview */}
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="mb-6">
          <div className="flex items-center gap-3 mb-2">
            <h1 className="text-3xl font-serif font-bold">{template.name}</h1>
            {template.isPremium && (
              <Badge className="bg-amber-500 text-white border-0">
                <Crown className="w-3 h-3 mr-1" />
                Premium
              </Badge>
            )}
          </div>
          <p className="text-muted-foreground">{template.description}</p>
          <div className="flex gap-2 mt-3">
            <Badge variant="secondary">{template.category}</Badge>
            {template.isPremium ? (
              <span className="text-xs text-amber-600 font-medium">Trả phí</span>
            ) : (
              <span className="text-xs text-green-600 font-medium">Miễn phí</span>
            )}
          </div>
        </div>

        {/* Template Preview with React Component */}
        <div className="bg-muted/30 rounded-xl p-8 mb-6">
          <div className="aspect-[3/4] bg-white rounded-lg shadow-lg overflow-hidden max-w-2xl mx-auto">
            {template.htmlFile ? (
              <iframe
                src={`/templates/${template.htmlFile}`}
                className="w-full h-full border-0"
                title={template.name}
              />
            ) : TemplateComponent ? (
              <Suspense fallback={<div className="flex items-center justify-center h-full"><Loader2 className="w-8 h-8 animate-spin text-muted-foreground" /></div>}>
                <div className="w-full h-full overflow-auto">
                  <TemplateComponent />
                </div>
              </Suspense>
            ) : (
              <img
                src={template.thumbnail || `https://picsum.photos/seed/${template.id}/800/1200`}
                alt={template.name}
                className="w-full h-full object-cover"
              />
            )}
          </div>
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="bg-card rounded-lg border border-border p-4 text-center">
            <Heart className="w-8 h-8 text-primary mx-auto mb-2" />
            <h3 className="font-semibold mb-1">Thiết kế đẹp</h3>
            <p className="text-sm text-muted-foreground">Mẫu thiết kế tinh tế, sang trọng</p>
          </div>
          <div className="bg-card rounded-lg border border-border p-4 text-center">
            <Heart className="w-8 h-8 text-primary mx-auto mb-2" />
            <h3 className="font-semibold mb-1">Dễ chỉnh sửa</h3>
            <p className="text-sm text-muted-foreground">Tùy chỉnh nội dung dễ dàng</p>
          </div>
          <div className="bg-card rounded-lg border border-border p-4 text-center">
            <Heart className="w-8 h-8 text-primary mx-auto mb-2" />
            <h3 className="font-semibold mb-1">Responsive</h3>
            <p className="text-sm text-muted-foreground">Hiển thị đẹp trên mọi thiết bị</p>
          </div>
        </div>

        {/* CTA */}
        <div className="flex gap-4 justify-center">
          <Button size="lg" onClick={handleUseTemplate} className="min-w-[200px]">
            Dùng mẫu này
          </Button>
          <Button size="lg" variant="outline" onClick={() => router.push('/templates')}>
            Xem mẫu khác
          </Button>
        </div>
      </div>
    </div>
  )
}
