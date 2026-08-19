'use client'
import { useState, useCallback } from 'react'
import { DndContext, DragEndEvent, DragOverlay, DragStartEvent, closestCenter, PointerSensor, useSensor, useSensors, useDraggable } from '@dnd-kit/core'
import { Trash2, Move, Type, Image as ImageIcon, Calendar, MapPin, Heart, Gift, Upload, X, Loader2, Layers, Lock, Unlock, Eye, EyeOff, Copy, RotateCw } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { toast } from 'sonner'
import { mediaApi } from '@/lib/api'

export interface CanvasElement {
  id: string
  type: 'text' | 'image' | 'date' | 'location' | 'rsvp' | 'wishes' | 'gifts' | 'countdown' | 'music' | 'gallery' | 'divider' | 'button'
  x: number
  y: number
  width: number
  height: number
  content: string
  style: {
    fontSize: number
    fontWeight: string
    color: string
    backgroundColor: string
    padding: number
    borderRadius: number
    textAlign?: 'left' | 'center' | 'right'
    lineHeight?: number
    letterSpacing?: number
  }
  zIndex?: number
  locked?: boolean
  visible?: boolean
}

interface CanvasEditorProps {
  cardId?: string
  onSave?: (elements: CanvasElement[]) => void
  initialElements?: CanvasElement[]
}

const ELEMENT_TEMPLATES = [
  { type: 'text', label: 'Văn bản', icon: Type, defaultContent: 'Nhập văn bản...' },
  { type: 'date', label: 'Ngày cưới', icon: Calendar, defaultContent: '01/01/2025' },
  { type: 'location', label: 'Địa điểm', icon: MapPin, defaultContent: 'Hà Nội, Việt Nam' },
  { type: 'rsvp', label: 'RSVP', icon: Heart, defaultContent: 'Xác nhận tham dự' },
  { type: 'wishes', label: 'Lời chúc', icon: Heart, defaultContent: 'Gửi lời chúc' },
  { type: 'gifts', label: 'Quà tặng', icon: Gift, defaultContent: 'Quà cưới' },
  { type: 'countdown', label: 'Đếm ngược', icon: Calendar, defaultContent: '00:00:00' },
  { type: 'music', label: 'Nhạc nền', icon: Heart, defaultContent: '🎵 Nhạc nền' },
  { type: 'gallery', label: 'Gallery', icon: ImageIcon, defaultContent: '🖼️ Bộ sưu tập' },
  { type: 'divider', label: 'Đường kẻ', icon: Heart, defaultContent: '────────' },
  { type: 'button', label: 'Nút bấm', icon: Heart, defaultContent: 'Xác nhận' },
]

// ─── DraggableElement Component ──────────────────────────────────────────────
interface DraggableElementProps {
  element: CanvasElement
  isSelected: boolean
  isEditing: boolean
  onSelect: () => void
  onDoubleClick: () => void
  onBlur: (content: string) => void
  onKeyDown: (e: React.KeyboardEvent) => void
}

function DraggableElement({
  element, isSelected, isEditing, onSelect, onDoubleClick, onBlur, onKeyDown,
}: DraggableElementProps) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: element.id,
  })

  const style: React.CSSProperties = {
    position: 'absolute',
    left: element.x + (transform?.x ?? 0),
    top: element.y + (transform?.y ?? 0),
    width: element.width,
    height: element.height,
    backgroundColor: element.style.backgroundColor,
    padding: element.style.padding,
    borderRadius: element.style.borderRadius,
    fontSize: element.style.fontSize,
    fontWeight: element.style.fontWeight,
    color: element.style.color,
    opacity: isDragging ? 0.5 : 1,
    cursor: isDragging ? 'grabbing' : 'grab',
    touchAction: 'none',
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`transition-shadow ${
        isSelected ? 'ring-2 ring-primary ring-offset-2' : ''
      } ${isEditing ? 'ring-2 ring-blue-500 ring-offset-2' : ''}`}
      onClick={(e) => { e.stopPropagation(); onSelect() }}
      onDoubleClick={(e) => { e.stopPropagation(); onDoubleClick() }}
      {...(isEditing ? {} : { ...listeners, ...attributes })}
    >
      {element.type === 'image' ? (
        <img
          src={element.content}
          alt="Uploaded"
          className="w-full h-full object-cover rounded"
          draggable={false}
        />
      ) : isEditing ? (
        <div
          contentEditable
          suppressContentEditableWarning
          className="w-full h-full flex items-center justify-center text-center outline-none"
          onBlur={(e) => onBlur(e.currentTarget.innerText)}
          onKeyDown={onKeyDown}
          dangerouslySetInnerHTML={{ __html: element.content }}
        />
      ) : (
        <div className="w-full h-full flex items-center justify-center text-center select-none">
          {element.content}
        </div>
      )}
    </div>
  )
}

// ─── Main CanvasEditor ────────────────────────────────────────────────────────
export default function CanvasEditor({ cardId, onSave, initialElements = [] }: CanvasEditorProps) {
  const [elements, setElements] = useState<CanvasElement[]>(initialElements)
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [activeId, setActiveId] = useState<string | null>(null)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [showImageUpload, setShowImageUpload] = useState(false)
  const [imageFile, setImageFile] = useState<File | null>(null)
  const [imagePreview, setImagePreview] = useState<string>('')
  const [uploading, setUploading] = useState(false)

  // Fix: useSensor requires options as an object with activationConstraint key
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 10 },
    })
  )

  const handleDragStart = (event: DragStartEvent) => {
    setActiveId(event.active.id as string)
    setEditingId(null) // Stop editing when dragging starts
  }

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, delta } = event
    setActiveId(null)

    if (active && delta) {
      setElements((prev) =>
        prev.map((el) =>
          el.id === active.id
            ? { ...el, x: el.x + delta.x, y: el.y + delta.y }
            : el
        )
      )
    }
  }

  const addElement = useCallback((type: CanvasElement['type'], content: string) => {
    const newElement: CanvasElement = {
      id: `${type}-${Date.now()}`,
      type,
      x: 50 + Math.random() * 100,
      y: 50 + Math.random() * 100,
      width: type === 'image' ? 200 : 150,
      height: type === 'image' ? 150 : 40,
      content,
      style: {
        fontSize: 16,
        fontWeight: 'normal',
        color: '#000000',
        backgroundColor: 'transparent',
        padding: 8,
        borderRadius: 4,
      },
    }
    setElements((prev) => [...prev, newElement])
    setSelectedId(newElement.id)
    toast.success('Đã thêm element')
  }, [])

  const updateElement = useCallback((id: string, updates: Partial<CanvasElement>) => {
    setElements((prev) =>
      prev.map((el) => (el.id === id ? { ...el, ...updates } : el))
    )
  }, [])

  const handleDoubleClick = useCallback((id: string) => {
    const element = elements.find((el) => el.id === id)
    if (element && element.type !== 'image') {
      setEditingId(id)
    }
  }, [elements])

  const handleBlur = useCallback((id: string, newContent: string) => {
    updateElement(id, { content: newContent })
    setEditingId(null)
  }, [updateElement])

  const handleKeyDown = useCallback((e: React.KeyboardEvent, id: string) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      updateElement(id, { content: (e.target as HTMLElement).innerText })
      setEditingId(null)
    }
    if (e.key === 'Escape') {
      setEditingId(null)
    }
  }, [updateElement])

  const deleteElement = useCallback((id: string) => {
    setElements((prev) => prev.filter((el) => el.id !== id))
    setSelectedId(null)
    toast.success('Đã xóa element')
  }, [])

  const duplicateElement = useCallback((id: string) => {
    const element = elements.find((el) => el.id === id)
    if (element) {
      const newElement = {
        ...element,
        id: `${element.type}-${Date.now()}`,
        x: element.x + 20,
        y: element.y + 20,
      }
      setElements((prev) => [...prev, newElement])
      setSelectedId(newElement.id)
      toast.success('Đã duplicate element')
    }
  }, [elements])

  const toggleLock = useCallback((id: string) => {
    setElements((prev) =>
      prev.map((el) => (el.id === id ? { ...el, locked: !el.locked } : el))
    )
  }, [])

  const toggleVisibility = useCallback((id: string) => {
    setElements((prev) =>
      prev.map((el) => (el.id === id ? { ...el, visible: el.visible === false ? true : false } : el))
    )
  }, [])

  const bringToFront = useCallback((id: string) => {
    setElements((prev) => {
      const maxZIndex = Math.max(...prev.map((el) => el.zIndex || 0))
      return prev.map((el) => (el.id === id ? { ...el, zIndex: maxZIndex + 1 } : el))
    })
  }, [])

  const sendToBack = useCallback((id: string) => {
    setElements((prev) => {
      const minZIndex = Math.min(...prev.map((el) => el.zIndex || 0))
      return prev.map((el) => (el.id === id ? { ...el, zIndex: minZIndex - 1 } : el))
    })
  }, [])

  const handleImageUpload = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setImageFile(file)
      const reader = new FileReader()
      reader.onloadend = () => {
        setImagePreview(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }, [])

  const confirmImageUpload = useCallback(async () => {
    if (imageFile && cardId) {
      setUploading(true)
      try {
        const res = await mediaApi.upload(cardId, imageFile)
        const imageUrl = res.data?.url || res.data?.data?.url || imagePreview
        addElement('image' as const, imageUrl)
        setShowImageUpload(false)
        setImageFile(null)
        setImagePreview('')
        toast.success('Đã upload ảnh thành công')
      } catch {
        addElement('image' as const, imagePreview)
        setShowImageUpload(false)
        setImageFile(null)
        setImagePreview('')
        toast.success('Đã thêm ảnh (local)')
      } finally {
        setUploading(false)
      }
    } else if (imagePreview) {
      addElement('image' as const, imagePreview)
      setShowImageUpload(false)
      setImageFile(null)
      setImagePreview('')
    }
  }, [imageFile, imagePreview, cardId, addElement])

  const selectedElement = elements.find((el) => el.id === selectedId)

  return (
    <div className="flex flex-col h-full">
      {/* Toolbar */}
      <div className="flex items-center gap-2 p-3 bg-card border-b border-border">
        <div className="flex-1 flex items-center gap-2 overflow-x-auto">
          {ELEMENT_TEMPLATES.map(({ type, label, icon: Icon }) => (
            <Button
              key={type}
              size="sm"
              variant="outline"
              onClick={() => {
                if (type === 'image') {
                  setShowImageUpload(true)
                } else {
                  const template = ELEMENT_TEMPLATES.find((t) => t.type === type)
                  addElement(type as CanvasElement['type'], template?.defaultContent || '')
                }
              }}
              className="flex items-center gap-1 shrink-0"
            >
              <Icon className="w-4 h-4" />
              {label}
            </Button>
          ))}
        </div>
        <Button size="sm" onClick={() => onSave?.(elements)}>
          Lưu Canvas
        </Button>
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* Left Panel - Component Library */}
        <div className="w-72 bg-card border-r border-border overflow-y-auto p-3">
          <Tabs defaultValue="elements" className="w-full">
            <TabsList className="w-full rounded-none border-b border-border">
              <TabsTrigger value="elements" className="flex-1">Elements</TabsTrigger>
              <TabsTrigger value="components" className="flex-1">Components</TabsTrigger>
            </TabsList>

            <TabsContent value="elements" className="p-0 m-0">
              <div className="flex items-center justify-between mb-3 mt-3">
                <h3 className="font-semibold text-sm">Elements ({elements.length})</h3>
                <div className="flex gap-1">
                  <Button size="sm" variant="ghost" className="h-6 w-6 p-0" title="Bring to Front" onClick={() => selectedId && bringToFront(selectedId)}>
                    <Layers className="w-3 h-3" />
                  </Button>
                  <Button size="sm" variant="ghost" className="h-6 w-6 p-0" title="Send to Back" onClick={() => selectedId && sendToBack(selectedId)}>
                    <RotateCw className="w-3 h-3" />
                  </Button>
                </div>
              </div>
              <div className="space-y-2">
                {elements.map((el) => (
                  <div
                    key={el.id}
                    className={`p-2 rounded-lg border cursor-pointer transition-colors ${
                      selectedId === el.id
                        ? 'border-primary bg-primary/5'
                        : 'border-border hover:bg-muted'
                    } ${el.visible === false ? 'opacity-50' : ''}`}
                    onClick={() => setSelectedId(el.id)}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-medium truncate">{el.type}</span>
                      <div className="flex gap-1">
                        {el.locked ? (
                          <Button size="sm" variant="ghost" className="h-5 w-5 p-0" title="Unlock" onClick={(e) => { e.stopPropagation(); toggleLock(el.id) }}>
                            <Lock className="w-3 h-3" />
                          </Button>
                        ) : (
                          <Button size="sm" variant="ghost" className="h-5 w-5 p-0" title="Lock" onClick={(e) => { e.stopPropagation(); toggleLock(el.id) }}>
                            <Unlock className="w-3 h-3" />
                          </Button>
                        )}
                        <Button size="sm" variant="ghost" className="h-5 w-5 p-0" title="Duplicate" onClick={(e) => { e.stopPropagation(); duplicateElement(el.id) }}>
                          <Copy className="w-3 h-3" />
                        </Button>
                        <Button size="sm" variant="ghost" className="h-5 w-5 p-0" title="Delete" onClick={(e) => { e.stopPropagation(); deleteElement(el.id) }}>
                          <Trash2 className="w-3 h-3" />
                        </Button>
                      </div>
                    </div>
                    <p className="text-xs text-muted-foreground truncate mt-1">
                      {el.content}
                    </p>
                  </div>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="components" className="p-0 m-0">
              <div className="space-y-3 mt-3">
                <div>
                  <h4 className="text-xs font-semibold mb-2 text-muted-foreground">Header Components</h4>
                  <div className="grid grid-cols-2 gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => addElement('text', 'TRÂN TRỌNG KÍNH MỜI')}
                      className="text-xs h-12 flex-col"
                    >
                      <span className="text-lg">💌</span>
                      <span>Header</span>
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => addElement('text', 'Chúng tôi kết hôn')}
                      className="text-xs h-12 flex-col"
                    >
                      <span className="text-lg">💒</span>
                      <span>Title</span>
                    </Button>
                  </div>
                </div>

                <div>
                  <h4 className="text-xs font-semibold mb-2 text-muted-foreground">Couple Info</h4>
                  <div className="grid grid-cols-2 gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => addElement('text', 'Cô Dâu & Chú Rể')}
                      className="text-xs h-12 flex-col"
                    >
                      <span className="text-lg">👫</span>
                      <span>Names</span>
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => addElement('date', '01/01/2025')}
                      className="text-xs h-12 flex-col"
                    >
                      <span className="text-lg">📅</span>
                      <span>Date</span>
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => addElement('location', 'Hà Nội, Việt Nam')}
                      className="text-xs h-12 flex-col"
                    >
                      <span className="text-lg">📍</span>
                      <span>Location</span>
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => addElement('countdown', '00:00:00')}
                      className="text-xs h-12 flex-col"
                    >
                      <span className="text-lg">⏰</span>
                      <span>Countdown</span>
                    </Button>
                  </div>
                </div>

                <div>
                  <h4 className="text-xs font-semibold mb-2 text-muted-foreground">Interactive</h4>
                  <div className="grid grid-cols-2 gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => addElement('rsvp', 'Xác nhận tham dự')}
                      className="text-xs h-12 flex-col"
                    >
                      <span className="text-lg">✅</span>
                      <span>RSVP</span>
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => addElement('wishes', 'Gửi lời chúc')}
                      className="text-xs h-12 flex-col"
                    >
                      <span className="text-lg">💝</span>
                      <span>Wishes</span>
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => addElement('gifts', 'Quà cưới')}
                      className="text-xs h-12 flex-col"
                    >
                      <span className="text-lg">🎁</span>
                      <span>Gifts</span>
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => addElement('music', '🎵 Nhạc nền')}
                      className="text-xs h-12 flex-col"
                    >
                      <span className="text-lg">🎵</span>
                      <span>Music</span>
                    </Button>
                  </div>
                </div>

                <div>
                  <h4 className="text-xs font-semibold mb-2 text-muted-foreground">Decorative</h4>
                  <div className="grid grid-cols-2 gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => addElement('divider', '────────')}
                      className="text-xs h-12 flex-col"
                    >
                      <span className="text-lg">➖</span>
                      <span>Divider</span>
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => addElement('gallery', '🖼️ Bộ sưu tập')}
                      className="text-xs h-12 flex-col"
                    >
                      <span className="text-lg">🖼️</span>
                      <span>Gallery</span>
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => addElement('button', 'Xác nhận')}
                      className="text-xs h-12 flex-col"
                    >
                      <span className="text-lg">🔘</span>
                      <span>Button</span>
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => setShowImageUpload(true)}
                      className="text-xs h-12 flex-col"
                    >
                      <span className="text-lg">🖼️</span>
                      <span>Image</span>
                    </Button>
                  </div>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>

        {/* Center - Canvas */}
        <div
          className="flex-1 bg-muted/30 overflow-auto p-6"
          onClick={() => { setSelectedId(null); setEditingId(null) }}
        >
          <DndContext
            sensors={sensors}
            collisionDetection={closestCenter}
            onDragStart={handleDragStart}
            onDragEnd={handleDragEnd}
          >
            <div
              className="bg-white shadow-xl rounded-lg mx-auto relative overflow-hidden"
              style={{ width: 800, height: 600, minHeight: 600 }}
            >
              {elements.map((el) => (
                <DraggableElement
                  key={el.id}
                  element={el}
                  isSelected={selectedId === el.id}
                  isEditing={editingId === el.id}
                  onSelect={() => setSelectedId(el.id)}
                  onDoubleClick={() => handleDoubleClick(el.id)}
                  onBlur={(content) => handleBlur(el.id, content)}
                  onKeyDown={(e) => handleKeyDown(e, el.id)}
                />
              ))}
              <DragOverlay>
                {activeId ? (
                  <div className="bg-primary/20 border-2 border-primary p-2 rounded opacity-80">
                    {elements.find((el) => el.id === activeId)?.content}
                  </div>
                ) : null}
              </DragOverlay>
            </div>
          </DndContext>
        </div>

        {/* Right Panel - Properties & Preview */}
        <div className="w-80 bg-card border-l border-border overflow-y-auto">
          <Tabs defaultValue="properties" className="w-full h-full">
            <TabsList className="w-full rounded-none border-b border-border">
              <TabsTrigger value="properties" className="flex-1">Properties</TabsTrigger>
              <TabsTrigger value="preview" className="flex-1">Preview</TabsTrigger>
            </TabsList>

            <TabsContent value="properties" className="p-3 m-0">
              {selectedElement ? (
                <div className="space-y-4">
                  <h3 className="font-semibold text-sm">Properties</h3>

                  <div className="space-y-2">
                    <Label className="text-xs">Content</Label>
                    {selectedElement.type === 'image' ? (
                      <div className="text-xs text-muted-foreground">Image element</div>
                    ) : (
                      <Textarea
                        value={selectedElement.content}
                        onChange={(e) => updateElement(selectedId!, { content: e.target.value })}
                        className="text-sm min-h-[60px]"
                      />
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div className="space-y-2">
                      <Label className="text-xs">X Position</Label>
                      <Input
                        type="number"
                        value={Math.round(selectedElement.x)}
                        onChange={(e) => updateElement(selectedId!, { x: Number(e.target.value) })}
                        className="h-8 text-sm"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-xs">Y Position</Label>
                      <Input
                        type="number"
                        value={Math.round(selectedElement.y)}
                        onChange={(e) => updateElement(selectedId!, { y: Number(e.target.value) })}
                        className="h-8 text-sm"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div className="space-y-2">
                      <Label className="text-xs">Width</Label>
                      <Input
                        type="number"
                        value={selectedElement.width}
                        onChange={(e) => updateElement(selectedId!, { width: Number(e.target.value) })}
                        className="h-8 text-sm"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-xs">Height</Label>
                      <Input
                        type="number"
                        value={selectedElement.height}
                        onChange={(e) => updateElement(selectedId!, { height: Number(e.target.value) })}
                        className="h-8 text-sm"
                      />
                    </div>
                  </div>

                  {selectedElement.type !== 'image' && (
                    <>
                      <div className="space-y-2">
                        <Label className="text-xs">Font Size</Label>
                        <Input
                          type="number"
                          value={selectedElement.style.fontSize}
                          onChange={(e) =>
                            updateElement(selectedId!, {
                              style: { ...selectedElement.style, fontSize: Number(e.target.value) },
                            })
                          }
                          className="h-8 text-sm"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label className="text-xs">Text Align</Label>
                        <div className="flex gap-1">
                          {(['left', 'center', 'right'] as const).map((align) => (
                            <Button
                              key={align}
                              size="sm"
                              variant={selectedElement.style.textAlign === align ? 'default' : 'outline'}
                              onClick={() =>
                                updateElement(selectedId!, {
                                  style: { ...selectedElement.style, textAlign: align },
                                })
                              }
                              className="flex-1 text-xs"
                            >
                              {align}
                            </Button>
                          ))}
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label className="text-xs">Line Height</Label>
                        <Input
                          type="number"
                          step="0.1"
                          value={selectedElement.style.lineHeight || 1.5}
                          onChange={(e) =>
                            updateElement(selectedId!, {
                              style: { ...selectedElement.style, lineHeight: Number(e.target.value) },
                            })
                          }
                          className="h-8 text-sm"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label className="text-xs">Letter Spacing</Label>
                        <Input
                          type="number"
                          step="0.5"
                          value={selectedElement.style.letterSpacing || 0}
                          onChange={(e) =>
                            updateElement(selectedId!, {
                              style: { ...selectedElement.style, letterSpacing: Number(e.target.value) },
                            })
                          }
                          className="h-8 text-sm"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label className="text-xs">Color</Label>
                        <Input
                          type="color"
                          value={selectedElement.style.color}
                          onChange={(e) =>
                            updateElement(selectedId!, {
                              style: { ...selectedElement.style, color: e.target.value },
                            })
                          }
                          className="h-8 w-full"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label className="text-xs">Background</Label>
                        <Input
                          type="color"
                          value={selectedElement.style.backgroundColor === 'transparent' ? '#ffffff' : selectedElement.style.backgroundColor}
                          onChange={(e) =>
                            updateElement(selectedId!, {
                              style: { ...selectedElement.style, backgroundColor: e.target.value },
                            })
                          }
                          className="h-8 w-full"
                        />
                      </div>
                    </>
                  )}

                  <div className="space-y-2">
                    <Label className="text-xs">Z-Index</Label>
                    <Input
                      type="number"
                      value={selectedElement.zIndex || 0}
                      onChange={(e) => updateElement(selectedId!, { zIndex: Number(e.target.value) })}
                      className="h-8 text-sm"
                    />
                  </div>

                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      variant={selectedElement.visible !== false ? 'default' : 'outline'}
                      onClick={() => toggleVisibility(selectedId!)}
                      className="flex-1"
                    >
                      {selectedElement.visible !== false ? <Eye className="w-3 h-3 mr-1" /> : <EyeOff className="w-3 h-3 mr-1" />}
                      {selectedElement.visible !== false ? 'Visible' : 'Hidden'}
                    </Button>
                    <Button
                      size="sm"
                      variant={selectedElement.locked ? 'default' : 'outline'}
                      onClick={() => toggleLock(selectedId!)}
                      className="flex-1"
                    >
                      {selectedElement.locked ? <Lock className="w-3 h-3 mr-1" /> : <Unlock className="w-3 h-3 mr-1" />}
                      {selectedElement.locked ? 'Locked' : 'Unlocked'}
                    </Button>
                  </div>

                  <div className="flex gap-2 pt-2 border-t">
                    <Button size="sm" variant="outline" onClick={() => duplicateElement(selectedId!)} className="flex-1">
                      <Copy className="w-3 h-3 mr-1" />
                      Duplicate
                    </Button>
                    <Button size="sm" variant="destructive" onClick={() => deleteElement(selectedId!)} className="flex-1">
                      <Trash2 className="w-3 h-3 mr-1" />
                      Delete
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="text-center text-sm text-muted-foreground py-8">
                  <Move className="w-8 h-8 mx-auto mb-2 opacity-30" />
                  <p>Chọn element để chỉnh sửa</p>
                  <p className="text-xs mt-1">Kéo để di chuyển, double-click để sửa text</p>
                </div>
              )}
            </TabsContent>

            <TabsContent value="preview" className="p-3 m-0">
              <div className="space-y-3">
                <h3 className="font-semibold text-sm">Real-time Preview</h3>
                <div className="bg-white rounded-lg border border-border overflow-hidden" style={{ aspectRatio: '3/4' }}>
                  <div className="w-full h-full relative bg-gradient-to-b from-primary/10 to-background p-4">
                    {elements.filter(el => el.visible !== false).sort((a, b) => (a.zIndex || 0) - (b.zIndex || 0)).map((el) => (
                      <div
                        key={el.id}
                        style={{
                          position: 'absolute',
                          left: `${(el.x / 800) * 100}%`,
                          top: `${(el.y / 600) * 100}%`,
                          width: `${(el.width / 800) * 100}%`,
                          height: `${(el.height / 600) * 100}%`,
                          fontSize: `${el.style.fontSize * 0.5}px`,
                          fontWeight: el.style.fontWeight,
                          color: el.style.color,
                          backgroundColor: el.style.backgroundColor,
                          padding: `${el.style.padding * 0.5}px`,
                          borderRadius: `${el.style.borderRadius * 0.5}px`,
                          textAlign: el.style.textAlign,
                          lineHeight: el.style.lineHeight,
                          letterSpacing: `${el.style.letterSpacing}px`,
                        }}
                        className="overflow-hidden"
                      >
                        {el.type === 'image' ? (
                          <img src={el.content} alt="" className="w-full h-full object-cover" />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-center">
                            {el.content}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
                <p className="text-xs text-muted-foreground text-center">
                  Preview scales to mobile viewport
                </p>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>

      {/* Image Upload Dialog */}
      <Dialog open={showImageUpload} onOpenChange={setShowImageUpload}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Upload Image</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="border-2 border-dashed border-border rounded-lg p-6 text-center">
              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
                id="image-upload"
              />
              <label htmlFor="image-upload" className="cursor-pointer">
                <Upload className="w-8 h-8 mx-auto mb-2 text-muted-foreground" />
                <p className="text-sm text-muted-foreground">Click to upload image</p>
              </label>
            </div>
            {imagePreview && (
              <div className="relative">
                <img src={imagePreview} alt="Preview" className="w-full rounded-lg" />
                <Button
                  size="sm"
                  variant="ghost"
                  className="absolute top-2 right-2"
                  onClick={() => {
                    setImagePreview('')
                    setImageFile(null)
                  }}
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>
            )}
            <div className="flex gap-2 justify-end">
              <Button variant="outline" onClick={() => setShowImageUpload(false)}>
                Cancel
              </Button>
              <Button onClick={confirmImageUpload} disabled={!imagePreview || uploading}>
                {uploading ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : null}
                {uploading ? 'Uploading...' : 'Add Image'}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
