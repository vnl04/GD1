'use client'
import { useState, useRef } from 'react'
import { Image as ImageIcon, Video, Plus, X, ZoomIn, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog'
import { mediaApi } from '@/lib/api'
import { toast } from 'sonner'

interface MediaItem {
  id: string
  type: 'image' | 'video'
  url: string
  thumbnail?: string
  caption?: string
}

interface MediaGalleryProps {
  cardId?: string
  media: MediaItem[]
  editable?: boolean
  onAdd?: (type: 'image' | 'video') => void
  onRemove?: (id: string) => void
  onMediaChange?: (media: MediaItem[]) => void
  className?: string
}

export default function MediaGallery({ 
  cardId,
  media, 
  editable = false, 
  onAdd, 
  onRemove,
  onMediaChange,
  className = '' 
}: MediaGalleryProps) {
  const [selectedMedia, setSelectedMedia] = useState<MediaItem | null>(null)
  const [uploading, setUploading] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>, type: 'image' | 'video') => {
    const file = e.target.files?.[0]
    if (!file || !cardId) return

    setUploading(true)
    try {
      const res = await mediaApi.upload(cardId, file, { type, section: 'gallery' })
      const newMedia = res.data?.data || res.data
      
      if (newMedia) {
        const updatedMedia = [...media, {
          id: newMedia.id,
          type: newMedia.type,
          url: newMedia.url,
          caption: newMedia.title,
        }]
        onMediaChange?.(updatedMedia)
        toast.success('Đã tải lên thành công')
      }
    } catch (error) {
      console.error('Upload failed:', error)
      toast.error('Không thể tải lên file')
    } finally {
      setUploading(false)
      if (fileInputRef.current) {
        fileInputRef.current.value = ''
      }
    }
  }

  const triggerFileInput = (type: 'image' | 'video') => {
    if (onAdd) {
      onAdd(type)
    } else if (cardId && fileInputRef.current) {
      fileInputRef.current.click()
    }
  }

  const handleRemove = async (id: string) => {
    if (!cardId) {
      onRemove?.(id)
      return
    }

    try {
      await mediaApi.deleteMedia(cardId, id)
      const updatedMedia = media.filter(m => m.id !== id)
      onMediaChange?.(updatedMedia)
      onRemove?.(id)
      toast.success('Đã xóa media')
    } catch (error) {
      console.error('Delete failed:', error)
      toast.error('Không thể xóa media')
    }
  }

  if (!media || media.length === 0) {
    if (editable) {
      return (
        <div className={`border-2 border-dashed border-border rounded-xl p-8 text-center ${className}`}>
          <ImageIcon className="w-12 h-12 text-muted-foreground/30 mx-auto mb-3" />
          <p className="text-sm text-muted-foreground mb-4">Chưa có ảnh/video</p>
          <div className="flex gap-2 justify-center">
            <Button size="sm" variant="outline" onClick={() => triggerFileInput('image')} disabled={uploading}>
              {uploading ? <Loader2 className="w-4 h-4 mr-1 animate-spin" /> : <ImageIcon className="w-4 h-4 mr-1" />}
              Thêm ảnh
            </Button>
            <Button size="sm" variant="outline" onClick={() => triggerFileInput('video')} disabled={uploading}>
              {uploading ? <Loader2 className="w-4 h-4 mr-1 animate-spin" /> : <Video className="w-4 h-4 mr-1" />}
              Thêm video
            </Button>
          </div>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => handleFileUpload(e, 'image')}
          />
        </div>
      )
    }
    return null
  }

  return (
    <div className={`space-y-4 ${className}`}>
      <div className="flex items-center justify-between">
        <h3 className="font-semibold">Bộ sưu tập</h3>
        {editable && (
          <div className="flex gap-2">
            <Button size="sm" variant="outline" onClick={() => triggerFileInput('image')} disabled={uploading}>
              {uploading ? <Loader2 className="w-4 h-4 mr-1 animate-spin" /> : <Plus className="w-4 h-4 mr-1" />}
              Ảnh
            </Button>
            <Button size="sm" variant="outline" onClick={() => triggerFileInput('video')} disabled={uploading}>
              {uploading ? <Loader2 className="w-4 h-4 mr-1 animate-spin" /> : <Plus className="w-4 h-4 mr-1" />}
              Video
            </Button>
          </div>
        )}
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*,video/*"
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0]
          if (file) {
            const type = file.type.startsWith('video') ? 'video' : 'image'
            handleFileUpload(e, type)
          }
        }}
      />

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {media.map((item) => (
          <div key={item.id} className="relative group aspect-square rounded-lg overflow-hidden bg-muted">
            {item.type === 'image' ? (
              <img
                src={item.url}
                alt={item.caption || 'Media'}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-muted/50">
                <Video className="w-8 h-8 text-muted-foreground" />
              </div>
            )}
            
            {/* Overlay */}
            <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/20 transition-all flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100">
              <Button size="sm" variant="secondary" onClick={() => setSelectedMedia(item)}>
                <ZoomIn className="w-4 h-4" />
              </Button>
              
              {editable && (
                <Button 
                  size="sm" 
                  variant="destructive"
                  onClick={() => handleRemove(item.id)}
                >
                  <X className="w-4 h-4" />
                </Button>
              )}
            </div>
            
            {item.type === 'video' && (
              <div className="absolute bottom-2 right-2 bg-black/50 rounded-full p-1">
                <Video className="w-4 h-4 text-white" />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
