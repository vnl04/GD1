'use client'
import { Heart, Calendar, MapPin, Gift, Crown, Sparkles } from 'lucide-react'

interface LuxuryTemplateProps {
  brideName?: string
  groomName?: string
  weddingDate?: string
  location?: string
  story?: string
}

export default function LuxuryTemplate({
  brideName = 'Nguyễn Thị A',
  groomName = 'Trần Văn B',
  weddingDate = '01/01/2025',
  location = 'Hà Nội, Việt Nam',
  story = 'Chúng tôi trân trọng kính mời bạn tham dự lễ cưới của chúng tôi.'
}: LuxuryTemplateProps) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 font-serif">
      {/* Luxury Header */}
      <div className="relative h-96 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <Sparkles className="w-full h-full text-purple-300" />
        </div>
        
        {/* Crown Icon */}
        <div className="absolute top-8 left-1/2 -translate-x-1/2">
          <Crown className="w-16 h-16 text-purple-400 fill-purple-400" />
        </div>
        
        {/* Decorative Border */}
        <div className="absolute inset-8 border-2 border-purple-500/30 rounded-lg" />
        <div className="absolute inset-12 border border-purple-400/20 rounded-lg" />
        
        <div className="text-center text-white relative z-10">
          <div className="mb-8 flex justify-center gap-4">
            <Sparkles className="w-12 h-12 text-purple-300" />
            <Heart className="w-12 h-12 text-purple-300 fill-purple-300" />
            <Sparkles className="w-12 h-12 text-purple-300" />
          </div>
          <p className="text-purple-200 text-sm tracking-[0.4em] mb-6 font-light">ROYAL WEDDING</p>
          <h1 className="text-6xl md:text-7xl font-bold mb-6 tracking-wide bg-gradient-to-r from-purple-200 via-white to-purple-200 bg-clip-text text-transparent">
            Wedding Invitation
          </h1>
          <p className="text-purple-200 text-lg font-light">Tham dự lễ cưới hoàng gia của chúng tôi</p>
        </div>
        
        {/* Bottom Wave */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 120L1440 120L1440 0C1440 0 1140 80 720 80C300 80 0 0 0 0L0 120Z" fill="rgba(30, 41, 59, 0.5)"/>
          </svg>
        </div>
      </div>

      {/* Couple Names */}
      <div className="max-w-4xl mx-auto px-6 py-20 text-center">
        <div className="mb-16">
          <p className="text-purple-300 text-sm tracking-[0.3em] mb-10 font-semibold">CÔ DÂU & CHÚ RỂ</p>
          <h2 className="text-6xl md:text-8xl font-bold text-white mb-8 bg-gradient-to-r from-purple-200 via-white to-purple-200 bg-clip-text text-transparent">{brideName}</h2>
          <div className="flex items-center justify-center gap-8 my-10">
            <div className="h-px w-32 bg-gradient-to-r from-transparent via-purple-400 to-purple-400" />
            <Crown className="w-10 h-10 text-purple-400 fill-purple-400" />
            <div className="h-px w-32 bg-gradient-to-l from-transparent via-purple-400 to-purple-400" />
          </div>
          <h2 className="text-6xl md:text-8xl font-bold text-white bg-gradient-to-r from-purple-200 via-white to-purple-200 bg-clip-text text-transparent">{groomName}</h2>
        </div>

        {/* Wedding Date */}
        <div className="bg-gradient-to-br from-purple-900/50 to-slate-800/50 rounded-3xl shadow-2xl p-12 mb-20 border-2 border-purple-500/30 backdrop-blur-sm">
          <Calendar className="w-14 h-14 mx-auto text-purple-300 mb-6" />
          <p className="text-purple-300 text-sm tracking-[0.3em] mb-5 font-semibold">NGÀY CƯỚI</p>
          <p className="text-5xl font-bold text-white">{weddingDate}</p>
        </div>

        {/* Location */}
        <div className="bg-gradient-to-br from-purple-900/50 to-slate-800/50 rounded-3xl shadow-2xl p-12 mb-20 border-2 border-purple-500/30 backdrop-blur-sm">
          <MapPin className="w-14 h-14 mx-auto text-purple-300 mb-6" />
          <p className="text-purple-300 text-sm tracking-[0.3em] mb-5 font-semibold">ĐỊA ĐIỂM</p>
          <p className="text-4xl font-semibold text-white">{location}</p>
        </div>

        {/* Story */}
        <div className="bg-slate-800/50 rounded-3xl p-12 mb-20 border border-purple-500/30 shadow-lg backdrop-blur-sm">
          <p className="text-purple-100 text-2xl leading-relaxed font-light italic">{story}</p>
        </div>

        {/* RSVP Button */}
        <button className="bg-gradient-to-r from-purple-600 to-purple-800 hover:from-purple-700 hover:to-purple-900 text-white px-16 py-8 rounded-full font-bold text-3xl shadow-2xl transition-all transform hover:scale-105 border-2 border-purple-400 mb-24">
          Xác Nhận Tham Dự
        </button>

        {/* Gift Section */}
        <div className="mt-28 pt-20 border-t-2 border-purple-500/30">
          <Gift className="w-14 h-14 mx-auto text-purple-300 mb-6" />
          <p className="text-purple-300 text-sm tracking-[0.3em] mb-4 font-semibold">QUÀ CƯỚI</p>
          <p className="text-purple-100 text-2xl font-light">Sự hiện diện của bạn là món quà quý giá nhất</p>
        </div>
      </div>

      {/* Footer */}
      <div className="bg-gradient-to-r from-slate-900 to-purple-900 text-purple-100 py-16 mt-28">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <p className="text-purple-200 text-sm mb-4">Cảm ơn bạn đã chia sẻ niềm vui với chúng tôi</p>
          <p className="text-purple-300 text-xs">Royal Wedding Invitation © 2025</p>
        </div>
      </div>
    </div>
  )
}
