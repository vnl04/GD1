'use client'
import { Heart, Calendar, MapPin, Gift, Leaf, TreePine } from 'lucide-react'

interface RusticTemplateProps {
  brideName?: string
  groomName?: string
  weddingDate?: string
  location?: string
  story?: string
}

export default function RusticTemplate({
  brideName = 'Nguyễn Thị A',
  groomName = 'Trần Văn B',
  weddingDate = '01/01/2025',
  location = 'Hà Nội, Việt Nam',
  story = 'Chúng tôi trân trọng kính mời bạn tham dự lễ cưới của chúng tôi.'
}: RusticTemplateProps) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-stone-100 via-amber-50 to-stone-100 font-serif">
      {/* Rustic Header */}
      <div className="relative h-80 bg-gradient-to-br from-stone-700 via-amber-800 to-stone-800 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <TreePine className="w-full h-full text-amber-200" />
        </div>
        
        {/* Decorative Leaves */}
        <div className="absolute top-10 left-10 opacity-20">
          <Leaf className="w-16 h-16 text-amber-200" />
        </div>
        <div className="absolute top-20 right-20 opacity-20">
          <Leaf className="w-12 h-12 text-amber-200" />
        </div>
        <div className="absolute bottom-20 left-20 opacity-20">
          <Leaf className="w-14 h-14 text-amber-200" />
        </div>
        <div className="absolute bottom-10 right-10 opacity-20">
          <Leaf className="w-10 h-10 text-amber-200" />
        </div>
        
        <div className="text-center text-amber-50 relative z-10">
          <div className="mb-6 flex justify-center gap-3">
            <Heart className="w-10 h-10 text-amber-300 fill-amber-300" />
            <Leaf className="w-10 h-10 text-amber-300" />
            <Heart className="w-10 h-10 text-amber-300 fill-amber-300" />
          </div>
          <p className="text-amber-200 text-sm tracking-[0.3em] mb-4 font-light">TRÂN TRỌNG KÍNH MỜI</p>
          <h1 className="text-5xl md:text-6xl font-bold mb-4 tracking-wide text-amber-50">
            Wedding Invitation
          </h1>
          <p className="text-amber-200 text-lg font-light">Tham dự lễ cưới của chúng tôi</p>
        </div>
        
        {/* Bottom Wave */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 120L1440 120L1440 0C1440 0 1140 80 720 80C300 80 0 0 0 0L0 120Z" fill="white"/>
          </svg>
        </div>
      </div>

      {/* Couple Names */}
      <div className="max-w-3xl mx-auto px-6 py-16 text-center">
        <div className="mb-12">
          <p className="text-stone-600 text-sm tracking-[0.3em] mb-8 font-semibold">CÔ DÂU & CHÚ RỂ</p>
          <h2 className="text-5xl md:text-7xl font-bold text-stone-800 mb-6">{brideName}</h2>
          <div className="flex items-center justify-center gap-6 my-8">
            <div className="h-px w-24 bg-gradient-to-r from-transparent via-stone-400 to-stone-400" />
            <Leaf className="w-8 h-8 text-stone-500" />
            <div className="h-px w-24 bg-gradient-to-l from-transparent via-stone-400 to-stone-400" />
          </div>
          <h2 className="text-5xl md:text-7xl font-bold text-stone-800">{groomName}</h2>
        </div>

        {/* Wedding Date */}
        <div className="bg-gradient-to-br from-stone-100 to-amber-100 rounded-2xl shadow-2xl p-10 mb-16 border-2 border-stone-200">
          <Calendar className="w-12 h-12 mx-auto text-stone-600 mb-5" />
          <p className="text-stone-600 text-sm tracking-[0.3em] mb-4 font-semibold">NGÀY CƯỚI</p>
          <p className="text-4xl font-bold text-stone-900">{weddingDate}</p>
        </div>

        {/* Location */}
        <div className="bg-gradient-to-br from-stone-100 to-amber-100 rounded-2xl shadow-2xl p-10 mb-16 border-2 border-stone-200">
          <MapPin className="w-12 h-12 mx-auto text-stone-600 mb-5" />
          <p className="text-stone-600 text-sm tracking-[0.3em] mb-4 font-semibold">ĐỊA ĐIỂM</p>
          <p className="text-3xl font-semibold text-stone-900">{location}</p>
        </div>

        {/* Story */}
        <div className="bg-stone-50/80 rounded-2xl p-10 mb-16 border border-stone-200 shadow-lg">
          <p className="text-stone-700 text-xl leading-relaxed font-light italic">{story}</p>
        </div>

        {/* RSVP Button */}
        <button className="bg-gradient-to-r from-stone-700 to-amber-700 hover:from-stone-800 hover:to-amber-800 text-white px-12 py-6 rounded-full font-bold text-2xl shadow-2xl transition-all transform hover:scale-105 border-2 border-stone-400 mb-20">
          Xác Nhận Tham Dự
        </button>

        {/* Gift Section */}
        <div className="mt-24 pt-16 border-t-2 border-stone-200">
          <Gift className="w-12 h-12 mx-auto text-stone-600 mb-5" />
          <p className="text-stone-600 text-sm tracking-[0.3em] mb-3 font-semibold">QUÀ CƯỚI</p>
          <p className="text-stone-700 text-xl font-light">Sự hiện diện của bạn là món quà quý giá nhất</p>
        </div>
      </div>

      {/* Footer */}
      <div className="bg-gradient-to-r from-stone-800 to-amber-800 text-amber-50 py-12 mt-24">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <p className="text-amber-200 text-sm mb-3">Cảm ơn bạn đã chia sẻ niềm vui với chúng tôi</p>
          <p className="text-amber-300 text-xs">Wedding Invitation © 2025</p>
        </div>
      </div>
    </div>
  )
}
