'use client'
import { Heart, Calendar, MapPin, Gift, Flower2, Sparkles, Gem } from 'lucide-react'

interface PearlOrchidTemplateProps {
  brideName?: string
  groomName?: string
  weddingDate?: string
  location?: string
  story?: string
}

export default function PearlOrchidTemplate({
  brideName = 'Nguyễn Thị A',
  groomName = 'Trần Văn B',
  weddingDate = '01/01/2025',
  location = 'Hà Nội, Việt Nam',
  story = 'Chúng tôi trân trọng kính mời bạn tham dự lễ cưới của chúng tôi.'
}: PearlOrchidTemplateProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-white to-purple-50 font-serif relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-full h-full" style={{
          backgroundImage: `radial-gradient(circle at 20% 50%, rgba(244, 114, 182, 0.3) 0%, transparent 50%),
                           radial-gradient(circle at 80% 50%, rgba(168, 85, 247, 0.3) 0%, transparent 50%),
                           radial-gradient(circle at 50% 80%, rgba(251, 191, 36, 0.2) 0%, transparent 50%)`
        }} />
      </div>

      {/* Floating Pearls */}
      <div className="absolute top-20 left-10 w-4 h-4 bg-gradient-to-br from-white to-gray-200 rounded-full shadow-lg opacity-60" />
      <div className="absolute top-40 right-20 w-3 h-3 bg-gradient-to-br from-white to-gray-200 rounded-full shadow-lg opacity-50" />
      <div className="absolute top-60 left-1/4 w-2 h-2 bg-gradient-to-br from-white to-gray-200 rounded-full shadow-lg opacity-40" />
      <div className="absolute bottom-40 right-1/3 w-5 h-5 bg-gradient-to-br from-white to-gray-200 rounded-full shadow-lg opacity-55" />

      {/* Header with Orchid Theme */}
      <div className="relative h-96 bg-gradient-to-br from-purple-600 via-pink-500 to-rose-400 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <Flower2 className="w-full h-full text-white" />
        </div>
        
        {/* Decorative Border */}
        <div className="absolute inset-4 border-4 border-white/20 rounded-lg" />
        <div className="absolute inset-8 border-2 border-white/10 rounded-lg" />
        
        {/* Pearl Accents */}
        <div className="absolute top-8 left-1/2 -translate-x-1/2 flex gap-2">
          <Gem className="w-6 h-6 text-amber-200 fill-amber-200" />
          <Sparkles className="w-6 h-6 text-white" />
          <Gem className="w-6 h-6 text-amber-200 fill-amber-200" />
        </div>

        <div className="text-center text-white relative z-10 px-6">
          <div className="mb-8 flex justify-center gap-4">
            <Flower2 className="w-12 h-12 text-pink-200" />
            <Heart className="w-12 h-12 text-pink-200 fill-pink-200" />
            <Flower2 className="w-12 h-12 text-pink-200" />
          </div>
          <p className="text-pink-100 text-sm tracking-[0.4em] mb-6 font-light">PEARL ORCHID</p>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-wide bg-gradient-to-r from-white via-pink-100 to-white bg-clip-text text-transparent">
            Wedding Invitation
          </h1>
          <p className="text-pink-100 text-xl font-light">Tham dự lễ cưới của chúng tôi</p>
        </div>

        {/* Bottom Wave */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 120L1440 120L1440 0C1440 0 1140 100 720 100C300 100 0 0 0 0L0 120Z" fill="white" fillOpacity="0.95"/>
          </svg>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-6 py-20 text-center relative z-10">
        {/* Couple Names */}
        <div className="mb-16">
          <p className="text-purple-600 text-sm tracking-[0.3em] mb-10 font-semibold">CÔ DÂU & CHÚ RỂ</p>
          <h2 className="text-6xl md:text-8xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 via-pink-500 to-purple-600 mb-10">{brideName}</h2>
          <div className="flex items-center justify-center gap-8 my-12">
            <div className="h-px w-32 bg-gradient-to-r from-transparent via-purple-400 to-purple-400" />
            <div className="flex gap-2">
              <Gem className="w-8 h-8 text-purple-500 fill-purple-500" />
              <Heart className="w-8 h-8 text-pink-500 fill-pink-500" />
              <Gem className="w-8 h-8 text-purple-500 fill-purple-500" />
            </div>
            <div className="h-px w-32 bg-gradient-to-l from-transparent via-purple-400 to-purple-400" />
          </div>
          <h2 className="text-6xl md:text-8xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 via-pink-500 to-purple-600">{groomName}</h2>
        </div>

        {/* Wedding Date */}
        <div className="bg-gradient-to-br from-purple-100 to-pink-100 rounded-3xl shadow-2xl p-12 mb-16 border-2 border-purple-200 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-purple-200/30 rounded-full -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-pink-200/30 rounded-full translate-y-1/2 -translate-x-1/2" />
          <div className="relative z-10">
            <Calendar className="w-14 h-14 mx-auto text-purple-600 mb-6" />
            <p className="text-purple-600 text-sm tracking-[0.3em] mb-5 font-semibold">NGÀY CƯỚI</p>
            <p className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-700 to-pink-600">{weddingDate}</p>
          </div>
        </div>

        {/* Location */}
        <div className="bg-gradient-to-br from-pink-100 to-purple-100 rounded-3xl shadow-2xl p-12 mb-16 border-2 border-pink-200 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-32 h-32 bg-pink-200/30 rounded-full -translate-y-1/2 -translate-x-1/2" />
          <div className="absolute bottom-0 right-0 w-24 h-24 bg-purple-200/30 rounded-full translate-y-1/2 translate-x-1/2" />
          <div className="relative z-10">
            <MapPin className="w-14 h-14 mx-auto text-pink-600 mb-6" />
            <p className="text-pink-600 text-sm tracking-[0.3em] mb-5 font-semibold">ĐỊA ĐIỂM</p>
            <p className="text-4xl font-semibold text-transparent bg-clip-text bg-gradient-to-r from-pink-700 to-purple-600">{location}</p>
          </div>
        </div>

        {/* Story */}
        <div className="bg-white/80 rounded-3xl p-12 mb-16 border-2 border-purple-200 shadow-lg backdrop-blur-sm">
          <p className="text-purple-800 text-2xl leading-relaxed font-light italic">{story}</p>
        </div>

        {/* RSVP Button */}
        <button className="bg-gradient-to-r from-purple-600 via-pink-500 to-purple-600 hover:from-purple-700 hover:via-pink-600 hover:to-purple-700 text-white px-16 py-8 rounded-full font-bold text-3xl shadow-2xl transition-all transform hover:scale-105 border-2 border-purple-300 mb-24">
          Xác Nhận Tham Dự
        </button>

        {/* Gift Section */}
        <div className="mt-28 pt-20 border-t-2 border-purple-200">
          <Gift className="w-14 h-14 mx-auto text-purple-600 mb-6" />
          <p className="text-purple-600 text-sm tracking-[0.3em] mb-4 font-semibold">QUÀ CƯỚI</p>
          <p className="text-purple-800 text-2xl font-light">Sự hiện diện của bạn là món quà quý giá nhất</p>
        </div>
      </div>

      {/* Footer */}
      <div className="bg-gradient-to-r from-purple-600 via-pink-500 to-purple-600 text-white py-16 mt-28">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="flex justify-center gap-3 mb-6">
            <Gem className="w-6 h-6 text-amber-200 fill-amber-200" />
            <Sparkles className="w-6 h-6 text-white" />
            <Gem className="w-6 h-6 text-amber-200 fill-amber-200" />
          </div>
          <p className="text-pink-100 text-sm mb-4">Cảm ơn bạn đã chia sẻ niềm vui với chúng tôi</p>
          <p className="text-pink-200 text-xs">Pearl Orchid Wedding © 2025</p>
        </div>
      </div>
    </div>
  )
}
