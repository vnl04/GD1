'use client'
import { Heart, Calendar, MapPin, Gift, TreePine } from 'lucide-react'

interface EwedDoMocNauTemplateProps {
  brideName?: string
  groomName?: string
  weddingDate?: string
  location?: string
  story?: string
}

export default function EwedDoMocNauTemplate({
  brideName = 'Nguyễn Thị A',
  groomName = 'Trần Văn B',
  weddingDate = '01/01/2025',
  location = 'Hà Nội, Việt Nam',
  story = 'Chúng tôi trân trọng kính mời bạn tham dự lễ cưới của chúng tôi.'
}: EwedDoMocNauTemplateProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-stone-50 via-amber-50 to-stone-100 font-serif">
      {/* Header */}
      <div className="relative h-80 bg-gradient-to-br from-stone-700 via-amber-700 to-stone-800 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <TreePine className="w-full h-full text-white" />
        </div>
        
        <div className="text-center text-white relative z-10">
          <p className="text-stone-200 text-sm tracking-[0.3em] mb-4 font-light">THƯ MỜI CƯỚI</p>
          <h1 className="text-5xl md:text-6xl font-bold mb-4 tracking-wide">{brideName} & {groomName}</h1>
          <p className="text-stone-300 text-lg">Thiệp Mời Cưới</p>
        </div>

        {/* Bottom Wave */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 120L1440 120L1440 0C1440 0 1140 80 720 80C300 80 0 0 0 0L0 120Z" fill="white"/>
          </svg>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-3xl mx-auto px-6 py-16 text-center">
        {/* Invitation Text */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-12 border-2 border-stone-200">
          <p className="text-stone-700 text-xl font-semibold mb-6">Trân Trọng Kính Mời:</p>
          <p className="text-stone-600 text-lg mb-4">Quý Khách</p>
          <p className="text-stone-800 text-lg leading-relaxed">{story}</p>
        </div>

        {/* Wedding Date */}
        <div className="bg-gradient-to-br from-stone-100 to-amber-100 rounded-2xl shadow-xl p-8 mb-12 border-2 border-stone-200">
          <Calendar className="w-12 h-12 mx-auto text-stone-600 mb-4" />
          <p className="text-stone-600 text-sm tracking-[0.2em] mb-3 font-semibold">NGÀY CƯỚI</p>
          <p className="text-3xl font-bold text-stone-900">{weddingDate}</p>
        </div>

        {/* Location */}
        <div className="bg-gradient-to-br from-amber-100 to-stone-100 rounded-2xl shadow-xl p-8 mb-12 border-2 border-amber-200">
          <MapPin className="w-12 h-12 mx-auto text-amber-600 mb-4" />
          <p className="text-amber-600 text-sm tracking-[0.2em] mb-3 font-semibold">ĐỊA ĐIỂM</p>
          <p className="text-2xl font-semibold text-amber-900">{location}</p>
        </div>

        {/* RSVP Button */}
        <button className="bg-gradient-to-r from-stone-700 to-amber-700 hover:from-stone-800 hover:to-amber-800 text-white px-12 py-6 rounded-full font-bold text-xl shadow-xl transition-all transform hover:scale-105 border-2 border-stone-300 mb-16">
          Xác Nhận Tham Dự
        </button>

        {/* Gift Section */}
        <div className="mt-16 pt-12 border-t-2 border-stone-200">
          <Gift className="w-12 h-12 mx-auto text-stone-600 mb-4" />
          <p className="text-stone-600 text-sm tracking-[0.2em] mb-3 font-semibold">QUÀ CƯỚI</p>
          <p className="text-stone-800 text-lg font-light">Sự hiện diện của bạn là món quà quý giá nhất</p>
        </div>
      </div>

      {/* Footer */}
      <div className="bg-gradient-to-r from-stone-700 to-amber-700 text-white py-12 mt-16">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <p className="text-stone-200 text-sm mb-3">Cảm ơn bạn đã chia sẻ niềm vui với chúng tôi</p>
          <p className="text-stone-300 text-xs">Thiệp Cưới Online Long Thịnh © 2025</p>
        </div>
      </div>
    </div>
  )
}
