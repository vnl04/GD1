'use client'
import { Heart, Calendar, MapPin, Gift, Flower2 } from 'lucide-react'

interface PinkTemplateProps {
  brideName?: string
  groomName?: string
  weddingDate?: string
  location?: string
  story?: string
}

export default function PinkTemplate({
  brideName = 'Nguyễn Thị A',
  groomName = 'Trần Văn B',
  weddingDate = '01/01/2025',
  location = 'Hà Nội, Việt Nam',
  story = 'Chúng tôi trân trọng kính mời bạn tham dự lễ cưới của chúng tôi.'
}: PinkTemplateProps) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-50 to-rose-100 font-serif">
      {/* Romantic Header */}
      <div className="relative h-72 bg-gradient-to-br from-pink-400 via-rose-400 to-pink-500 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <Flower2 className="w-full h-full" />
        </div>
        <div className="text-center text-white relative z-10">
          <div className="mb-4 flex justify-center gap-3">
            <Heart className="w-8 h-8 text-pink-200 fill-pink-200" />
            <Heart className="w-8 h-8 text-pink-200 fill-pink-200" />
            <Heart className="w-8 h-8 text-pink-200 fill-pink-200" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-3">TRÂN TRỌNG KÍNH MỜI</h1>
          <p className="text-pink-100 text-lg">Tham dự lễ cưới của chúng tôi</p>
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
          <p className="text-pink-600 text-sm tracking-[0.2em] mb-6 font-semibold">CÔ DÂU & CHÚ RỂ</p>
          <h2 className="text-5xl md:text-6xl font-bold text-pink-900 mb-4">{brideName}</h2>
          <div className="flex items-center justify-center gap-4 my-6">
            <Heart className="w-6 h-6 text-pink-500 fill-pink-500" />
            <Heart className="w-6 h-6 text-pink-500 fill-pink-500" />
            <Heart className="w-6 h-6 text-pink-500 fill-pink-500" />
          </div>
          <h2 className="text-5xl md:text-6xl font-bold text-pink-900">{groomName}</h2>
        </div>

        {/* Wedding Date */}
        <div className="bg-gradient-to-br from-pink-100 to-rose-100 rounded-xl shadow-xl p-8 mb-16 border-2 border-pink-300">
          <Calendar className="w-10 h-10 mx-auto text-pink-600 mb-4" />
          <p className="text-pink-700 text-sm tracking-widest mb-3">NGÀY CƯỚI</p>
          <p className="text-3xl font-bold text-pink-900">{weddingDate}</p>
        </div>

        {/* Location */}
        <div className="bg-gradient-to-br from-pink-100 to-rose-100 rounded-xl shadow-xl p-8 mb-16 border-2 border-pink-300">
          <MapPin className="w-10 h-10 mx-auto text-pink-600 mb-4" />
          <p className="text-pink-700 text-sm tracking-widest mb-3">ĐỊA ĐIỂM</p>
          <p className="text-2xl font-semibold text-pink-900">{location}</p>
        </div>

        {/* Story */}
        <div className="bg-pink-50 rounded-xl p-8 mb-16 border border-pink-200 shadow-md">
          <p className="text-pink-800 text-lg leading-relaxed italic">{story}</p>
        </div>

        {/* RSVP Button */}
        <button className="bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white px-10 py-5 rounded-full font-bold text-xl shadow-2xl transition-all transform hover:scale-105 border-2 border-pink-400 mb-20">
          Xác Nhận Tham Dư
        </button>

        {/* Gift Section */}
        <div className="mt-24 pt-16 border-t-2 border-pink-200">
          <Gift className="w-10 h-10 mx-auto text-pink-600 mb-4" />
          <p className="text-pink-700 text-sm tracking-widest mb-2">QUÀ CƯỚI</p>
          <p className="text-pink-800 text-lg">Sự hiện diện của bạn là món quà quý giá nhất</p>
        </div>
      </div>

      {/* Footer */}
      <div className="bg-gradient-to-r from-pink-600 to-rose-600 text-white py-10 mt-24">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <p className="text-pink-100 text-sm mb-2">Cảm ơn bạn đã chia sẻ niềm vui với chúng tôi</p>
          <p className="text-pink-200 text-xs">Wedding Card © 2025</p>
        </div>
      </div>
    </div>
  )
}
