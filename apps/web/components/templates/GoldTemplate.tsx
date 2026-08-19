'use client'
import { Heart, Calendar, MapPin, Gift, Sparkles } from 'lucide-react'

interface GoldTemplateProps {
  brideName?: string
  groomName?: string
  weddingDate?: string
  location?: string
  story?: string
}

export default function GoldTemplate({
  brideName = 'Nguyễn Thị A',
  groomName = 'Trần Văn B',
  weddingDate = '01/01/2025',
  location = 'Hà Nội, Việt Nam',
  story = 'Chúng tôi trân trọng kính mời bạn tham dự lễ cưới của chúng tôi.'
}: GoldTemplateProps) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 to-yellow-100 font-serif">
      {/* Decorative Header */}
      <div className="relative h-72 bg-gradient-to-br from-amber-500 via-yellow-500 to-amber-600 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <Sparkles className="w-full h-full" />
        </div>
        <div className="text-center text-white relative z-10">
          <div className="mb-4 flex justify-center gap-2">
            <Sparkles className="w-8 h-8 text-yellow-200" />
            <Heart className="w-8 h-8 text-yellow-200" />
            <Sparkles className="w-8 h-8 text-yellow-200" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-3 tracking-wide">TRÂN TRỌNG KÍNH MỜI</h1>
          <p className="text-yellow-100 text-lg font-light">Tham dự lễ cưới của chúng tôi</p>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 120L1440 120L1440 0C1440 0 1140 80 720 80C300 80 0 0 0 0L0 120Z" fill="white"/>
          </svg>
        </div>
      </div>

      {/* Couple Names */}
      <div className="max-w-2xl mx-auto px-4 py-12 text-center">
        <div className="mb-10">
          <p className="text-amber-600 text-sm tracking-[0.3em] mb-6 font-semibold">CÔ DÂU & CHÚ RỂ</p>
          <h2 className="text-5xl md:text-6xl font-bold text-amber-900 mb-4">{brideName}</h2>
          <div className="flex items-center justify-center gap-4 my-6">
            <div className="h-px w-16 bg-amber-400"></div>
            <Heart className="w-6 h-6 text-amber-500 fill-amber-500" />
            <div className="h-px w-16 bg-amber-400"></div>
          </div>
          <h2 className="text-5xl md:text-6xl font-bold text-amber-900">{groomName}</h2>
        </div>

        {/* Wedding Date */}
        <div className="bg-gradient-to-br from-amber-100 to-yellow-100 rounded-xl shadow-xl p-8 mb-16 border-2 border-amber-300">
          <Calendar className="w-10 h-10 mx-auto text-amber-600 mb-4" />
          <p className="text-amber-700 text-sm tracking-widest mb-3">NGÀY CƯỚI</p>
          <p className="text-3xl font-bold text-amber-900">{weddingDate}</p>
        </div>

        {/* Location */}
        <div className="bg-gradient-to-br from-amber-100 to-yellow-100 rounded-xl shadow-xl p-8 mb-16 border-2 border-amber-300">
          <MapPin className="w-10 h-10 mx-auto text-amber-600 mb-4" />
          <p className="text-amber-700 text-sm tracking-widest mb-3">ĐỊA ĐIỂM</p>
          <p className="text-2xl font-semibold text-amber-900">{location}</p>
        </div>

        {/* Story */}
        <div className="bg-amber-50 rounded-xl p-8 mb-16 border border-amber-200 shadow-md">
          <p className="text-amber-800 text-lg leading-relaxed italic">{story}</p>
        </div>

        {/* RSVP Button */}
        <button className="bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-600 hover:to-yellow-600 text-white px-10 py-5 rounded-full font-bold text-xl shadow-2xl transition-all transform hover:scale-105 border-2 border-amber-400 mb-20">
          Xác Nhận Tham Dự
        </button>

        {/* Gift Section */}
        <div className="mt-24 pt-16 border-t-2 border-amber-200">
          <Gift className="w-10 h-10 mx-auto text-amber-600 mb-4" />
          <p className="text-amber-700 text-sm tracking-widest mb-2">QUÀ CƯỚI</p>
          <p className="text-amber-800 text-lg">Sự hiện diện của bạn là món quà quý giá nhất</p>
        </div>
      </div>

      {/* Footer */}
      <div className="bg-gradient-to-r from-amber-800 to-yellow-800 text-white py-10 mt-24">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <p className="text-amber-200 text-sm mb-2">Cảm ơn bạn đã chia sẻ niềm vui với chúng tôi</p>
          <p className="text-amber-300 text-xs">Wedding Card © 2025</p>
        </div>
      </div>
    </div>
  )
}
