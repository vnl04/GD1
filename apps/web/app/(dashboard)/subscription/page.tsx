'use client'
import { useEffect, useState } from 'react'
import { CheckCircle2, Crown, Loader2, CreditCard } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Skeleton } from '@/components/ui/skeleton'
import { toast } from 'sonner'
import { subscriptionsApi, paymentsApi } from '@/lib/api'
import { useCardsStore } from '@/lib/store'

interface Plan {
  id: string
  name: string
  price: number
  features: string[]
  maxCards: number
}

export default function SubscriptionPage() {
  const { cards } = useCardsStore()
  const [plans, setPlans] = useState<Plan[]>([])
  const [loading, setLoading] = useState(true)
  const [subscribing, setSubscribing] = useState<string | null>(null)

  useEffect(() => {
    const fetchPlans = async () => {
      try {
        const res = await subscriptionsApi.getPlans()
        setPlans(res.data?.data || res.data || [])
      } catch {
        // Mock plans if API fails
        setPlans([
          { id: 'free', name: 'Miễn phí', price: 0, maxCards: 1, features: ['1 thiệp cưới', 'Mẫu cơ bản', 'Quản lý khách mời', 'Nhận RSVP'] },
          { id: 'basic', name: 'Basic', price: 199000, maxCards: 3, features: ['3 thiệp cưới', 'Tất cả mẫu thiệp', 'Lời chúc mừng', 'Theo dõi quà tặng'] },
          { id: 'premium', name: 'Premium', price: 399000, maxCards: -1, features: ['Không giới hạn thiệp', 'Mẫu cao cấp', 'Tên miền riêng', 'Ưu tiên hỗ trợ 24/7'] },
        ])
      } finally {
        setLoading(false)
      }
    }
    fetchPlans()
  }, [])

  const handleSubscribe = async (plan: Plan) => {
    if (plan.price === 0) { toast.info('Bạn đang dùng gói miễn phí!'); return }
    if (!cards.length) { toast.error('Vui lòng tạo thiệp cưới trước'); return }
    setSubscribing(plan.id)
    try {
      const paymentRes = await paymentsApi.checkout({
        amount: plan.price, provider: 'vnpay', planId: plan.id,
      })
      const checkoutUrl = paymentRes.data?.checkoutUrl
      if (checkoutUrl) {
        window.open(checkoutUrl, '_blank')
      } else {
        toast.success('Đã tạo yêu cầu thanh toán!')
      }
    } catch {
      toast.error('Không thể tạo thanh toán. Thử lại sau.')
    } finally {
      setSubscribing(null)
    }
  }

  const formatCurrency = (amount: number) =>
    amount === 0 ? 'Miễn phí' :
    new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount)

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-2xl font-serif font-bold">Gói đăng ký</h1>
        <p className="text-muted-foreground text-sm mt-1">Quản lý gói subscription của bạn</p>
      </div>

      {/* Current plan */}
      <div className="bg-primary/5 rounded-xl border border-primary/20 p-5">
        <div className="flex items-center gap-3">
          <Crown className="w-6 h-6 text-primary" />
          <div>
            <p className="font-semibold">Gói hiện tại: Miễn phí</p>
            <p className="text-sm text-muted-foreground">Nâng cấp để mở khóa thêm tính năng</p>
          </div>
        </div>
      </div>

      {/* Plans */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[...Array(3)].map((_, i) => <Skeleton key={i} className="h-64 rounded-xl" />)}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className={`rounded-xl border p-6 flex flex-col ${
                plan.name === 'Basic'
                  ? 'border-primary bg-primary/5 shadow-lg'
                  : 'border-border bg-card'
              }`}
            >
              {plan.name === 'Basic' && (
                <Badge className="self-start mb-3 bg-primary">Phổ biến nhất</Badge>
              )}
              <h3 className="text-lg font-serif font-bold mb-1">{plan.name}</h3>
              <p className="text-2xl font-bold text-primary mb-4">
                {formatCurrency(plan.price)}
                {plan.price > 0 && <span className="text-sm text-muted-foreground font-normal">/tháng</span>}
              </p>
              <ul className="space-y-2 mb-6 flex-1">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
              <Button
                className="w-full"
                variant={plan.name === 'Basic' ? 'default' : 'outline'}
                onClick={() => handleSubscribe(plan)}
                disabled={subscribing === plan.id || plan.price === 0}
              >
                {subscribing === plan.id ? (
                  <Loader2 className="w-4 h-4 animate-spin mr-2" />
                ) : (
                  <CreditCard className="w-4 h-4 mr-2" />
                )}
                {plan.price === 0 ? 'Đang dùng' : 'Đăng ký ngay'}
              </Button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
