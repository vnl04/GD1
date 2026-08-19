'use client'
import { Heart, Calendar, MapPin, Gift, Flower2 } from 'lucide-react'

interface EwedHoaDoBeTemplateProps {
  brideName?: string
  groomName?: string
  weddingDate?: string
  location?: string
  story?: string
}

export default function EwedHoaDoBeTemplate({
  brideName = 'Nguyễn Thị A',
  groomName = 'Trần Văn B',
  weddingDate = '01/01/2025',
  location = 'Hà Nội, Việt Nam',
  story = 'Chúng tôi trân trọng kính mời bạn tham dự lễ cưới của chúng tôi.'
}: EwedHoaDoBeTemplateProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-rose-50 to-pink-100 font-serif">
      {/* Header */}
      <div className="relative h-80 bg-gradient-to-br from-pink-600 via-rose-500 to-pink-700 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <Flower2 className="w-full h-full text-white" />
        </div>
        
        <div className="text-center text-white relative z-10">
          <p className="text-pink-100 text-sm tracking-[0.3em] mb-4 font-light">THƯ MỜI CƯỚI</p>
          <h1 className="text-5xl md:text-6xl font-bold mb-4 tracking-wide">Mẫu Hoa Đỏ Be</h1>
          <p className="text-pink-200 text-lg">{weddingDate}</p>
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
        {/* Couple Names */}
        <div className="mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-pink-800 mb-6">{brideName}</h2>
          <div className="flex items-center justify-center gap-4 my-6">
            <div className="h-px w-20 bg-pink-400" />
            <Heart className="w-6 h-6 text-pink-500 fill-pink-500" />
            <div className="h-px w-20 bg-pink-400" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-pink-800">{groomName}</h2>
        </div>

        {/* Invitation Text */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-12 border-2 border-pink-200">
          <p className="text-pink-700 text-xl font-semibold mb-6">Trân Trọng Kính Mời:</p>
          <p className="text-pink-600 text-lg mb-4">Quý Khách</p>
          <p className="text-pink-800 text-lg leading-relaxed">{story}</p>
        </div>

        {/* Wedding Date */}
        <div className="bg-gradient-to-br from-pink-100 to-rose-100 rounded-2xl shadow-xl p-8 mb-12 border-2 border-pink-200">
          <Calendar className="w-12 h-12 mx-auto text-pink-600 mb-4" />
          <p className="text-pink-600 text-sm tracking-[0.2em] mb-3 font-semibold">NGÀY CƯỚI</p>
          <p className="text-3xl font-bold text-pink-900">{weddingDate}</p>
        </div>

        {/* Location */}
        <div className="bg-gradient-to-br from-rose-100 to-pink-100 rounded-2xl shadow-xl p-8 mb-12 border-2 border-rose-200">
          <MapPin className="w-12 h-12 mx-auto text-rose-600 mb-4" />
          <p className="text-rose-600 text-sm tracking-[0.2em] mb-3 font-semibold">ĐỊA ĐIỂM</p>
          <p className="text-2xl font-semibold text-rose-900">{location}</p>
        </div>

        {/* RSVP Button */}
        <button className="bg-gradient-to-r from-pink-600 to-rose-600 hover:from-pink-700 hover:to-rose-700 text-white px-12 py-6 rounded-full font-bold text-xl shadow-xl transition-all transform hover:scale-105 border-2 border-pink-300 mb-16">
          Xác Nhận Tham Dự
        </button>

        {/* Gift Section */}
        <div className="mt-16 pt-12 border-t-2 border-pink-200">
          <Gift className="w-12 h-12 mx-auto text-pink-600 mb-4" />
          <p className="text-pink-600 text-sm tracking-[0.2em] mb-3 font-semibold">QUÀ CƯỚI</p>
          <p className="text-pink-800 text-lg font-light">Sự hiện diện của bạn là món quà quý giá nhất</p>
        </div>
      </div>

      {/* Footer */}
      <div className="bg-gradient-to-r from-pink-600 to-rose-600 text-white py-12 mt-16">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <p className="text-pink-100 text-sm mb-3">Cảm ơn bạn đã chia sẻ niềm vui với chúng tôi</p>
          <p className="text-pink-200 text-xs">Thiệp Cưới Online Long Thịnh © 2025</p>
        </div>
      </div>
    </div>
  )
}
