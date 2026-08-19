'use client'
import { useEffect, useState } from 'react'
import { Search, Shield, ShieldOff, Loader2, User } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Skeleton } from '@/components/ui/skeleton'
import { toast } from 'sonner'
import { adminApi } from '@/lib/api'
import { format } from 'date-fns'
import { vi } from 'date-fns/locale'

interface AdminUser {
  id: string
  name: string
  email: string
  role: string
  isBanned?: boolean
  createdAt: string
  cardCount?: number
}

export default function AdminUsersPage() {
  const [users, setUsers] = useState<AdminUser[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [actionLoading, setActionLoading] = useState<string | null>(null)

  useEffect(() => {
    const load = async () => {
      try {
        const res = await adminApi.getUsers()
        setUsers(res.data?.data || res.data || [])
      } catch {
        toast.error('Không thể tải danh sách người dùng')
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  const handleBan = async (user: AdminUser) => {
    const action = user.isBanned ? 'unban' : 'ban'
    const msg = user.isBanned ? 'Mở khóa' : 'Khóa'
    if (!confirm(`${msg} tài khoản "${user.name}"?`)) return
    setActionLoading(user.id)
    try {
      if (user.isBanned) {
        await adminApi.unbanUser(user.id)
        toast.success(`Đã mở khóa tài khoản ${user.name}`)
      } else {
        await adminApi.banUser(user.id)
        toast.success(`Đã khóa tài khoản ${user.name}`)
      }
      setUsers((prev) =>
        prev.map((u) => u.id === user.id ? { ...u, isBanned: !u.isBanned } : u)
      )
    } catch {
      toast.error(`Không thể ${msg.toLowerCase()} tài khoản`)
    } finally {
      setActionLoading(null)
    }
  }

  const filtered = users.filter(
    (u) =>
      u.name?.toLowerCase().includes(search.toLowerCase()) ||
      u.email?.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-serif font-bold">Quản lý người dùng</h1>
          <p className="text-muted-foreground mt-1">{users.length} người dùng</p>
        </div>
      </div>

      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          className="pl-9"
          placeholder="Tìm theo tên hoặc email..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="bg-card rounded-xl border border-border overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border bg-muted/40">
              <th className="text-left px-4 py-3 font-medium text-muted-foreground">Người dùng</th>
              <th className="text-left px-4 py-3 font-medium text-muted-foreground hidden md:table-cell">Vai trò</th>
              <th className="text-left px-4 py-3 font-medium text-muted-foreground hidden lg:table-cell">Ngày tạo</th>
              <th className="text-left px-4 py-3 font-medium text-muted-foreground">Trạng thái</th>
              <th className="text-right px-4 py-3 font-medium text-muted-foreground">Hành động</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              [...Array(5)].map((_, i) => (
                <tr key={i} className="border-b border-border last:border-0">
                  <td className="px-4 py-3"><Skeleton className="h-4 w-40" /></td>
                  <td className="px-4 py-3 hidden md:table-cell"><Skeleton className="h-4 w-16" /></td>
                  <td className="px-4 py-3 hidden lg:table-cell"><Skeleton className="h-4 w-24" /></td>
                  <td className="px-4 py-3"><Skeleton className="h-5 w-16" /></td>
                  <td className="px-4 py-3 text-right"><Skeleton className="h-8 w-20 ml-auto" /></td>
                </tr>
              ))
            ) : filtered.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-4 py-12 text-center text-muted-foreground">
                  <User className="w-8 h-8 mx-auto mb-2 opacity-20" />
                  Không tìm thấy người dùng
                </td>
              </tr>
            ) : (
              filtered.map((user) => (
                <tr key={user.id} className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                        <span className="text-primary text-xs font-semibold">
                          {user.name?.charAt(0)?.toUpperCase()}
                        </span>
                      </div>
                      <div>
                        <p className="font-medium text-foreground">{user.name}</p>
                        <p className="text-xs text-muted-foreground">{user.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 hidden md:table-cell">
                    <Badge variant={user.role === 'admin' ? 'default' : 'secondary'} className="text-xs">
                      {user.role === 'admin' ? 'Admin' : 'Người dùng'}
                    </Badge>
                  </td>
                  <td className="px-4 py-3 hidden lg:table-cell text-muted-foreground text-xs">
                    {format(new Date(user.createdAt), 'dd/MM/yyyy', { locale: vi })}
                  </td>
                  <td className="px-4 py-3">
                    <Badge
                      variant={user.isBanned ? 'destructive' : 'outline'}
                      className="text-xs"
                    >
                      {user.isBanned ? 'Bị khóa' : 'Hoạt động'}
                    </Badge>
                  </td>
                  <td className="px-4 py-3 text-right">
                    {user.role !== 'admin' && (
                      <Button
                        size="sm"
                        variant={user.isBanned ? 'outline' : 'ghost'}
                        className={user.isBanned ? '' : 'text-destructive hover:text-destructive hover:bg-destructive/10'}
                        onClick={() => handleBan(user)}
                        disabled={actionLoading === user.id}
                      >
                        {actionLoading === user.id ? (
                          <Loader2 className="w-3 h-3 animate-spin" />
                        ) : user.isBanned ? (
                          <><ShieldOff className="w-3 h-3 mr-1" />Mở khóa</>
                        ) : (
                          <><Shield className="w-3 h-3 mr-1" />Khóa</>
                        )}
                      </Button>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
