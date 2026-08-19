'use client'
import { Heart, Calendar, MapPin, Gift, Palette, Sparkles, Zap } from 'lucide-react'

interface MixColorTemplateProps {
  brideName?: string
  groomName?: string
  weddingDate?: string
  location?: string
  story?: string
}

export default function MixColorTemplate({
  brideName = 'Nguyễn Thị A',
  groomName = 'Trần Văn B',
  weddingDate = '01/01/2025',
  location = 'Hà Nội, Việt Nam',
  story = 'Chúng tôi trân trọng kính mời bạn tham dự lễ cưới của chúng tôi.'
}: MixColorTemplateProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 via-orange-50 via-blue-50 to-purple-50 font-serif relative overflow-hidden">
      {/* Dynamic Background Pattern */}
      <div className="absolute inset-0 opacity-8">
        <div className="absolute top-0 left-0 w-full h-full" style={{
          backgroundImage: `radial-gradient(circle at 15% 35%, rgba(236, 72, 153, 0.4) 0%, transparent 40%),
                           radial-gradient(circle at 85% 25%, rgba(59, 130, 246, 0.4) 0%, transparent 40%),
                           radial-gradient(circle at 50% 65%, rgba(249, 115, 22, 0.3) 0%, transparent 40%),
                           radial-gradient(circle at 25% 75%, rgba(168, 85, 247, 0.35) 0%, transparent 40%),
                           radial-gradient(circle at 75% 75%, rgba(34, 197, 94, 0.3) 0%, transparent 40%)`
        }} />
      </div>

      {/* Floating Colorful Elements */}
      <div className="absolute top-28 left-16 w-6 h-6 bg-gradient-to-br from-pink-400 to-rose-500 rounded-full opacity-40 blur-sm" />
      <div className="absolute top-52 right-24 w-8 h-8 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-full opacity-35 blur-sm" />
      <div className="absolute top-72 left-1/3 w-5 h-5 bg-gradient-to-br from-orange-400 to-amber-500 rounded-full opacity-38 blur-sm" />
      <div className="absolute bottom-52 right-1/4 w-7 h-7 bg-gradient-to-br from-purple-400 to-violet-500 rounded-full opacity-42 blur-sm" />
      <div className="absolute top-96 right-1/3 w-6 h-6 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full opacity-36 blur-sm" />
      <div className="absolute bottom-64 left-20 w-5 h-5 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-full opacity-40 blur-sm" />

      {/* Header with Mix Color Theme */}
      <div className="relative h-96 bg-gradient-to-br from-pink-500 via-purple-500 via-orange-400 via-blue-500 to-pink-500 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 opacity-15">
          <Palette className="w-full h-full text-white" />
        </div>
        
        {/* Colorful Border */}
        <div className="absolute inset-6 border-4 border-white/30 rounded-lg" style={{
          background: 'linear-gradient(45deg, rgba(236, 72, 153, 0.3), rgba(59, 130, 246, 0.3), rgba(249, 115, 22, 0.3), rgba(168, 85, 247, 0.3))'
        }} />
        <div className="absolute inset-12 border-2 border-white/20 rounded-lg" />
        
        {/* Colorful Icons */}
        <div className="absolute top-8 left-1/2 -translate-x-1/2 flex gap-3">
          <Sparkles className="w-8 h-8 text-yellow-300" />
          <Zap className="w-8 h-8 text-cyan-300" />
          <Sparkles className="w-8 h-8 text-pink-300" />
        </div>

        <div className="text-center text-white relative z-10 px-6">
          <div className="mb-8 flex justify-center gap-4">
            <div className="w-14 h-14 rounded-full bg-gradient-to-br from-pink-400 to-rose-500 flex items-center justify-center">
              <Heart className="w-8 h-8 text-white fill-white" />
            </div>
            <div className="w-14 h-14 rounded-full bg-gradient-to-br from-blue-400 to-indigo-500 flex items-center justify-center">
              <Palette className="w-8 h-8 text-white" />
            </div>
            <div className="w-14 h-14 rounded-full bg-gradient-to-br from-orange-400 to-amber-500 flex items-center justify-center">
              <Heart className="w-8 h-8 text-white fill-white" />
            </div>
          </div>
          <p className="text-white/90 text-sm tracking-[0.4em] mb-6 font-light">MIX COLOR</p>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-wide bg-gradient-to-r from-pink-200 via-white to-blue-200 bg-clip-text text-transparent">
            Wedding Invitation
          </h1>
          <p className="text-white/90 text-xl font-light">Tham dự lễ cưới đầy màu sắc của chúng tôi</p>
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
          <h2 className="text-6xl md:text-8xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-600 via-purple-500 via-orange-500 to-blue-600 mb-10">{brideName}</h2>
          <div className="flex items-center justify-center gap-8 my-12">
            <div className="h-px w-32 bg-gradient-to-r from-transparent via-pink-400 to-purple-400" />
            <div className="flex gap-2">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-pink-400 to-rose-500 flex items-center justify-center">
                <Heart className="w-5 h-5 text-white fill-white" />
              </div>
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-400 to-indigo-500 flex items-center justify-center">
                <Palette className="w-5 h-5 text-white" />
              </div>
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-orange-400 to-amber-500 flex items-center justify-center">
                <Heart className="w-5 h-5 text-white fill-white" />
              </div>
            </div>
            <div className="h-px w-32 bg-gradient-to-l from-transparent via-purple-400 to-blue-400" />
          </div>
          <h2 className="text-6xl md:text-8xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-purple-500 via-orange-500 to-pink-600">{groomName}</h2>
        </div>

        {/* Wedding Date */}
        <div className="bg-gradient-to-br from-pink-100 via-purple-100 to-blue-100 rounded-3xl shadow-2xl p-12 mb-16 border-2 border-pink-200 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-pink-300 to-rose-400 rounded-full -translate-y-1/2 translate-x-1/2 opacity-40" />
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-br from-blue-300 to-indigo-400 rounded-full translate-y-1/2 -translate-x-1/2 opacity-40" />
          <div className="relative z-10">
            <Calendar className="w-14 h-14 mx-auto text-pink-600 mb-6" />
            <p className="text-pink-600 text-sm tracking-[0.3em] mb-5 font-semibold">NGÀY CƯỚI</p>
            <p className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-700 via-purple-600 to-blue-700">{weddingDate}</p>
          </div>
        </div>

        {/* Location */}
        <div className="bg-gradient-to-br from-orange-100 via-amber-100 to-pink-100 rounded-3xl shadow-2xl p-12 mb-16 border-2 border-orange-200 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-32 h-32 bg-gradient-to-br from-orange-300 to-amber-400 rounded-full -translate-y-1/2 -translate-x-1/2 opacity-40" />
          <div className="absolute bottom-0 right-0 w-24 h-24 bg-gradient-to-br from-pink-300 to-rose-400 rounded-full translate-y-1/2 translate-x-1/2 opacity-40" />
          <div className="relative z-10">
            <MapPin className="w-14 h-14 mx-auto text-orange-600 mb-6" />
            <p className="text-orange-600 text-sm tracking-[0.3em] mb-5 font-semibold">ĐỊA ĐIỂM</p>
            <p className="text-4xl font-semibold text-transparent bg-clip-text bg-gradient-to-r from-orange-700 via-pink-600 to-purple-600">{location}</p>
          </div>
        </div>

        {/* Story */}
        <div className="bg-white/80 rounded-3xl p-12 mb-16 border-2 border-purple-200 shadow-lg backdrop-blur-sm">
          <p className="text-purple-800 text-2xl leading-relaxed font-light italic">{story}</p>
        </div>

        {/* RSVP Button */}
        <button className="bg-gradient-to-r from-pink-500 via-purple-500 via-orange-500 to-blue-500 hover:from-pink-600 hover:via-purple-600 hover:via-orange-600 hover:to-blue-600 text-white px-16 py-8 rounded-full font-bold text-3xl shadow-2xl transition-all transform hover:scale-105 border-2 border-pink-300 mb-24">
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
      <div className="bg-gradient-to-r from-pink-500 via-purple-500 via-orange-500 via-blue-500 to-pink-500 text-white py-16 mt-28">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="flex justify-center gap-3 mb-6">
            <div className="w-6 h-6 rounded-full bg-gradient-to-br from-pink-400 to-rose-500" />
            <div className="w-6 h-6 rounded-full bg-gradient-to-br from-blue-400 to-indigo-500" />
            <div className="w-6 h-6 rounded-full bg-gradient-to-br from-orange-400 to-amber-500" />
            <div className="w-6 h-6 rounded-full bg-gradient-to-br from-purple-400 to-violet-500" />
          </div>
          <p className="text-white/90 text-sm mb-4">Cảm ơn bạn đã chia sẻ niềm vui với chúng tôi</p>
          <p className="text-white/80 text-xs">Mix Color Wedding © 2025</p>
        </div>
      </div>
    </div>
  )
}
