'use client'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { CheckCircle2, CreditCard, ArrowLeft, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Label } from '@/components/ui/label'
import { toast } from 'sonner'
import { subscriptionsApi } from '@/lib/api'
import { useAuthStore } from '@/lib/store'

const PLANS = [
  {
    id: 'plan-basic',
    name: 'Basic',
    price: 199000,
    features: ['3 thiệp cưới', 'Tất cả mẫu thiệp', 'Lời chúc mừng', 'Theo dõi quà tặng'],
    popular: true,
  },
  {
    id: 'plan-premium',
    name: 'Premium',
    price: 399000,
    features: ['Không giới hạn thiệp', 'Mẫu cao cấp', 'Tên miền riêng', 'Ưu tiên hỗ trợ'],
    popular: false,
  },
  {
    id: 'plan-business',
    name: 'Business',
    price: 199000,
    features: ['Tất cả tính năng Premium', 'Tùy chỉnh domain', 'Xóa logo', 'Hỗ trợ ưu tiên'],
    popular: false,
  },
]

export default function SubscriptionCheckoutPage() {
  const router = useRouter()
  const { isAuthenticated } = useAuthStore()
  const [selectedPlan, setSelectedPlan] = useState('basic')
  const [selectedProvider, setSelectedProvider] = useState('vnpay')
  const [processing, setProcessing] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    if (!isAuthenticated) {
      localStorage.setItem('redirect_after_login', '/subscription/checkout')
      router.push('/login')
    }
  }, [isAuthenticated, router])

  if (!mounted || !isAuthenticated) {
    return (
      <div className="min-h-screen bg-muted/30 flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-primary animate-spin" />
      </div>
    )
  }

  const handleSubscribe = async () => {
    setProcessing(true)
    try {
      const plan = PLANS.find(p => p.id === selectedPlan)
      if (!plan) return

      const res = await subscriptionsApi.create({
        planId: selectedPlan,
        paymentMethod: selectedProvider,
      })

      if (res.data?.paymentUrl) {
        // Redirect to payment gateway
        window.location.href = res.data.paymentUrl
      } else {
        toast.error('Không thể tạo thanh toán')
      }
    } catch (error: any) {
      console.error('Subscription error:', error)
      toast.error(error.response?.data?.message || 'Không thể đăng ký gói')
    } finally {
      setProcessing(false)
    }
  }

  return (
    <div className="min-h-screen bg-muted/30">
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <Button variant="ghost" size="sm" onClick={() => router.back()} className="mb-4">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Quay lại
          </Button>
          <h1 className="text-3xl font-serif font-bold">Đăng ký gói Subscription</h1>
          <p className="text-muted-foreground mt-2">Chọn gói phù hợp với nhu cầu của bạn</p>
        </div>

        {/* Plans */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          {PLANS.map((plan) => (
            <div
              key={plan.id}
              onClick={() => setSelectedPlan(plan.id)}
              className={`p-6 rounded-xl border-2 cursor-pointer transition-all ${
                selectedPlan === plan.id
                  ? 'border-primary bg-primary/5'
                  : 'border-border bg-card hover:border-primary/30'
              }`}
            >
              {plan.popular && (
                <div className="mb-3">
                  <span className="text-xs font-medium bg-primary text-primary-foreground px-2 py-1 rounded-full">
                    Phổ biến nhất
                  </span>
                </div>
              )}
              <h3 className="text-xl font-serif font-bold mb-1">{plan.name}</h3>
              <p className="text-2xl font-bold text-primary mb-4">
                {plan.price.toLocaleString('vi-VN')}đ
                <span className="text-sm text-muted-foreground font-normal">/tháng</span>
              </p>
              <ul className="space-y-2">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Payment Method */}
        <div className="bg-card rounded-xl border border-border p-6 mb-6">
          <h3 className="font-semibold mb-4">Phương thức thanh toán</h3>
          <RadioGroup value={selectedProvider} onValueChange={setSelectedProvider}>
            <div className="flex items-center space-x-2 mb-3">
              <RadioGroupItem value="vnpay" id="vnpay" />
              <Label htmlFor="vnpay" className="flex items-center gap-2 cursor-pointer">
                <CreditCard className="w-4 h-4" />
                VNPay
              </Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="momo" id="momo" />
              <Label htmlFor="momo" className="flex items-center gap-2 cursor-pointer">
                <CreditCard className="w-4 h-4" />
                MoMo
              </Label>
            </div>
          </RadioGroup>
        </div>

        {/* Summary */}
        <div className="bg-card rounded-xl border border-border p-6 mb-6">
          <h3 className="font-semibold mb-4">Tóm tắt</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Gói đăng ký</span>
              <span className="font-medium">{PLANS.find(p => p.id === selectedPlan)?.name}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Phương thức thanh toán</span>
              <span className="font-medium">{selectedProvider === 'vnpay' ? 'VNPay' : 'MoMo'}</span>
            </div>
            <div className="flex justify-between pt-2 border-t">
              <span className="font-semibold">Tổng cộng</span>
              <span className="font-bold text-primary">
                {PLANS.find(p => p.id === selectedPlan)?.price.toLocaleString('vi-VN')}đ
              </span>
            </div>
          </div>
        </div>

        {/* Submit */}
        <Button
          size="lg"
          className="w-full"
          onClick={handleSubscribe}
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
          Bằng cách tiếp tục, bạn đồng ý với Điều khoản dịch vụ của chúng tôi
        </p>
      </div>
    </div>
  )
}
