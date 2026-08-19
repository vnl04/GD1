'use client'
import { Heart, Calendar, MapPin, Gift, Crown, Star, Shield } from 'lucide-react'

interface RoyalBlueTemplateProps {
  brideName?: string
  groomName?: string
  weddingDate?: string
  location?: string
  story?: string
}

export default function RoyalBlueTemplate({
  brideName = 'Nguyễn Thị A',
  groomName = 'Trần Văn B',
  weddingDate = '01/01/2025',
  location = 'Hà Nội, Việt Nam',
  story = 'Chúng tôi trân trọng kính mời bạn tham dự lễ cưới của chúng tôi.'
}: RoyalBlueTemplateProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 font-serif relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-full h-full" style={{
          backgroundImage: `radial-gradient(circle at 30% 40%, rgba(59, 130, 246, 0.4) 0%, transparent 50%),
                           radial-gradient(circle at 70% 60%, rgba(147, 51, 234, 0.3) 0%, transparent 50%),
                           radial-gradient(circle at 50% 30%, rgba(30, 58, 138, 0.5) 0%, transparent 50%)`
        }} />
      </div>

      {/* Stars */}
      <div className="absolute top-32 left-20 w-2 h-2 bg-white rounded-full opacity-60" />
      <div className="absolute top-48 right-32 w-1 h-1 bg-white rounded-full opacity-40" />
      <div className="absolute top-64 left-1/3 w-1.5 h-1.5 bg-white rounded-full opacity-50" />
      <div className="absolute bottom-48 right-1/4 w-2 h-2 bg-white rounded-full opacity-55" />
      <div className="absolute top-80 right-1/3 w-1 h-1 bg-white rounded-full opacity-35" />

      {/* Header with Royal Theme */}
      <div className="relative h-96 bg-gradient-to-br from-blue-900 via-indigo-900 to-blue-800 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 opacity-15">
          <Shield className="w-full h-full text-blue-300" />
        </div>
        
        {/* Decorative Border */}
        <div className="absolute inset-6 border-4 border-blue-400/30 rounded-lg" />
        <div className="absolute inset-12 border-2 border-blue-300/20 rounded-lg" />
        
        {/* Crown */}
        <div className="absolute top-8 left-1/2 -translate-x-1/2">
          <Crown className="w-16 h-16 text-amber-400 fill-amber-400" />
        </div>

        {/* Stars */}
        <div className="absolute top-16 left-1/4">
          <Star className="w-8 h-8 text-amber-300 fill-amber-300" />
        </div>
        <div className="absolute top-16 right-1/4">
          <Star className="w-8 h-8 text-amber-300 fill-amber-300" />
        </div>

        <div className="text-center text-white relative z-10 px-6">
          <div className="mb-8 flex justify-center gap-4">
            <Star className="w-12 h-12 text-amber-300 fill-amber-300" />
            <Heart className="w-12 h-12 text-blue-300 fill-blue-300" />
            <Star className="w-12 h-12 text-amber-300 fill-amber-300" />
          </div>
          <p className="text-blue-200 text-sm tracking-[0.4em] mb-6 font-light">ROYAL BLUE</p>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-wide bg-gradient-to-r from-blue-200 via-white to-blue-200 bg-clip-text text-transparent">
            Wedding Invitation
          </h1>
          <p className="text-blue-200 text-xl font-light">Tham dự lễ cưới hoàng gia của chúng tôi</p>
        </div>

        {/* Bottom Wave */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 120L1440 120L1440 0C1440 0 1140 100 720 100C300 100 0 0 0 0L0 120Z" fill="rgba(15, 23, 42, 0.8)"/>
          </svg>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-6 py-20 text-center relative z-10">
        {/* Couple Names */}
        <div className="mb-16">
          <p className="text-blue-400 text-sm tracking-[0.3em] mb-10 font-semibold">CÔ DÂU & CHÚ RỂ</p>
          <h2 className="text-6xl md:text-8xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-white to-blue-400 mb-10">{brideName}</h2>
          <div className="flex items-center justify-center gap-8 my-12">
            <div className="h-px w-32 bg-gradient-to-r from-transparent via-blue-400 to-blue-400" />
            <div className="flex gap-2">
              <Crown className="w-8 h-8 text-amber-400 fill-amber-400" />
              <Heart className="w-8 h-8 text-blue-400 fill-blue-400" />
              <Crown className="w-8 h-8 text-amber-400 fill-amber-400" />
            </div>
            <div className="h-px w-32 bg-gradient-to-l from-transparent via-blue-400 to-blue-400" />
          </div>
          <h2 className="text-6xl md:text-8xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-white to-blue-400">{groomName}</h2>
        </div>

        {/* Wedding Date */}
        <div className="bg-gradient-to-br from-blue-900/50 to-indigo-900/50 rounded-3xl shadow-2xl p-12 mb-16 border-2 border-blue-500/30 relative overflow-hidden backdrop-blur-sm">
          <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/20 rounded-full -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-indigo-500/20 rounded-full translate-y-1/2 -translate-x-1/2" />
          <div className="relative z-10">
            <Calendar className="w-14 h-14 mx-auto text-blue-400 mb-6" />
            <p className="text-blue-400 text-sm tracking-[0.3em] mb-5 font-semibold">NGÀY CƯỚI</p>
            <p className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-white">{weddingDate}</p>
          </div>
        </div>

        {/* Location */}
        <div className="bg-gradient-to-br from-indigo-900/50 to-blue-900/50 rounded-3xl shadow-2xl p-12 mb-16 border-2 border-indigo-500/30 relative overflow-hidden backdrop-blur-sm">
          <div className="absolute top-0 left-0 w-32 h-32 bg-indigo-500/20 rounded-full -translate-y-1/2 -translate-x-1/2" />
          <div className="absolute bottom-0 right-0 w-24 h-24 bg-blue-500/20 rounded-full translate-y-1/2 translate-x-1/2" />
          <div className="relative z-10">
            <MapPin className="w-14 h-14 mx-auto text-indigo-400 mb-6" />
            <p className="text-indigo-400 text-sm tracking-[0.3em] mb-5 font-semibold">ĐỊA ĐIỂM</p>
            <p className="text-4xl font-semibold text-transparent bg-clip-text bg-gradient-to-r from-indigo-300 to-white">{location}</p>
          </div>
        </div>

        {/* Story */}
        <div className="bg-slate-800/50 rounded-3xl p-12 mb-16 border-2 border-blue-500/30 shadow-lg backdrop-blur-sm">
          <p className="text-blue-100 text-2xl leading-relaxed font-light italic">{story}</p>
        </div>

        {/* RSVP Button */}
        <button className="bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-600 hover:from-blue-700 hover:via-indigo-700 hover:to-blue-700 text-white px-16 py-8 rounded-full font-bold text-3xl shadow-2xl transition-all transform hover:scale-105 border-2 border-blue-400 mb-24">
          Xác Nhận Tham Dự
        </button>

        {/* Gift Section */}
        <div className="mt-28 pt-20 border-t-2 border-blue-500/30">
          <Gift className="w-14 h-14 mx-auto text-blue-400 mb-6" />
          <p className="text-blue-400 text-sm tracking-[0.3em] mb-4 font-semibold">QUÀ CƯỚI</p>
          <p className="text-blue-100 text-2xl font-light">Sự hiện diện của bạn là món quà quý giá nhất</p>
        </div>
      </div>

      {/* Footer */}
      <div className="bg-gradient-to-r from-blue-900 via-indigo-900 to-blue-900 text-white py-16 mt-28">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="flex justify-center gap-3 mb-6">
            <Crown className="w-6 h-6 text-amber-400 fill-amber-400" />
            <Star className="w-6 h-6 text-amber-300 fill-amber-300" />
            <Crown className="w-6 h-6 text-amber-400 fill-amber-400" />
          </div>
          <p className="text-blue-200 text-sm mb-4">Cảm ơn bạn đã chia sẻ niềm vui với chúng tôi</p>
          <p className="text-blue-300 text-xs">Royal Blue Wedding © 2025</p>
        </div>
      </div>
    </div>
  )
}
