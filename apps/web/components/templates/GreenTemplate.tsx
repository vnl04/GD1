'use client'
import { Heart, Calendar, MapPin, Gift } from 'lucide-react'

interface GreenTemplateProps {
  brideName?: string
  groomName?: string
  weddingDate?: string
  location?: string
  story?: string
}

export default function GreenTemplate({
  brideName = 'Nguyễn Thị A',
  groomName = 'Trần Văn B',
  weddingDate = '01/01/2025',
  location = 'Hà Nội, Việt Nam',
  story = 'Chúng tôi trân trọng kính mời bạn tham dự lễ cưới của chúng tôi.'
}: GreenTemplateProps) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-green-100 font-serif">
      {/* Header Section */}
      <div className="relative h-64 bg-gradient-to-br from-green-600 to-green-800 flex items-center justify-center">
        <div className="text-center text-white">
          <div className="mb-4">
            <Heart className="w-12 h-12 mx-auto text-green-200" />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold mb-2">TRÂN TRỌNG KÍNH MỜI</h1>
          <p className="text-green-100 text-lg">Tham dự lễ cưới của chúng tôi</p>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 120L1440 120L1440 0C1440 0 1140 80 720 80C300 80 0 0 0 0L0 120Z" fill="white"/>
          </svg>
        </div>
      </div>

      {/* Couple Names */}
      <div className="max-w-2xl mx-auto px-4 py-12 text-center">
        <div className="mb-8">
          <p className="text-green-600 text-sm tracking-widest mb-4">CÔ DÂU & CHÚ RỂ</p>
          <h2 className="text-4xl md:text-5xl font-bold text-green-800 mb-2">{brideName}</h2>
          <p className="text-2xl text-green-600 mb-6">&</p>
          <h2 className="text-4xl md:text-5xl font-bold text-green-800">{groomName}</h2>
        </div>

        {/* Wedding Date */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-16 border-2 border-green-200">
          <Calendar className="w-8 h-8 mx-auto text-green-600 mb-3" />
          <p className="text-green-600 text-sm mb-2">NGÀY CƯỚI</p>
          <p className="text-2xl font-bold text-green-800">{weddingDate}</p>
        </div>

        {/* Location */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-16 border-2 border-green-200">
          <MapPin className="w-8 h-8 mx-auto text-green-600 mb-3" />
          <p className="text-green-600 text-sm mb-2">ĐỊA ĐIỂM</p>
          <p className="text-xl font-semibold text-green-800">{location}</p>
        </div>

        {/* Story */}
        <div className="bg-green-50 rounded-lg p-6 mb-16 border border-green-200">
          <p className="text-green-700 text-lg leading-relaxed">{story}</p>
        </div>

        {/* RSVP Button */}
        <button className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-full font-semibold text-lg shadow-lg transition-all transform hover:scale-105 mb-20">
          Xác Nhận Tham Dự
        </button>

        {/* Gift Section */}
        <div className="mt-24 pt-16 border-t border-green-200">
          <Gift className="w-8 h-8 mx-auto text-green-600 mb-3" />
          <p className="text-green-600 text-sm mb-2">QUÀ CƯỚI</p>
          <p className="text-green-700">Sự hiện diện của bạn là món quà quý giá nhất</p>
        </div>
      </div>

      {/* Footer */}
      <div className="bg-green-800 text-white py-8 mt-24">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <p className="text-green-200 text-sm">Cảm ơn bạn đã chia sẻ niềm vui với chúng tôi</p>
          <p className="text-green-300 text-xs mt-2">Wedding Card © 2025</p>
        </div>
      </div>
    </div>
  )
}
