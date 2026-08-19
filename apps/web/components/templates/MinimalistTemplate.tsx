'use client'
import { Heart, Calendar, MapPin, Gift, Minus } from 'lucide-react'

interface MinimalistTemplateProps {
  brideName?: string
  groomName?: string
  weddingDate?: string
  location?: string
  story?: string
}

export default function MinimalistTemplate({
  brideName = 'Nguyễn Thị A',
  groomName = 'Trần Văn B',
  weddingDate = '01/01/2025',
  location = 'Hà Nội, Việt Nam',
  story = 'Chúng tôi trân trọng kính mời bạn tham dự lễ cưới của chúng tôi.'
}: MinimalistTemplateProps) {
  return (
    <div className="min-h-screen bg-white font-sans">
      {/* Minimalist Header */}
      <div className="relative h-72 bg-neutral-900 flex items-center justify-center">
        <div className="text-center text-white">
          <p className="text-neutral-400 text-xs tracking-[0.5em] mb-6 font-light">WEDDING INVITATION</p>
          <h1 className="text-4xl md:text-5xl font-light mb-4 tracking-wide">
            {brideName} <span className="text-neutral-500">&</span> {groomName}
          </h1>
          <div className="flex items-center justify-center gap-4 mt-6">
            <Minus className="w-8 h-8 text-neutral-600" />
            <Heart className="w-4 h-4 text-neutral-400" />
            <Minus className="w-8 h-8 text-neutral-600" />
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-2xl mx-auto px-8 py-20 text-center">
        {/* Wedding Date */}
        <div className="mb-20">
          <Calendar className="w-8 h-8 mx-auto text-neutral-400 mb-4" />
          <p className="text-neutral-500 text-xs tracking-[0.3em] mb-3">WEDDING DATE</p>
          <p className="text-3xl font-light text-neutral-900">{weddingDate}</p>
        </div>

        {/* Location */}
        <div className="mb-20">
          <MapPin className="w-8 h-8 mx-auto text-neutral-400 mb-4" />
          <p className="text-neutral-500 text-xs tracking-[0.3em] mb-3">LOCATION</p>
          <p className="text-2xl font-light text-neutral-900">{location}</p>
        </div>

        {/* Story */}
        <div className="mb-20">
          <p className="text-neutral-600 text-lg leading-relaxed font-light">{story}</p>
        </div>

        {/* RSVP Button */}
        <button className="bg-neutral-900 hover:bg-neutral-800 text-white px-10 py-4 font-light text-sm tracking-[0.2em] transition-all mb-20">
          RSVP
        </button>

        {/* Gift Section */}
        <div className="pt-16 border-t border-neutral-200">
          <Gift className="w-8 h-8 mx-auto text-neutral-400 mb-4" />
          <p className="text-neutral-500 text-xs tracking-[0.3em] mb-2">GIFT</p>
          <p className="text-neutral-600 text-sm font-light">Your presence is the greatest gift</p>
        </div>
      </div>

      {/* Footer */}
      <div className="bg-neutral-100 text-neutral-600 py-8">
        <div className="max-w-2xl mx-auto px-8 text-center">
          <p className="text-xs font-light">Thank you for sharing our joy</p>
          <p className="text-neutral-400 text-xs mt-2">© 2025 Wedding Invitation</p>
        </div>
      </div>
    </div>
  )
}
