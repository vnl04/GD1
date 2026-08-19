import Link from 'next/link'
import { Heart } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-foreground text-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
                <Heart className="w-4 h-4 text-primary-foreground fill-primary-foreground" />
              </div>
              <span className="font-serif text-xl font-semibold">Thiệp Cưới</span>
            </div>
            <p className="text-sm text-background/60 leading-relaxed">
              Nền tảng thiệp cưới kỹ thuật số hàng đầu Việt Nam.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-semibold text-sm mb-3">Sản phẩm</h4>
            <ul className="space-y-2 text-sm text-background/60">
              <li><Link href="/templates" className="hover:text-background transition-colors">Mẫu thiệp</Link></li>
              <li><Link href="/pricing" className="hover:text-background transition-colors">Bảng giá</Link></li>
              <li><Link href="/dashboard" className="hover:text-background transition-colors">Dashboard</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-sm mb-3">Hỗ trợ</h4>
            <ul className="space-y-2 text-sm text-background/60">
              <li><a href="#" className="hover:text-background transition-colors">Hướng dẫn sử dụng</a></li>
              <li><a href="#" className="hover:text-background transition-colors">FAQ</a></li>
              <li><a href="#" className="hover:text-background transition-colors">Liên hệ</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-sm mb-3">Pháp lý</h4>
            <ul className="space-y-2 text-sm text-background/60">
              <li><a href="#" className="hover:text-background transition-colors">Điều khoản dịch vụ</a></li>
              <li><a href="#" className="hover:text-background transition-colors">Chính sách bảo mật</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-background/10 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-sm text-background/50">
            &copy; {new Date().getFullYear()} Thiệp Cưới. Mọi quyền được bảo lưu.
          </p>
          <p className="text-sm text-background/50 flex items-center gap-1">
            Được tạo với <Heart className="w-3 h-3 text-primary fill-primary" /> tại Việt Nam
          </p>
        </div>
      </div>
    </footer>
  )
}
