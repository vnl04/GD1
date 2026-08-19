'use client'
import { Heart, Calendar, MapPin, Gift, Plane, Ticket, Clock, Globe } from 'lucide-react'

interface AirlineTicketTemplateProps {
  brideName?: string
  groomName?: string
  weddingDate?: string
  location?: string
  story?: string
}

export default function AirlineTicketTemplate({
  brideName = 'Nguyễn Thị A',
  groomName = 'Trần Văn B',
  weddingDate = '01/01/2025',
  location = 'Hà Nội, Việt Nam',
  story = 'Chúng tôi trân trọng kính mời bạn tham dự lễ cưới của chúng tôi.'
}: AirlineTicketTemplateProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-blue-50 to-slate-100 font-sans relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-full h-full" style={{
          backgroundImage: `radial-gradient(circle at 20% 50%, rgba(59, 130, 246, 0.3) 0%, transparent 50%),
                           radial-gradient(circle at 80% 50%, rgba(147, 51, 234, 0.2) 0%, transparent 50%),
                           radial-gradient(circle at 50% 80%, rgba(99, 102, 241, 0.3) 0%, transparent 50%)`
        }} />
      </div>

      {/* Airplane Icons */}
      <div className="absolute top-32 left-20 opacity-10">
        <Plane className="w-16 h-16 text-blue-600" />
      </div>
      <div className="absolute top-64 right-32 opacity-8">
        <Plane className="w-12 h-12 text-indigo-600" />
      </div>
      <div className="absolute bottom-48 left-1/3 opacity-12">
        <Plane className="w-14 h-14 text-blue-600" />
      </div>

      {/* Header with Airline Ticket Theme */}
      <div className="relative h-96 bg-gradient-to-br from-blue-600 via-indigo-600 to-blue-700 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <Globe className="w-full h-full text-blue-200" />
        </div>
        
        {/* Ticket Shape */}
        <div className="absolute inset-8 bg-white/10 backdrop-blur-sm rounded-lg border-2 border-white/20" />
        
        {/* Perforation Lines */}
        <div className="absolute left-8 top-0 bottom-0 w-1 bg-white/30" />
        <div className="absolute right-8 top-0 bottom-0 w-1 bg-white/30" />
        
        {/* Circle Cutouts */}
        <div className="absolute left-6 top-1/2 -translate-y-1/2 w-8 h-8 bg-slate-100 rounded-full" />
        <div className="absolute right-6 top-1/2 -translate-y-1/2 w-8 h-8 bg-slate-100 rounded-full" />

        {/* Plane Icon */}
        <div className="absolute top-8 left-1/2 -translate-x-1/2">
          <Plane className="w-20 h-20 text-white" />
        </div>

        <div className="text-center text-white relative z-10 px-6">
          <div className="mb-8 flex justify-center gap-4">
            <Ticket className="w-14 h-14 text-blue-200" />
            <Heart className="w-14 h-14 text-pink-200 fill-pink-200" />
            <Ticket className="w-14 h-14 text-blue-200" />
          </div>
          <p className="text-blue-200 text-sm tracking-[0.4em] mb-6 font-light">AIRLINE TICKET</p>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-wide">
            Wedding Invitation
          </h1>
          <p className="text-blue-200 text-xl font-light">Vé mời tham dự lễ cưới của chúng tôi</p>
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
          <p className="text-blue-600 text-sm tracking-[0.3em] mb-10 font-semibold">CÔ DÂU & CHÚ RỂ</p>
          <h2 className="text-6xl md:text-8xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-600 mb-10">{brideName}</h2>
          <div className="flex items-center justify-center gap-8 my-12">
            <div className="h-px w-32 bg-gradient-to-r from-transparent via-blue-400 to-blue-400" />
            <div className="flex gap-2">
              <Plane className="w-8 h-8 text-blue-500" />
              <Heart className="w-8 h-8 text-pink-500 fill-pink-500" />
              <Plane className="w-8 h-8 text-blue-500" />
            </div>
            <div className="h-px w-32 bg-gradient-to-l from-transparent via-blue-400 to-blue-400" />
          </div>
          <h2 className="text-6xl md:text-8xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-600">{groomName}</h2>
        </div>

        {/* Wedding Date */}
        <div className="bg-gradient-to-br from-blue-100 to-indigo-100 rounded-3xl shadow-2xl p-12 mb-16 border-2 border-blue-200 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-blue-200/30 rounded-full -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-indigo-200/30 rounded-full translate-y-1/2 -translate-x-1/2" />
          <div className="relative z-10">
            <div className="flex items-center justify-center gap-4 mb-6">
              <Calendar className="w-14 h-14 text-blue-600" />
              <Clock className="w-10 h-10 text-indigo-600" />
            </div>
            <p className="text-blue-600 text-sm tracking-[0.3em] mb-5 font-semibold">DEPARTURE DATE</p>
            <p className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-700 to-indigo-600">{weddingDate}</p>
          </div>
        </div>

        {/* Location */}
        <div className="bg-gradient-to-br from-indigo-100 to-blue-100 rounded-3xl shadow-2xl p-12 mb-16 border-2 border-indigo-200 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-32 h-32 bg-indigo-200/30 rounded-full -translate-y-1/2 -translate-x-1/2" />
          <div className="absolute bottom-0 right-0 w-24 h-24 bg-blue-200/30 rounded-full translate-y-1/2 translate-x-1/2" />
          <div className="relative z-10">
            <div className="flex items-center justify-center gap-4 mb-6">
              <MapPin className="w-14 h-14 text-indigo-600" />
              <Globe className="w-10 h-10 text-blue-600" />
            </div>
            <p className="text-indigo-600 text-sm tracking-[0.3em] mb-5 font-semibold">DESTINATION</p>
            <p className="text-4xl font-semibold text-transparent bg-clip-text bg-gradient-to-r from-indigo-700 to-blue-600">{location}</p>
          </div>
        </div>

        {/* Story */}
        <div className="bg-white/80 rounded-3xl p-12 mb-16 border-2 border-blue-200 shadow-lg backdrop-blur-sm">
          <p className="text-blue-800 text-2xl leading-relaxed font-light italic">{story}</p>
        </div>

        {/* RSVP Button */}
        <button className="bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-600 hover:from-blue-700 hover:via-indigo-700 hover:to-blue-700 text-white px-16 py-8 rounded-full font-bold text-3xl shadow-2xl transition-all transform hover:scale-105 border-2 border-blue-300 mb-24">
          Board Now - Xác Nhận Tham Dự
        </button>

        {/* Gift Section */}
        <div className="mt-28 pt-20 border-t-2 border-blue-200">
          <Gift className="w-14 h-14 mx-auto text-blue-600 mb-6" />
          <p className="text-blue-600 text-sm tracking-[0.3em] mb-4 font-semibold">BAGGAGE ALLOWANCE</p>
          <p className="text-blue-800 text-2xl font-light">Sự hiện diện của bạn là món quà quý giá nhất</p>
        </div>
      </div>

      {/* Footer */}
      <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-600 text-white py-16 mt-28">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="flex justify-center gap-3 mb-6">
            <Plane className="w-6 h-6 text-blue-200" />
            <Ticket className="w-6 h-6 text-white" />
            <Plane className="w-6 h-6 text-blue-200" />
          </div>
          <p className="text-blue-200 text-sm mb-4">Cảm ơn bạn đã chia sẻ niềm vui với chúng tôi</p>
          <p className="text-blue-300 text-xs">Airline Ticket Wedding © 2025</p>
        </div>
      </div>
    </div>
  )
}
