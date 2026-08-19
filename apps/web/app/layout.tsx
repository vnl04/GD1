import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import { Toaster } from '@/components/ui/sonner'
import './globals.css'

const inter = Inter({
  subsets: ['latin', 'vietnamese'],
  variable: '--font-inter',
})

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
})

export const metadata: Metadata = {
  title: 'Thiệp Cưới - Nền Tảng Thiệp Cưới Kỹ Thuật Số',
  description: 'Tạo thiệp cưới kỹ thuật số đẹp và chuyên nghiệp. Quản lý khách mời, nhận RSVP và theo dõi quà tặng.',
  keywords: 'thiệp cưới, wedding card, thiệp mời cưới, digital wedding invitation',
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#be4b6e',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="vi" className="bg-background" suppressHydrationWarning>
      <body className="antialiased font-sans" suppressHydrationWarning>
        {children}
        <Toaster richColors position="top-right" />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
