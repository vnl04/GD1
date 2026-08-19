'use client'
import { Heart, Calendar, MapPin, Gift, Crown } from 'lucide-react'

interface ThiepMauVangXanhTemplateProps {
  brideName?: string
  groomName?: string
  weddingDate?: string
  location?: string
  story?: string
}

export default function ThiepMauVangXanhTemplate({
  brideName = 'Nguyễn Thị A',
  groomName = 'Trần Văn B',
  weddingDate = '01/01/2025',
  location = 'Hà Nội, Việt Nam',
  story = 'Chúng tôi trân trọng kính mời bạn tham dự lễ cưới của chúng tôi.'
}: ThiepMauVangXanhTemplateProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-green-50 to-yellow-100 font-serif">
      <div className="relative h-96 bg-gradient-to-br from-yellow-600 via-green-500 to-yellow-700 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <Crown className="w-full h-full text-white" />
        </div>
        <div className="text-center text-white relative z-10">
          <p className="text-yellow-100 text-sm tracking-[0.3em] mb-4 font-light">THƯ MỜI CƯỚI</p>
          <h1 className="text-5xl md:text-6xl font-bold mb-4 tracking-wide">{brideName}</h1>
          <div className="flex items-center justify-center gap-4 my-4">
            <Heart className="w-8 h-8 text-white fill-white" />
            <h1 className="text-5xl md:text-6xl font-bold tracking-wide">{groomName}</h1>
          </div>
          <p className="text-yellow-200 text-lg">{weddingDate}</p>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 120L1440 120L1440 0C1440 0 1140 80 720 80C300 80 0 0 0 0L0 120Z" fill="white"/>
          </svg>
        </div>
      </div>
      <div className="max-w-3xl mx-auto px-6 py-16 text-center">
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-12 border-2 border-yellow-200">
          <p className="text-yellow-700 text-xl font-semibold mb-6">Trân Trọng Kính Mời:</p>
          <p className="text-yellow-600 text-lg mb-4">Quý Khách</p>
          <p className="text-yellow-800 text-lg leading-relaxed">{story}</p>
        </div>
        <div className="bg-gradient-to-br from-yellow-100 to-green-100 rounded-2xl shadow-xl p-8 mb-12 border-2 border-yellow-200">
          <Calendar className="w-12 h-12 mx-auto text-yellow-600 mb-4" />
          <p className="text-yellow-600 text-sm tracking-[0.2em] mb-3 font-semibold">NGÀY CƯỚI</p>
          <p className="text-3xl font-bold text-yellow-900">{weddingDate}</p>
        </div>
        <div className="bg-gradient-to-br from-green-100 to-yellow-100 rounded-2xl shadow-xl p-8 mb-12 border-2 border-green-200">
          <MapPin className="w-12 h-12 mx-auto text-green-600 mb-4" />
          <p className="text-green-600 text-sm tracking-[0.2em] mb-3 font-semibold">ĐỊA ĐIỂM</p>
          <p className="text-2xl font-semibold text-green-900">{location}</p>
        </div>
        <button className="bg-gradient-to-r from-yellow-600 to-green-600 hover:from-yellow-700 hover:to-green-700 text-white px-12 py-6 rounded-full font-bold text-xl shadow-xl transition-all transform hover:scale-105 border-2 border-yellow-300 mb-16">
          Xác Nhận Tham Dự
        </button>
        <div className="mt-16 pt-12 border-t-2 border-yellow-200">
          <Gift className="w-12 h-12 mx-auto text-yellow-600 mb-4" />
          <p className="text-yellow-600 text-sm tracking-[0.2em] mb-3 font-semibold">QUÀ CƯỚI</p>
          <p className="text-yellow-800 text-lg font-light">Sự hiện diện của bạn là món quà quý giá nhất</p>
        </div>
      </div>
      <div className="bg-gradient-to-r from-yellow-600 to-green-600 text-white py-12 mt-16">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <p className="text-yellow-100 text-sm mb-3">Cảm ơn bạn đã chia sẻ niềm vui với chúng tôi</p>
          <p className="text-yellow-200 text-xs">Thiệp Cưới Online © 2025</p>
        </div>
      </div>
    </div>
  )
}
