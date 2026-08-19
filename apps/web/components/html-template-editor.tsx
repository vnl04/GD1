'use client'
import { useEffect, useRef, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Save, Eye, Edit2 } from 'lucide-react'

interface TemplateEditorProps {
  templateId: string
  cardId: string
  onSave?: (data: any) => void
}

const TEMPLATES = {
  'ewedinvite-xanhla': '/templates/THIEPMAUXANHLA/THIEPMAUXANHLA.html',
  'ewedinvite-vang': '/templates/THIEPMAUVANG/THIEPMAUVANG.html',
  'ewedinvite-hong': '/templates/THIEPMAUHONG/THIEPMAUHONG.html',
  'ewedinvite-xanhduong': '/templates/THIEPMAUXANHDUONG/THIEPMAUXANHDUONG.html',
  'ewedinvite-dokhongan': '/templates/THIEPMAUDOKHONGANH/THIEPMAUDOKHONGANH.html',
}

export default function HtmlTemplateEditor({ templateId, cardId, onSave }: TemplateEditorProps) {
  const iframeRef = useRef<HTMLIFrameElement>(null)
  const [htmlContent, setHtmlContent] = useState('')
  const [loading, setLoading] = useState(true)
  const [editing, setEditing] = useState(false)
  const [cardData, setCardData] = useState({
    brideName: '',
    groomName: '',
    weddingDate: '',
    location: '',
    story: '',
  })

  useEffect(() => {
    const templateUrl = TEMPLATES[templateId as keyof typeof TEMPLATES]
    if (!templateUrl) return

    // Load template HTML
    fetch(templateUrl)
      .then(res => res.text())
      .then(html => {
        setHtmlContent(html)
        setLoading(false)
      })
      .catch(err => {
        console.error('Failed to load template:', err)
        setLoading(false)
      })

    // Load existing card data
    const loadCardData = async () => {
      try {
        const response = await fetch(`http://localhost:3001/v1/cards/${cardId}`, {
          headers: {
            'Authorization': `Bearer ${localStorage.getItem('wedding_token')}`
          }
        })
        if (response.ok) {
          const data = await response.json()
          const card = data.data || data
          if (card) {
            setCardData({
              brideName: card.brideName || '',
              groomName: card.groomName || '',
              weddingDate: card.weddingDate?.split('T')[0] || '',
              location: card.location || '',
              story: card.story || '',
            })
          }
        }
      } catch (err) {
        console.error('Failed to load card data:', err)
      }
    }
    
    loadCardData()
  }, [templateId, cardId])

  useEffect(() => {
    if (iframeRef.current && htmlContent) {
      const iframe = iframeRef.current
      const doc = iframe.contentDocument || iframe.contentWindow?.document
      if (doc) {
        doc.open()
        doc.write(htmlContent)
        doc.close()
        
        // Add click handlers for editable elements
        const editableElements = doc.querySelectorAll('[data-editable="true"], h1, h2, h3, p')
        editableElements.forEach(el => {
          const htmlEl = el as HTMLElement
          htmlEl.style.cursor = 'pointer'
          htmlEl.style.outline = '1px dashed transparent'
          htmlEl.addEventListener('mouseover', () => {
            htmlEl.style.outline = '1px dashed #3b82f6'
          })
          htmlEl.addEventListener('mouseout', () => {
            htmlEl.style.outline = '1px dashed transparent'
          })
        })
      }
    }
  }, [htmlContent])

  const handleSave = () => {
    const data = {
      templateId,
      cardData,
      htmlContent,
    }
    onSave?.(data)
  }

  const updateHtmlContent = (field: string, value: string) => {
    if (!iframeRef.current) return
    
    const iframe = iframeRef.current
    const doc = iframe.contentDocument || iframe.contentWindow?.document
    if (!doc) return

    // Update specific elements based on field
    switch (field) {
      case 'brideName':
        const brideElements = doc.querySelectorAll('[data-field="bride"], h1, h2')
        brideElements.forEach(el => {
          const htmlEl = el as HTMLElement
          if (htmlEl.textContent?.includes('Cô dâu') || htmlEl.textContent?.includes('Bride')) {
            htmlEl.textContent = htmlEl.textContent?.replace(/Cô dâu|Bride/gi, value) || value
          }
        })
        break
      case 'groomName':
        const groomElements = doc.querySelectorAll('[data-field="groom"], h1, h2')
        groomElements.forEach(el => {
          const htmlEl = el as HTMLElement
          if (htmlEl.textContent?.includes('Chú rể') || htmlEl.textContent?.includes('Groom')) {
            htmlEl.textContent = htmlEl.textContent?.replace(/Chú rể|Groom/gi, value) || value
          }
        })
        break
      case 'weddingDate':
        const dateElements = doc.querySelectorAll('[data-field="date"], .date')
        dateElements.forEach(el => {
          const htmlEl = el as HTMLElement
          htmlEl.textContent = value
        })
        break
      case 'location':
        const locationElements = doc.querySelectorAll('[data-field="location"], .location')
        locationElements.forEach(el => {
          const htmlEl = el as HTMLElement
          htmlEl.textContent = value
        })
        break
    }

    setCardData(prev => ({ ...prev, [field]: value }))
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p>Đang tải template...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Chỉnh sửa Template</h2>
        <div className="flex gap-2">
          <Button
            variant="outline"
            onClick={() => setEditing(!editing)}
          >
            <Edit2 className="w-4 h-4 mr-2" />
            {editing ? 'Xem trước' : 'Chỉnh sửa'}
          </Button>
          <Button onClick={handleSave}>
            <Save className="w-4 h-4 mr-2" />
            Lưu thay đổi
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Editor Panel */}
        {editing && (
          <div className="lg:col-span-1 border rounded-lg p-6 space-y-4">
            <h3 className="text-lg font-semibold">Thông tin thiệp</h3>
            <div className="space-y-2">
              <Label>Tên cô dâu</Label>
              <Input
                value={cardData.brideName}
                onChange={(e) => {
                  setCardData(prev => ({ ...prev, brideName: e.target.value }))
                  updateHtmlContent('brideName', e.target.value)
                }}
                placeholder="Nhập tên cô dâu"
              />
            </div>
            <div className="space-y-2">
              <Label>Tên chú rể</Label>
              <Input
                value={cardData.groomName}
                onChange={(e) => {
                  setCardData(prev => ({ ...prev, groomName: e.target.value }))
                  updateHtmlContent('groomName', e.target.value)
                }}
                placeholder="Nhập tên chú rể"
              />
            </div>
            <div className="space-y-2">
              <Label>Ngày cưới</Label>
              <Input
                type="date"
                value={cardData.weddingDate}
                onChange={(e) => {
                  setCardData(prev => ({ ...prev, weddingDate: e.target.value }))
                  updateHtmlContent('weddingDate', e.target.value)
                }}
              />
            </div>
            <div className="space-y-2">
              <Label>Địa điểm</Label>
              <Input
                value={cardData.location}
                onChange={(e) => {
                  setCardData(prev => ({ ...prev, location: e.target.value }))
                  updateHtmlContent('location', e.target.value)
                }}
                placeholder="Nhập địa điểm"
              />
            </div>
          </div>
        )}

        {/* Preview Panel */}
        <div className={editing ? 'lg:col-span-2' : 'lg:col-span-3'} style={{ height: '800px' }}>
          <iframe
            ref={iframeRef}
            className="w-full h-full border-0 rounded-lg"
            title="Template Preview"
            sandbox="allow-same-origin"
          />
        </div>
      </div>
    </div>
  )
}
