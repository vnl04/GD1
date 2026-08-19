'use client'
import { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { CheckCircle2, CreditCard, ArrowLeft, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Label } from '@/components/ui/label'
import { toast } from 'sonner'
import { cardsApi, paymentsApi } from '@/lib/api'

const PLANS = [
  {
    id: 'basic',
    name: 'Cơ bản',
    price: 0,
    features: ['Thiệp cưới miễn phí', 'Lưu trữ 7 ngày', 'Không có quà tặng'],
    popular: false,
  },
  {
    id: 'premium',
    name: 'Premium',
    price: 99000,
    features: ['Thiệp cưới đẹp', 'Lưu trữ vĩnh viễn', 'Nhận quà tặng', 'Hỗ trợ 24/7'],
    popular: true,
  },
  {
    id: 'business',
    name: 'Business',
    price: 199000,
    features: ['Tất cả tính năng Premium', 'Tùy chỉnh domain', 'Xóa logo', 'Hỗ trợ ưu tiên'],
    popular: false,
  },
]

export default function PaymentPage() {
  const { cardId } = useParams<{ cardId: string }>()
  const router = useRouter()
  const [selectedPlan, setSelectedPlan] = useState('premium')
  const [selectedProvider, setSelectedProvider] = useState('vnpay')
  const [processing, setProcessing] = useState(false)
  const [card, setCard] = useState<any>(null)

  useEffect(() => {
    const fetchCard = async () => {
      try {
        const res = await cardsApi.getById(cardId)
        setCard(res.data?.data || res.data)
      } catch {
        toast.error('Không thể tải thông tin thiệp')
      }
    }
    fetchCard()
  }, [cardId])

  const handlePayment = async () => {
    setProcessing(true)
    try {
      const plan = PLANS.find(p => p.id === selectedPlan)
      
      if (!plan) {
        toast.error('Vui lòng chọn gói thanh toán')
        setProcessing(false)
        return
      }
      
      if (plan.price === 0) {
        // Free plan - redirect to dashboard
        toast.success('Đã chọn gói miễn phí!')
        router.push('/dashboard')
        return
      }

      // Paid plan - redirect to payment gateway
      const res = await paymentsApi.checkout({
        cardId,
        planId: selectedPlan,
        amount: plan.price,
        provider: selectedProvider,
      })

      // BE returns paymentUrl (not checkoutUrl)
      const paymentUrl = res.data?.paymentUrl || res.data?.data?.paymentUrl
      if (paymentUrl) {
        window.location.href = paymentUrl
      } else {
        toast.error('Không thể tạo thanh toán. Cổng thanh toán chưa được cấu hình.')
      }
    } catch {
      toast.error('Thanh toán thất bại. Vui lòng thử lại.')
    } finally {
      setProcessing(false)
    }
  }

  return (
    <div className="min-h-screen bg-muted/30 py-8">
      <div className="container max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <Button variant="ghost" size="sm" onClick={() => router.back()}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Quay lại
          </Button>
          <div>
            <h1 className="text-2xl font-serif font-bold">Thanh toán</h1>
            <p className="text-muted-foreground text-sm">
              {card?.name || 'Thiệp cưới của bạn'}
            </p>
          </div>
        </div>

        {/* Success message */}
        <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6 flex items-center gap-3">
          <CheckCircle2 className="w-5 h-5 text-green-600" />
          <p className="text-sm text-green-800">
            Thiệp của bạn đã được xuất bản thành công! Chọn gói thanh toán để tiếp tục.
          </p>
        </div>

        {/* Plans */}
        <div className="grid md:grid-cols-3 gap-4 mb-6">
          {PLANS.map((plan) => (
            <div
              key={plan.id}
              className={`bg-card border rounded-lg p-4 cursor-pointer transition-all relative ${
                selectedPlan === plan.id
                  ? 'border-primary ring-2 ring-primary'
                  : 'hover:border-primary/50'
              }`}
              onClick={() => setSelectedPlan(plan.id)}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="bg-primary text-primary-foreground text-xs px-3 py-1 rounded-full font-medium">
                    Phổ biến nhất
                  </span>
                </div>
              )}
              <h3 className="text-lg font-semibold mb-1">{plan.name}</h3>
              <p className="text-muted-foreground text-sm mb-4">
                {plan.price === 0 ? 'Miễn phí' : `${new Intl.NumberFormat('vi-VN').format(plan.price)} VNĐ`}
              </p>
              <ul className="space-y-2">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="text-sm flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-500" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Payment Method */}
        <div className="bg-card border rounded-lg p-4 mb-6">
          <h3 className="text-lg font-semibold mb-4">Phương thức thanh toán</h3>
          <RadioGroup value={selectedProvider} onValueChange={setSelectedProvider} className="space-y-2">
            <div className={`flex items-center space-x-2 p-3 border rounded-lg cursor-pointer transition-colors ${
              selectedProvider === 'vnpay' ? 'border-primary bg-primary/5' : 'hover:bg-muted/50'
            }`} onClick={() => setSelectedProvider('vnpay')}>
              <RadioGroupItem value="vnpay" id="vnpay" />
              <Label htmlFor="vnpay" className="flex items-center gap-2 cursor-pointer flex-1">
                <CreditCard className="w-5 h-5 text-blue-600" />
                <div>
                  <span className="font-medium">VNPay</span>
                  <p className="text-xs text-muted-foreground">Thẻ ATM, thẻ tín dụng, ví điện tử</p>
                </div>
              </Label>
            </div>
            <div className={`flex items-center space-x-2 p-3 border rounded-lg cursor-pointer transition-colors ${
              selectedProvider === 'momo' ? 'border-primary bg-primary/5' : 'hover:bg-muted/50'
            }`} onClick={() => setSelectedProvider('momo')}>
              <RadioGroupItem value="momo" id="momo" />
              <Label htmlFor="momo" className="flex items-center gap-2 cursor-pointer flex-1">
                <div className="w-5 h-5 rounded-full bg-pink-500 flex items-center justify-center">
                  <span className="text-white text-xs font-bold">M</span>
                </div>
                <div>
                  <span className="font-medium">MoMo</span>
                  <p className="text-xs text-muted-foreground">Thanh toán qua ví MoMo</p>
                </div>
              </Label>
            </div>
          </RadioGroup>
        </div>

        {/* Summary */}
        <div className="bg-card border rounded-lg p-4 mb-6">
          <h3 className="text-lg font-semibold mb-4">Tóm tắt</h3>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Gói đã chọn</span>
              <span className="font-medium">
                {PLANS.find(p => p.id === selectedPlan)?.name}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Phương thức</span>
              <span className="font-medium">{selectedProvider === 'momo' ? 'MoMo' : 'VNPay'}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Số tiền</span>
              <span className="font-bold text-lg">
                {(() => {
                  const plan = PLANS.find(p => p.id === selectedPlan)
                  return plan?.price === 0
                    ? 'Miễn phí'
                    : new Intl.NumberFormat('vi-VN').format(plan?.price || 0) + ' VNĐ'
                })()}
              </span>
            </div>
          </div>
        </div>

        {/* Action */}
        <Button
          size="lg"
          className="w-full"
          onClick={handlePayment}
          disabled={processing}
        >
          {processing ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin mr-2" />
              Đang xử lý...
            </>
          ) : (
            <>
              <CreditCard className="w-4 h-4 mr-2" />
              Thanh toán ngay
            </>
          )}
        </Button>

        <p className="text-center text-xs text-muted-foreground mt-4">
          Bằng cách thanh toán, bạn đồng ý với Điều khoản dịch vụ và Chính sách bảo mật.
        </p>
      </div>
    </div>
  )
}
