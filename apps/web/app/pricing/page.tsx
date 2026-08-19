import Link from 'next/link'
import { CheckCircle2, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'

const plans = [
  {
    id: 'free',
    name: 'Miễn phí',
    price: '0',
    period: 'mãi mãi',
    description: 'Hoàn hảo để bắt đầu',
    highlight: false,
    features: [
      { text: '1 thiệp cưới', included: true },
      { text: 'Mẫu cơ bản (20+)', included: true },
      { text: 'Quản lý đến 50 khách mời', included: true },
      { text: 'Nhận RSVP trực tuyến', included: true },
      { text: 'Lời chúc mừng', included: false },
      { text: 'Theo dõi quà tặng', included: false },
      { text: 'Tên miền tùy chỉnh', included: false },
      { text: 'Ưu tiên hỗ trợ', included: false },
    ],
  },
  {
    id: 'basic',
    name: 'Basic',
    price: '199,000',
    period: 'tháng',
    description: 'Phù hợp cho hầu hết các đám cưới',
    highlight: true,
    badge: 'Phổ biến nhất',
    features: [
      { text: '3 thiệp cưới', included: true },
      { text: 'Tất cả mẫu thiệp (200+)', included: true },
      { text: 'Không giới hạn khách mời', included: true },
      { text: 'Nhận RSVP trực tuyến', included: true },
      { text: 'Lời chúc mừng', included: true },
      { text: 'Theo dõi quà tặng', included: true },
      { text: 'Tên miền tùy chỉnh', included: false },
      { text: 'Ưu tiên hỗ trợ', included: false },
    ],
  },
  {
    id: 'premium',
    name: 'Premium',
    price: '399,000',
    period: 'tháng',
    description: 'Dành cho những đám cưới đặc biệt',
    highlight: false,
    features: [
      { text: 'Không giới hạn thiệp cưới', included: true },
      { text: 'Tất cả mẫu cao cấp', included: true },
      { text: 'Không giới hạn khách mời', included: true },
      { text: 'Nhận RSVP trực tuyến', included: true },
      { text: 'Lời chúc mừng', included: true },
      { text: 'Theo dõi quà tặng', included: true },
      { text: 'Tên miền tùy chỉnh', included: true },
      { text: 'Ưu tiên hỗ trợ 24/7', included: true },
    ],
  },
]

const faqs = [
  { q: 'Gói miễn phí có thực sự miễn phí không?', a: 'Có, gói miễn phí hoàn toàn không tốn chi phí và không có giới hạn thời gian sử dụng.' },
  { q: 'Tôi có thể hủy đăng ký bất cứ lúc nào không?', a: 'Có, bạn có thể hủy đăng ký bất cứ lúc nào mà không mất phí hủy.' },
  { q: 'Dữ liệu của tôi có được bảo mật không?', a: 'Chúng tôi bảo mật dữ liệu của bạn theo tiêu chuẩn SSL và không chia sẻ với bên thứ ba.' },
  { q: 'Tôi có thể nâng cấp gói bất cứ lúc nào không?', a: 'Có, bạn có thể nâng cấp hoặc hạ cấp gói subscription bất cứ lúc nào.' },
]

export default function PricingPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        {/* Header */}
        <section className="py-16 text-center" style={{ background: 'oklch(0.98 0.008 55)' }}>
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">
            Bảng Giá Đơn Giản
          </h1>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Chọn gói phù hợp với nhu cầu của bạn. Bắt đầu miễn phí, nâng cấp khi cần.
          </p>
        </section>

        {/* Plans */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {plans.map((plan) => (
              <div
                key={plan.id}
                className={`rounded-2xl border p-8 flex flex-col ${
                  plan.highlight
                    ? 'border-primary bg-primary/5 shadow-xl relative'
                    : 'border-border bg-card'
                }`}
              >
                {plan.badge && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <Badge className="bg-primary text-primary-foreground px-4">{plan.badge}</Badge>
                  </div>
                )}

                <div className="mb-6">
                  <h3 className="text-xl font-serif font-bold mb-1">{plan.name}</h3>
                  <p className="text-sm text-muted-foreground mb-4">{plan.description}</p>
                  <div className="flex items-baseline gap-1">
                    <span className="text-3xl font-bold text-foreground">{plan.price}đ</span>
                    <span className="text-muted-foreground text-sm">/{plan.period}</span>
                  </div>
                </div>

                <ul className="space-y-3 mb-8 flex-1">
                  {plan.features.map(({ text, included }) => (
                    <li key={text} className="flex items-center gap-3">
                      {included ? (
                        <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                      ) : (
                        <X className="w-4 h-4 text-muted-foreground/40 shrink-0" />
                      )}
                      <span className={`text-sm ${included ? 'text-foreground' : 'text-muted-foreground/60'}`}>
                        {text}
                      </span>
                    </li>
                  ))}
                </ul>

                <Button
                  className="w-full"
                  variant={plan.highlight ? 'default' : 'outline'}
                  size="lg"
                  asChild
                >
                  <Link href="/subscription/checkout">
                    {plan.id === 'free' ? 'Bắt đầu miễn phí' : 'Đăng ký ngay'}
                  </Link>
                </Button>
              </div>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section className="py-16 bg-muted/40">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-serif font-bold text-center mb-10">Câu hỏi thường gặp</h2>
            <div className="space-y-4">
              {faqs.map(({ q, a }) => (
                <div key={q} className="bg-card rounded-xl border border-border p-5">
                  <h4 className="font-semibold text-foreground mb-2">{q}</h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">{a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 bg-primary text-primary-foreground text-center">
          <h2 className="text-3xl font-serif font-bold mb-4">Bắt đầu ngay hôm nay</h2>
          <p className="text-primary-foreground/80 mb-8">Miễn phí mãi mãi. Không cần thẻ tín dụng.</p>
          <Button size="lg" variant="secondary" asChild>
            <Link href="/subscription/checkout">Đăng ký gói</Link>
          </Button>
        </section>
      </main>
      <Footer />
    </div>
  )
}
