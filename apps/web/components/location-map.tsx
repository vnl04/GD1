'use client'
import { MapPin, Navigation } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface LocationMapProps {
  location: string
  address?: string
  className?: string
}

export default function LocationMap({ location, address, className = '' }: LocationMapProps) {
  const handleGetDirections = () => {
    if (!location) return
    
    // Open Google Maps with the location
    const query = encodeURIComponent(location)
    window.open(`https://www.google.com/maps/search/?api=1&query=${query}`, '_blank')
  }

  if (!location) {
    return null
  }

  return (
    <div className={`bg-card rounded-xl border border-border p-6 ${className}`}>
      <div className="flex items-center gap-3 mb-4">
        <MapPin className="w-5 h-5 text-primary" />
        <h3 className="font-semibold">Địa điểm tổ chức</h3>
      </div>
      
      <div className="space-y-3">
        <div className="bg-muted/50 rounded-lg p-4">
          <p className="font-medium text-foreground">{location}</p>
          {address && <p className="text-sm text-muted-foreground mt-1">{address}</p>}
        </div>
        
        {/* Map placeholder - in production, integrate with Google Maps API */}
        <div className="aspect-video bg-muted/30 rounded-lg overflow-hidden relative">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <MapPin className="w-12 h-12 text-muted-foreground/30 mx-auto mb-2" />
              <p className="text-sm text-muted-foreground">Bản đồ</p>
            </div>
          </div>
        </div>
        
        <Button 
          onClick={handleGetDirections}
          className="w-full"
          variant="outline"
        >
          <Navigation className="w-4 h-4 mr-2" />
          Chỉ đường
        </Button>
      </div>
    </div>
  )
}
