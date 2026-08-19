'use client'
import { useEffect, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import { Globe, CheckCircle2, AlertCircle, Loader2, ExternalLink, RefreshCw } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Skeleton } from '@/components/ui/skeleton'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { toast } from 'sonner'
import { useCardsStore } from '@/lib/store'
import { domainsApi } from '@/lib/api'

interface DomainStatus {
  domain: string
  status: 'pending' | 'active' | 'error'
  dnsRecords?: {
    type: string
    name: string
    value: string
  }[]
}

export default function DomainSettingsPage() {
  const searchParams = useSearchParams()
  const cardIdParam = searchParams.get('cardId')
  const { cards, fetchCards } = useCardsStore()
  
  const [selectedCardId, setSelectedCardId] = useState(cardIdParam || '')
  const [loading, setLoading] = useState(true)
  const [verifying, setVerifying] = useState(false)
  const [customDomain, setCustomDomain] = useState('')
  const [domainStatus, setDomainStatus] = useState<DomainStatus | null>(null)

  useEffect(() => { fetchCards() }, [fetchCards])
  useEffect(() => {
    if (cards.length > 0 && !selectedCardId) setSelectedCardId(cards[0].id)
  }, [cards, selectedCardId])
  
  useEffect(() => {
    const fetchDomainStatus = async () => {
      if (!selectedCardId) return
      setLoading(true)
      try {
        const res = await domainsApi.getDomainStatus(selectedCardId)
        const data = res.data?.data || res.data
        
        if (data && data.domain) {
          setDomainStatus({
            domain: data.domain,
            status: data.status,
            dnsRecords: [
              { type: 'CNAME', name: 'www', value: 'weddingcard.vn' },
              { type: 'CNAME', name: '@', value: 'weddingcard.vn' },
            ],
          })
          setCustomDomain(data.domain)
        } else {
          setDomainStatus(null)
          setCustomDomain('')
        }
      } catch (error) {
        console.error('Failed to fetch domain status:', error)
        setDomainStatus(null)
        setCustomDomain('')
      } finally {
        setLoading(false)
      }
    }
    fetchDomainStatus()
  }, [selectedCardId])

  const handleSaveDomain = async () => {
    if (!customDomain.trim()) {
      toast.error('Vui lòng nhập tên miền')
      return
    }
    
    try {
      const res = await domainsApi.setCustomDomain(selectedCardId, customDomain)
      const data = res.data?.data || res.data
      
      setDomainStatus({
        domain: customDomain,
        status: data.status || 'pending',
        dnsRecords: [
          { type: 'CNAME', name: 'www', value: 'weddingcard.vn' },
          { type: 'CNAME', name: '@', value: 'weddingcard.vn' },
        ],
      })
      toast.success('Đã lưu tên miền. Vui lòng cấu hình DNS.')
    } catch (error) {
      toast.error('Không thể lưu tên miền. Vui lòng thử lại.')
    }
  }

  const handleVerifyDomain = async () => {
    setVerifying(true)
    try {
      const res = await domainsApi.verifyDomain(selectedCardId)
      const data = res.data?.data || res.data
      
      setDomainStatus(prev => prev ? { ...prev, status: data.status || 'active' } : null)
      toast.success('Tên miền đã được xác nhận!')
    } catch {
      toast.error('Không thể xác nhận tên miền. Vui lòng kiểm tra cấu hình DNS.')
    } finally {
      setVerifying(false)
    }
  }

  if (loading) {
    return (
      <div className="space-y-6">
        <h1 className="text-2xl font-serif font-bold">Cài đặt tên miền</h1>
        <Skeleton className="h-32" />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-serif font-bold">Cài đặt tên miền</h1>
        <p className="text-muted-foreground text-sm mt-1">
          Thiết lập tên miền riêng cho thiệp cưới của bạn
        </p>
      </div>

      {/* Card Selector */}
      {cards.length > 1 && (
        <Select value={selectedCardId} onValueChange={setSelectedCardId}>
          <SelectTrigger className="w-full sm:w-64">
            <SelectValue placeholder="Chọn thiệp cưới" />
          </SelectTrigger>
          <SelectContent>
            {cards.map((c) => (
              <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      )}

      {/* Custom Domain Input */}
      <div className="bg-card rounded-xl border border-border p-6">
        <div className="space-y-4">
          <div className="space-y-2">
            <Label>Tên miền tùy chỉnh</Label>
            <div className="flex gap-2">
              <Input
                placeholder="cuoi-nguyen-van.example.com"
                value={customDomain}
                onChange={(e) => setCustomDomain(e.target.value)}
                className="flex-1"
              />
              <Button onClick={handleSaveDomain}>Lưu</Button>
            </div>
            <p className="text-xs text-muted-foreground">
              Nhập tên miền bạn muốn sử dụng cho thiệp cưới
            </p>
          </div>

          {domainStatus && (
            <>
              {/* Status */}
              <div className={`p-4 rounded-lg border ${
                domainStatus.status === 'active' 
                  ? 'border-green-500 bg-green-50 dark:bg-green-950' 
                  : 'border-yellow-500 bg-yellow-50 dark:bg-yellow-950'
              }`}>
                <div className="flex items-start gap-3">
                  {domainStatus.status === 'active' ? (
                    <CheckCircle2 className="h-4 w-4 text-green-500 shrink-0 mt-0.5" />
                  ) : (
                    <AlertCircle className="h-4 w-4 text-yellow-500 shrink-0 mt-0.5" />
                  )}
                  <p className="text-sm">
                    {domainStatus.status === 'active' 
                      ? 'Tên miền đã được kích hoạt thành công!'
                      : 'Tên miền đang chờ xác nhận. Vui lòng cấu hình DNS bên dưới.'
                    }
                  </p>
                </div>
              </div>

              {/* DNS Records */}
              <div className="space-y-3">
                <Label className="text-sm font-semibold">Cấu hình DNS</Label>
                <div className="bg-muted/50 rounded-lg p-4 space-y-3">
                  {domainStatus.dnsRecords?.map((record, index) => (
                    <div key={index} className="grid grid-cols-3 gap-4 text-sm">
                      <div>
                        <span className="text-xs text-muted-foreground">Type</span>
                        <p className="font-medium">{record.type}</p>
                      </div>
                      <div>
                        <span className="text-xs text-muted-foreground">Name</span>
                        <p className="font-medium">{record.name}</p>
                      </div>
                      <div>
                        <span className="text-xs text-muted-foreground">Value</span>
                        <p className="font-medium">{record.value}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <p className="text-xs text-muted-foreground">
                  Thêm các bản ghi DNS này vào nhà cung cấp tên miền của bạn
                </p>
              </div>

              {/* Verify Button */}
              {domainStatus.status === 'pending' && (
                <Button onClick={handleVerifyDomain} disabled={verifying} className="w-full">
                  {verifying ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin mr-2" />
                      Đang xác nhận...
                    </>
                  ) : (
                    <>
                      <RefreshCw className="w-4 h-4 mr-2" />
                      Xác nhận tên miền
                    </>
                  )}
                </Button>
              )}

              {/* Active Domain Link */}
              {domainStatus.status === 'active' && (
                <div className="flex items-center justify-between p-4 bg-green-50 dark:bg-green-950 rounded-lg">
                  <div>
                    <p className="text-sm font-medium text-green-900 dark:text-green-100">
                      Thiệp cưới của bạn đang hoạt động tại:
                    </p>
                    <a
                      href={`https://${domainStatus.domain}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-green-700 dark:text-green-300 hover:underline flex items-center gap-1 mt-1"
                    >
                      {domainStatus.domain}
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                  <Badge className="bg-green-500 text-white">
                    <CheckCircle2 className="w-3 h-3 mr-1" />
                    Active
                  </Badge>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* Requirements */}
      <div className="bg-card rounded-xl border border-border p-6">
        <h3 className="font-semibold mb-4">Yêu cầu tên miền</h3>
        <ul className="space-y-2 text-sm text-muted-foreground">
          <li className="flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 text-green-500 shrink-0 mt-0.5" />
            Tên miền phải đã được đăng ký và sở hữu bởi bạn
          </li>
          <li className="flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 text-green-500 shrink-0 mt-0.5" />
            Tên miền phải trỏ đến server của chúng tôi thông qua CNAME
          </li>
          <li className="flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 text-green-500 shrink-0 mt-0.5" />
            Tính năng này chỉ dành cho gói Premium trở lên
          </li>
        </ul>
      </div>
    </div>
  )
}
