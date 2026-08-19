'use client'
import { Heart, Calendar, MapPin, Gift, HeartHandshake, Sparkles, Feather } from 'lucide-react'

interface BeigeRomanceTemplateProps {
  brideName?: string
  groomName?: string
  weddingDate?: string
  location?: string
  story?: string
}

export default function BeigeRomanceTemplate({
  brideName = 'Nguyễn Thị A',
  groomName = 'Trần Văn B',
  weddingDate = '01/01/2025',
  location = 'Hà Nội, Việt Nam',
  story = 'Chúng tôi trân trọng kính mời bạn tham dự lễ cưới của chúng tôi.'
}: BeigeRomanceTemplateProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-rose-50 to-amber-50 font-serif relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-full h-full" style={{
          backgroundImage: `radial-gradient(circle at 25% 45%, rgba(251, 191, 36, 0.3) 0%, transparent 50%),
                           radial-gradient(circle at 75% 55%, rgba(244, 114, 182, 0.3) 0%, transparent 50%),
                           radial-gradient(circle at 50% 75%, rgba(253, 186, 116, 0.2) 0%, transparent 50%)`
        }} />
      </div>

      {/* Floating Hearts */}
      <div className="absolute top-24 left-16 opacity-20">
        <Heart className="w-8 h-8 text-rose-400 fill-rose-400" />
      </div>
      <div className="absolute top-48 right-24 opacity-15">
        <Heart className="w-6 h-6 text-rose-400 fill-rose-400" />
      </div>
      <div className="absolute bottom-32 left-1/3 opacity-18">
        <Heart className="w-10 h-10 text-rose-400 fill-rose-400" />
      </div>
      <div className="absolute top-64 right-1/3 opacity-12">
        <Heart className="w-7 h-7 text-rose-400 fill-rose-400" />
      </div>

      {/* Feather Accents */}
      <div className="absolute top-32 right-16 opacity-25">
        <Feather className="w-12 h-12 text-amber-400" />
      </div>
      <div className="absolute bottom-48 left-20 opacity-20">
        <Feather className="w-10 h-10 text-amber-400" />
      </div>

      {/* Header with Beige Romance Theme */}
      <div className="relative h-96 bg-gradient-to-br from-amber-100 via-rose-100 to-amber-50 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <HeartHandshake className="w-full h-full text-rose-300" />
        </div>
        
        {/* Decorative Border */}
        <div className="absolute inset-6 border-4 border-rose-300/30 rounded-lg" />
        <div className="absolute inset-12 border-2 border-amber-300/20 rounded-lg" />
        
        {/* Sparkles */}
        <div className="absolute top-8 left-1/2 -translate-x-1/2 flex gap-3">
          <Sparkles className="w-7 h-7 text-amber-400" />
          <Heart className="w-7 h-7 text-rose-400 fill-rose-400" />
          <Sparkles className="w-7 h-7 text-amber-400" />
        </div>

        <div className="text-center text-rose-900 relative z-10 px-6">
          <div className="mb-8 flex justify-center gap-4">
            <Heart className="w-14 h-14 text-rose-500 fill-rose-500" />
            <Feather className="w-14 h-14 text-amber-500" />
            <Heart className="w-14 h-14 text-rose-500 fill-rose-500" />
          </div>
          <p className="text-rose-600 text-sm tracking-[0.4em] mb-6 font-light">BEIGE ROMANCE</p>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-wide bg-gradient-to-r from-rose-600 via-amber-600 to-rose-600 bg-clip-text text-transparent">
            Wedding Invitation
          </h1>
          <p className="text-rose-700 text-xl font-light">Tham dự lễ cưới lãng mạn của chúng tôi</p>
        </div>

        {/* Bottom Wave */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 120L1440 120L1440 0C1440 0 1140 100 720 100C300 100 0 0 0 0L0 120Z" fill="white" fillOpacity="0.9"/>
          </svg>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-6 py-20 text-center relative z-10">
        {/* Couple Names */}
        <div className="mb-16">
          <p className="text-rose-600 text-sm tracking-[0.3em] mb-10 font-semibold">CÔ DÂU & CHÚ RỂ</p>
          <h2 className="text-6xl md:text-8xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-rose-600 via-amber-500 to-rose-600 mb-10">{brideName}</h2>
          <div className="flex items-center justify-center gap-8 my-12">
            <div className="h-px w-32 bg-gradient-to-r from-transparent via-rose-400 to-rose-400" />
            <div className="flex gap-2">
              <Heart className="w-8 h-8 text-rose-500 fill-rose-500" />
              <Feather className="w-8 h-8 text-amber-500" />
              <Heart className="w-8 h-8 text-rose-500 fill-rose-500" />
            </div>
            <div className="h-px w-32 bg-gradient-to-l from-transparent via-rose-400 to-rose-400" />
          </div>
          <h2 className="text-6xl md:text-8xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-rose-600 via-amber-500 to-rose-600">{groomName}</h2>
        </div>

        {/* Wedding Date */}
        <div className="bg-gradient-to-br from-rose-100 to-amber-100 rounded-3xl shadow-2xl p-12 mb-16 border-2 border-rose-200 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-rose-200/30 rounded-full -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-amber-200/30 rounded-full translate-y-1/2 -translate-x-1/2" />
          <div className="relative z-10">
            <Calendar className="w-14 h-14 mx-auto text-rose-600 mb-6" />
            <p className="text-rose-600 text-sm tracking-[0.3em] mb-5 font-semibold">NGÀY CƯỚI</p>
            <p className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-rose-700 to-amber-600">{weddingDate}</p>
          </div>
        </div>

        {/* Location */}
        <div className="bg-gradient-to-br from-amber-100 to-rose-100 rounded-3xl shadow-2xl p-12 mb-16 border-2 border-amber-200 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-32 h-32 bg-amber-200/30 rounded-full -translate-y-1/2 -translate-x-1/2" />
          <div className="absolute bottom-0 right-0 w-24 h-24 bg-rose-200/30 rounded-full translate-y-1/2 translate-x-1/2" />
          <div className="relative z-10">
            <MapPin className="w-14 h-14 mx-auto text-amber-600 mb-6" />
            <p className="text-amber-600 text-sm tracking-[0.3em] mb-5 font-semibold">ĐỊA ĐIỂM</p>
            <p className="text-4xl font-semibold text-transparent bg-clip-text bg-gradient-to-r from-amber-700 to-rose-600">{location}</p>
          </div>
        </div>

        {/* Story */}
        <div className="bg-white/80 rounded-3xl p-12 mb-16 border-2 border-rose-200 shadow-lg backdrop-blur-sm">
          <p className="text-rose-800 text-2xl leading-relaxed font-light italic">{story}</p>
        </div>

        {/* RSVP Button */}
        <button className="bg-gradient-to-r from-rose-500 via-amber-500 to-rose-500 hover:from-rose-600 hover:via-amber-600 hover:to-rose-600 text-white px-16 py-8 rounded-full font-bold text-3xl shadow-2xl transition-all transform hover:scale-105 border-2 border-rose-300 mb-24">
          Xác Nhận Tham Dự
        </button>

        {/* Gift Section */}
        <div className="mt-28 pt-20 border-t-2 border-rose-200">
          <Gift className="w-14 h-14 mx-auto text-rose-600 mb-6" />
          <p className="text-rose-600 text-sm tracking-[0.3em] mb-4 font-semibold">QUÀ CƯỚI</p>
          <p className="text-rose-800 text-2xl font-light">Sự hiện diện của bạn là món quà quý giá nhất</p>
        </div>
      </div>

      {/* Footer */}
      <div className="bg-gradient-to-r from-rose-100 via-amber-100 to-rose-100 text-rose-900 py-16 mt-28">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="flex justify-center gap-3 mb-6">
            <Heart className="w-6 h-6 text-rose-500 fill-rose-500" />
            <Feather className="w-6 h-6 text-amber-500" />
            <Heart className="w-6 h-6 text-rose-500 fill-rose-500" />
          </div>
          <p className="text-rose-700 text-sm mb-4">Cảm ơn bạn đã chia sẻ niềm vui với chúng tôi</p>
          <p className="text-rose-600 text-xs">Beige Romance Wedding © 2025</p>
        </div>
      </div>
    </div>
  )
}
