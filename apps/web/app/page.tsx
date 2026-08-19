import Link from 'next/link'
import { Heart, Sparkles, Users, Gift, Star, ArrowRight, Mail, CheckCircle2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'

const features = [
  {
    icon: Sparkles,
    title: 'Mẫu thiệp đẹp',
    desc: 'Hàng trăm mẫu thiệp cưới sang trọng, được thiết kế bởi các chuyên gia hàng đầu.',
  },
  {
    icon: Users,
    title: 'Quản lý khách mời',
    desc: 'Dễ dàng quản lý danh sách khách, nhận RSVP và theo dõi trạng thái từng người.',
  },
  {
    icon: Gift,
    title: 'Theo dõi quà tặng',
    desc: 'Tích hợp thanh toán trực tuyến, theo dõi quà tặng và xuất báo cáo chi tiết.',
  },
  {
    icon: Mail,
    title: 'Lời chúc mừng',
    desc: 'Thu thập và duyệt lời chúc từ khách mời trước khi hiển thị trên thiệp.',
  },
]

const testimonials = [
  {
    name: 'Nguyễn Thanh Hương',
    role: 'Cô dâu',
    text: 'Thiệp cưới quá đẹp! Khách mời của tôi ai cũng khen. Việc quản lý RSVP cũng rất tiện lợi.',
  },
  {
    name: 'Trần Minh Khoa',
    role: 'Chú rể',
    text: 'Tiết kiệm rất nhiều chi phí in ấn. Tính năng theo dõi quà tặng giúp chúng tôi không bỏ sót bất kỳ điều gì.',
  },
  {
    name: 'Lê Thị Mai',
    role: 'Cô dâu',
    text: 'Giao diện đơn giản, dễ dùng. Chỉ mất 30 phút là tôi đã có thiệp cưới hoàn chỉnh.',
  },
]

const stats = [
  { value: '50,000+', label: 'Cặp đôi tin dùng' },
  { value: '200+', label: 'Mẫu thiệp đẹp' },
  { value: '99.9%', label: 'Uptime đảm bảo' },
  { value: '4.9/5', label: 'Đánh giá trung bình' },
]

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        {/* Hero */}
        <section className="relative overflow-hidden" style={{ background: 'oklch(0.98 0.008 55)' }}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
            <div className="text-center max-w-4xl mx-auto">
              <Badge className="mb-6 bg-primary/10 text-primary border-primary/20 hover:bg-primary/10">
                <Sparkles className="w-3 h-3 mr-1" />
                Nền tảng thiệp cưới số 1 Việt Nam
              </Badge>
              <h1 className="text-4xl md:text-6xl font-serif font-bold text-foreground mb-6 text-balance">
                Thiệp Cưới Kỹ Thuật Số{' '}
                <span className="text-primary">Đẹp &amp; Sang Trọng</span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
                Tạo thiệp cưới kỹ thuật số tuyệt đẹp, quản lý khách mời, nhận RSVP và
                theo dõi quà tặng — tất cả trong một nền tảng duy nhất.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" asChild className="text-base h-12 px-8">
                  <Link href="/templates">
                    Tạo thiệp miễn phí
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" asChild className="text-base h-12 px-8">
                  <Link href="/subscription/checkout">Đăng ký gói</Link>
                </Button>
              </div>
              <p className="mt-4 text-sm text-muted-foreground">
                Miễn phí mãi mãi. Không cần thẻ tín dụng.
              </p>
            </div>
          </div>
          {/* Decorative hearts */}
          <div className="absolute top-8 left-8 opacity-10">
            <Heart className="w-16 h-16 text-primary fill-primary" />
          </div>
          <div className="absolute bottom-8 right-8 opacity-10">
            <Heart className="w-12 h-12 text-primary fill-primary" />
          </div>
        </section>

        {/* Stats */}
        <section className="bg-primary text-primary-foreground py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              {stats.map((s) => (
                <div key={s.label}>
                  <div className="text-3xl md:text-4xl font-serif font-bold mb-1">{s.value}</div>
                  <div className="text-sm text-primary-foreground/70">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="py-20 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-14">
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">
                Mọi thứ bạn cần cho ngày cưới
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Từ thiết kế thiệp đến quản lý khách mời, chúng tôi có tất cả.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {features.map(({ icon: Icon, title, desc }) => (
                <div
                  key={title}
                  className="p-6 rounded-2xl border border-border hover:border-primary/30 hover:shadow-md transition-all bg-card"
                >
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">{title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How it works */}
        <section className="py-20 bg-muted/40">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-14">
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">
                Chỉ 3 bước đơn giản
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { step: '01', title: 'Chọn mẫu thiệp', desc: 'Duyệt qua hàng trăm mẫu thiệp đẹp và chọn mẫu phù hợp nhất với phong cách của bạn.' },
                { step: '02', title: 'Tùy chỉnh nội dung', desc: 'Thêm tên, ngày cưới, địa điểm và câu chuyện tình yêu của hai bạn vào thiệp.' },
                { step: '03', title: 'Chia sẻ với khách mời', desc: 'Gửi link thiệp cho khách mời qua Zalo, Facebook hoặc email. Nhận RSVP và lời chúc.' },
              ].map(({ step, title, desc }) => (
                <div key={step} className="text-center">
                  <div className="w-16 h-16 rounded-full bg-primary/10 border-2 border-primary/20 flex items-center justify-center mx-auto mb-4">
                    <span className="text-xl font-serif font-bold text-primary">{step}</span>
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-20 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-14">
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">
                Khách hàng nói gì?
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {testimonials.map(({ name, role, text }) => (
                <div key={name} className="p-6 rounded-2xl bg-card border border-border">
                  <div className="flex gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                    ))}
                  </div>
                  <p className="text-sm text-muted-foreground mb-4 leading-relaxed italic">&ldquo;{text}&rdquo;</p>
                  <div>
                    <p className="font-semibold text-sm">{name}</p>
                    <p className="text-xs text-muted-foreground">{role}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing teaser */}
        <section className="py-20 bg-muted/40">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-14">
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">
                Bắt đầu miễn phí
              </h2>
              <p className="text-muted-foreground">Nâng cấp khi bạn cần thêm tính năng</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {[
                { name: 'Miễn phí', price: '0đ', features: ['1 thiệp cưới', 'Mẫu cơ bản', 'Quản lý khách mời', 'Nhận RSVP'], highlight: false },
                { name: 'Basic', price: '199,000đ', features: ['3 thiệp cưới', 'Tất cả mẫu thiệp', 'Lời chúc mừng', 'Theo dõi quà tặng'], highlight: true },
                { name: 'Premium', price: '399,000đ', features: ['Không giới hạn', 'Mẫu cao cấp', 'Tên miền riêng', 'Ưu tiên hỗ trợ'], highlight: false },
              ].map(({ name, price, features, highlight }) => (
                <div
                  key={name}
                  className={`p-6 rounded-2xl border ${highlight ? 'border-primary bg-primary/5 shadow-lg' : 'border-border bg-card'}`}
                >
                  {highlight && (
                    <Badge className="mb-3 bg-primary text-primary-foreground">Phổ biến nhất</Badge>
                  )}
                  <h3 className="text-xl font-serif font-bold mb-1">{name}</h3>
                  <p className="text-2xl font-bold text-primary mb-4">{price}<span className="text-sm text-muted-foreground font-normal">/tháng</span></p>
                  <ul className="space-y-2 mb-6">
                    {features.map((f) => (
                      <li key={f} className="flex items-center gap-2 text-sm">
                        <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Button className="w-full" variant={highlight ? 'default' : 'outline'} asChild>
                    <Link href="/subscription/checkout">Bắt đầu ngay</Link>
                  </Button>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 bg-primary text-primary-foreground">
          <div className="max-w-3xl mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">
              Sẵn sàng tạo thiệp cưới?
            </h2>
            <p className="text-primary-foreground/80 mb-8 text-lg">
              Hàng ngàn cặp đôi đã tin tưởng nền tảng của chúng tôi. Bắt đầu miễn phí ngay hôm nay!
            </p>
            <Button size="lg" variant="secondary" asChild className="text-base h-12 px-8">
              <Link href="/subscription/checkout">
                Đăng ký gói
                <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </Button>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
