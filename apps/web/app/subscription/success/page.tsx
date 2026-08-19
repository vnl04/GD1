'use client'
import { useEffect, useState, Suspense } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { CheckCircle2, Loader2, ArrowLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { toast } from 'sonner'

function SubscriptionSuccessContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [loading, setLoading] = useState(true)
  const [success, setSuccess] = useState(false)

  useEffect(() => {
    const verifyPayment = async () => {
      // In production, verify payment with backend
      // For now, just show success
      setLoading(false)
      setSuccess(true)
      toast.success('Đăng ký gói thành công!')
    }

    verifyPayment()
  }, [searchParams])

  return (
    <div className="min-h-screen bg-muted/30 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-card rounded-xl border border-border p-8 text-center">
        {loading ? (
          <div className="flex flex-col items-center gap-4">
            <Loader2 className="w-16 h-16 text-primary animate-spin" />
            <h2 className="text-xl font-semibold">Đang xác nhận thanh toán...</h2>
          </div>
        ) : success ? (
          <div className="flex flex-col items-center gap-6">
            <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center">
              <CheckCircle2 className="w-10 h-10 text-green-600" />
            </div>
            <div>
              <h2 className="text-2xl font-serif font-bold text-foreground mb-2">
                Đăng ký thành công!
              </h2>
              <p className="text-muted-foreground">
                Gói đăng ký của bạn đã được kích hoạt thành công.
              </p>
            </div>
            <div className="flex flex-col gap-3 w-full">
              <Button onClick={() => router.push('/dashboard')} className="w-full">
                Về Dashboard
              </Button>
              <Button variant="outline" onClick={() => router.push('/templates')} className="w-full">
                Tạo thiệp mới
              </Button>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-6">
            <div className="w-20 h-20 rounded-full bg-red-100 flex items-center justify-center">
              <CheckCircle2 className="w-10 h-10 text-red-600" />
            </div>
            <div>
              <h2 className="text-2xl font-serif font-bold text-foreground mb-2">
                Thanh toán thất bại
              </h2>
              <p className="text-muted-foreground">
                Có lỗi xảy ra trong quá trình thanh toán. Vui lòng thử lại.
              </p>
            </div>
            <div className="flex flex-col gap-3 w-full">
              <Button onClick={() => router.push('/subscription/checkout')} className="w-full">
                Thử lại
              </Button>
              <Button variant="outline" onClick={() => router.push('/dashboard')} className="w-full">
                Về Dashboard
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default function SubscriptionSuccessPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-muted/30 flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-card rounded-xl border border-border p-8 text-center">
          <Loader2 className="w-16 h-16 text-primary animate-spin mx-auto" />
        </div>
      </div>
    }>
      <SubscriptionSuccessContent />
    </Suspense>
  )
}
