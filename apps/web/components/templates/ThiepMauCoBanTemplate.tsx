'use client'
import { Heart, Calendar, MapPin, Gift } from 'lucide-react'

interface ThiepMauCoBanTemplateProps {
  brideName?: string
  groomName?: string
  weddingDate?: string
  location?: string
  story?: string
}

export default function ThiepMauCoBanTemplate({
  brideName = 'Nguyễn Thị A',
  groomName = 'Trần Văn B',
  weddingDate = '01/01/2025',
  location = 'Hà Nội, Việt Nam',
  story = 'Chúng tôi trân trọng kính mời bạn tham dự lễ cưới của chúng tôi.'
}: ThiepMauCoBanTemplateProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-slate-50 to-gray-100 font-serif">
      <div className="relative h-96 bg-gradient-to-br from-gray-700 via-slate-600 to-gray-800 flex items-center justify-center overflow-hidden">
        <div className="text-center text-white relative z-10">
          <p className="text-gray-200 text-sm tracking-[0.3em] mb-4 font-light">THƯ MỜI CƯỚI</p>
          <h1 className="text-5xl md:text-6xl font-bold mb-4 tracking-wide">{brideName}</h1>
          <div className="flex items-center justify-center gap-4 my-4">
            <Heart className="w-8 h-8 text-white fill-white" />
            <h1 className="text-5xl md:text-6xl font-bold tracking-wide">{groomName}</h1>
          </div>
          <p className="text-gray-300 text-lg">{weddingDate}</p>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 120L1440 120L1440 0C1440 0 1140 80 720 80C300 80 0 0 0 0L0 120Z" fill="white"/>
          </svg>
        </div>
      </div>
      <div className="max-w-3xl mx-auto px-6 py-16 text-center">
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-12 border-2 border-gray-200">
          <p className="text-gray-700 text-xl font-semibold mb-6">Trân Trọng Kính Mời:</p>
          <p className="text-gray-600 text-lg mb-4">Quý Khách</p>
          <p className="text-gray-800 text-lg leading-relaxed">{story}</p>
        </div>
        <div className="bg-gradient-to-br from-gray-100 to-slate-100 rounded-2xl shadow-xl p-8 mb-12 border-2 border-gray-200">
          <Calendar className="w-12 h-12 mx-auto text-gray-600 mb-4" />
          <p className="text-gray-600 text-sm tracking-[0.2em] mb-3 font-semibold">NGÀY CƯỚI</p>
          <p className="text-3xl font-bold text-gray-900">{weddingDate}</p>
        </div>
        <div className="bg-gradient-to-br from-slate-100 to-gray-100 rounded-2xl shadow-xl p-8 mb-12 border-2 border-slate-200">
          <MapPin className="w-12 h-12 mx-auto text-slate-600 mb-4" />
          <p className="text-slate-600 text-sm tracking-[0.2em] mb-3 font-semibold">ĐỊA ĐIỂM</p>
          <p className="text-2xl font-semibold text-slate-900">{location}</p>
        </div>
        <button className="bg-gradient-to-r from-gray-700 to-slate-700 hover:from-gray-800 hover:to-slate-800 text-white px-12 py-6 rounded-full font-bold text-xl shadow-xl transition-all transform hover:scale-105 border-2 border-gray-300 mb-16">
          Xác Nhận Tham Dự
        </button>
        <div className="mt-16 pt-12 border-t-2 border-gray-200">
          <Gift className="w-12 h-12 mx-auto text-gray-600 mb-4" />
          <p className="text-gray-600 text-sm tracking-[0.2em] mb-3 font-semibold">QUÀ CƯỚI</p>
          <p className="text-gray-800 text-lg font-light">Sự hiện diện của bạn là món quà quý giá nhất</p>
        </div>
      </div>
      <div className="bg-gradient-to-r from-gray-700 to-slate-700 text-white py-12 mt-16">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <p className="text-gray-200 text-sm mb-3">Cảm ơn bạn đã chia sẻ niềm vui với chúng tôi</p>
          <p className="text-gray-300 text-xs">Thiệp Cưới Online © 2025</p>
        </div>
      </div>
    </div>
  )
}
