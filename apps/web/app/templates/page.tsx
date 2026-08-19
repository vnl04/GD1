'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Search, Crown, Heart, ArrowRight, Loader2, Sparkles, Eye } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Skeleton } from '@/components/ui/skeleton'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import { templatesApi, cardsApi } from '@/lib/api'
import type { Template } from '@/lib/store'
import { toast } from 'sonner'

const CATEGORIES = ['Tất cả', 'Cổ điển', 'Hiện đại', 'Thiên nhiên', 'Lãng mạn', 'Tối giản']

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

export default function TemplatesPage() {
  const router = useRouter()
  const [templates, setTemplates] = useState<Template[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [activeCategory, setActiveCategory] = useState('Tất cả')
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [creatingCard, setCreatingCard] = useState<string | null>(null)

  useEffect(() => {
    // Check authentication status
    const checkAuth = () => {
      const token = localStorage.getItem('wedding_token')
      const user = localStorage.getItem('wedding_user')
      const isAuth = !!token && !!user
      console.log('Authentication check:', { hasToken: !!token, hasUser: !!user, isAuth })
      setIsAuthenticated(isAuth)
    }
    
    checkAuth()
    
    // Listen for storage changes (in case user logs in in another tab)
    window.addEventListener('storage', checkAuth)
    return () => window.removeEventListener('storage', checkAuth)
  }, [])

  const handleUseTemplate = async (template: Template) => {
    // Cho phép tạo card mà không cần đăng nhập
    // Dữ liệu sẽ được lưu vào localStorage
    const cardId = `temp-${Date.now()}`
    
    console.log('handleUseTemplate called with template:', template)
    
    setCreatingCard(template.id)
    try {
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
      
      // Lưu vào localStorage
      localStorage.setItem('temp_card', JSON.stringify(cardData))
      localStorage.setItem('temp_card_template', JSON.stringify(template))
      
      toast.success('Đã tạo thiệp từ mẫu!')
      console.log('Redirecting to editor:', `/editor/${cardId}`)
      router.push(`/editor/${cardId}`)
    } catch (error) {
      console.error('Card creation error:', error)
      toast.error('Không thể tạo thiệp. Vui lòng thử lại.')
    } finally {
      setCreatingCard(null)
    }
  }

  useEffect(() => {
    const fetchTemplates = async () => {
      try {
        const res = await templatesApi.getAll()
        const data = res.data?.data || res.data || []
        setTemplates(data.length > 0 ? data : MOCK_TEMPLATES)
      } catch {
        setTemplates(MOCK_TEMPLATES)
      } finally {
        setLoading(false)
      }
    }
    fetchTemplates()
  }, [])

  const filtered = templates.filter((t) => {
    const matchSearch = t.name.toLowerCase().includes(search.toLowerCase())
    const matchCat = activeCategory === 'Tất cả' || t.category === activeCategory
    return matchSearch && matchCat
  })

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        {/* Header */}
        <section className="relative py-20 md:py-28 text-center overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-rose-100 via-pink-50 to-purple-100" />
          <div className="absolute inset-0 opacity-30">
            <div className="absolute top-10 left-10 w-72 h-72 bg-rose-400 rounded-full mix-blend-multiply filter blur-xl animate-blob" />
            <div className="absolute top-10 right-10 w-72 h-72 bg-purple-400 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-2000" />
            <div className="absolute -bottom-8 left-20 w-72 h-72 bg-pink-400 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-4000" />
          </div>
          <div className="relative max-w-4xl mx-auto px-4">
            <h1 className="text-4xl md:text-6xl font-serif font-bold bg-gradient-to-r from-rose-600 via-pink-600 to-purple-600 bg-clip-text text-transparent mb-6">
              Mẫu Thiệp Cưới Đẹp
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
              Hàng trăm mẫu thiệp cưới online đẹp, được thiết kế tinh tế cho ngày trọng đại của bạn. Chỉ từ 149K
            </p>
            <div className="flex flex-wrap justify-center gap-4 mb-10">
              <Button size="lg" className="bg-gradient-to-r from-rose-600 to-pink-600 hover:from-rose-700 hover:to-pink-700 text-white shadow-lg">
                <Heart className="w-5 h-5 mr-2" />
                Xem Mẫu Thiệp
              </Button>
              <Button size="lg" variant="outline" className="border-rose-300 text-rose-700 hover:bg-rose-50">
                <Sparkles className="w-5 h-5 mr-2" />
                Tính Năng
              </Button>
            </div>
            <div className="max-w-md mx-auto px-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Tìm kiếm mẫu thiệp..."
                  className="pl-9 h-12 border-rose-200 focus:border-rose-400 focus:ring-rose-200"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
            </div>
          </div>
        </section>

        {/* Category filter */}
        <div className="sticky top-16 z-10 bg-background border-b border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex gap-2 overflow-x-auto no-scrollbar">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`shrink-0 px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
                  activeCategory === cat
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-muted text-muted-foreground hover:bg-muted/70'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="rounded-xl overflow-hidden border border-border">
                  <Skeleton className="h-52 w-full" />
                  <div className="p-4 space-y-2">
                    <Skeleton className="h-4 w-3/4" />
                    <Skeleton className="h-3 w-1/2" />
                  </div>
                </div>
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-20">
              <Heart className="w-12 h-12 text-muted-foreground/30 mx-auto mb-4" />
              <p className="text-muted-foreground">Không tìm thấy mẫu thiệp phù hợp.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filtered.map((template) => (
                <div
                  key={template.id}
                  className="group relative rounded-2xl overflow-hidden border border-rose-200 bg-white hover:shadow-2xl hover:shadow-rose-200/50 transition-all duration-300 hover:-translate-y-1"
                >
                  <div className="relative overflow-hidden aspect-[3/4]">
                    {template.htmlFile ? (
                      <iframe
                        src={`/templates/${template.htmlFile}`}
                        className="w-full h-full border-0 scale-75 origin-top"
                        title={template.name}
                        loading="lazy"
                      />
                    ) : (
                      <img
                        src={template.thumbnail || `https://picsum.photos/seed/${template.id}/400/300`}
                        alt={template.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    {template.isPremium && (
                      <div className="absolute top-4 right-4 z-10">
                        <Badge className="bg-gradient-to-r from-amber-500 to-amber-600 text-white border-0 shadow-lg">
                          <Crown className="w-3 h-3 mr-1" />
                          Premium
                        </Badge>
                      </div>
                    )}
                    <div className="absolute inset-0 flex items-center justify-center gap-3 opacity-0 group-hover:opacity-100 transition-all duration-300 z-20">
                      <Button
                        size="lg"
                        variant="secondary"
                        onClick={() => router.push(`/templates/preview/${template.id}`)}
                        className="bg-white/90 hover:bg-white text-rose-700 font-semibold shadow-lg backdrop-blur-sm"
                      >
                        <Eye className="w-4 h-4 mr-2" />
                        Xem trước
                      </Button>
                      <Button
                        size="lg"
                        onClick={() => handleUseTemplate(template)}
                        disabled={creatingCard === template.id}
                        className="bg-gradient-to-r from-rose-600 to-pink-600 hover:from-rose-700 hover:to-pink-700 text-white font-semibold shadow-lg"
                      >
                        {creatingCard === template.id ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin mr-2" />
                            Đang tạo...
                          </>
                        ) : (
                          <>
                            Dùng mẫu
                            <ArrowRight className="w-4 h-4 ml-2" />
                          </>
                        )}
                      </Button>
                    </div>
                  </div>
                  <div className="p-5 bg-white">
                    <h3 className="font-bold text-lg text-foreground mb-2 group-hover:text-rose-600 transition-colors">{template.name}</h3>
                    <div className="flex items-center justify-between">
                      <Badge variant="secondary" className="bg-rose-50 text-rose-700 border-rose-200 text-xs font-medium">{template.category}</Badge>
                      {template.isPremium ? (
                        <span className="text-xs font-semibold text-amber-600 bg-amber-50 px-2 py-1 rounded-full">Trả phí</span>
                      ) : (
                        <span className="text-xs font-semibold text-green-600 bg-green-50 px-2 py-1 rounded-full">Miễn phí</span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Features Section */}
        <section className="py-16 bg-gradient-to-br from-rose-50 via-pink-50 to-purple-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-serif font-bold bg-gradient-to-r from-rose-600 to-pink-600 bg-clip-text text-transparent mb-4">
                Tính Năng Nổi Bật
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Thiệp cưới online với đầy đủ tính năng hiện đại, giúp bạn dễ dàng quản lý và gửi mời khách
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow border border-rose-100">
                <div className="w-12 h-12 bg-gradient-to-br from-rose-500 to-pink-500 rounded-xl flex items-center justify-center mb-4">
                  <Heart className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-bold text-lg mb-2">Thiết kế đẹp</h3>
                <p className="text-sm text-muted-foreground">Hàng trăm mẫu thiết kế tinh tế, sang trọng phù hợp mọi phong cách</p>
              </div>
              <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow border border-rose-100">
                <div className="w-12 h-12 bg-gradient-to-br from-pink-500 to-purple-500 rounded-xl flex items-center justify-center mb-4">
                  <Sparkles className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-bold text-lg mb-2">Tùy chỉnh dễ dàng</h3>
                <p className="text-sm text-muted-foreground">Chỉnh sửa thông tin, ảnh, màu sắc theo ý muốn của bạn</p>
              </div>
              <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow border border-rose-100">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-indigo-500 rounded-xl flex items-center justify-center mb-4">
                  <Eye className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-bold text-lg mb-2">Theo dõi xem</h3>
                <p className="text-sm text-muted-foreground">Biết được ai đã xem thiệp, dễ dàng quản lý danh sách khách</p>
              </div>
              <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow border border-rose-100">
                <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-blue-500 rounded-xl flex items-center justify-center mb-4">
                  <Crown className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-bold text-lg mb-2">Giá rẻ</h3>
                <p className="text-sm text-muted-foreground">Chỉ từ 149K, tiết kiệm so với thiệp giấy truyền thống</p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
