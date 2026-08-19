'use client'
import { useState } from 'react'
import { Plus, BanknoteIcon, Loader2, ArrowDownCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter,
} from '@/components/ui/dialog'
import { toast } from 'sonner'
import { withdrawalsApi } from '@/lib/api'

interface BankAccount {
  id: string
  bankName: string
  accountNumber: string
  accountHolder: string
}

const MOCK_ACCOUNTS: BankAccount[] = [
  { id: '1', bankName: 'Vietcombank', accountNumber: '1234567890', accountHolder: 'NGUYEN VAN A' },
]

export default function BankAccountPage() {
  const [accounts, setAccounts] = useState<BankAccount[]>(MOCK_ACCOUNTS)
  const [showAdd, setShowAdd] = useState(false)
  const [showWithdraw, setShowWithdraw] = useState(false)
  const [adding, setAdding] = useState(false)
  const [withdrawing, setWithdrawing] = useState(false)
  const [form, setForm] = useState({ bankName: '', accountNumber: '', accountHolder: '' })
  const [withdrawAmount, setWithdrawAmount] = useState('')
  const [selectedAccountId, setSelectedAccountId] = useState('')

  const handleAddAccount = async () => {
    if (!form.bankName || !form.accountNumber || !form.accountHolder) {
      toast.error('Vui lòng điền đầy đủ thông tin')
      return
    }
    setAdding(true)
    try {
      // In real implementation, call API to add bank account
      const newAcc: BankAccount = { id: Date.now().toString(), ...form }
      setAccounts((prev) => [...prev, newAcc])
      toast.success('Đã thêm tài khoản ngân hàng')
      setShowAdd(false)
      setForm({ bankName: '', accountNumber: '', accountHolder: '' })
    } finally {
      setAdding(false)
    }
  }

  const handleWithdraw = async () => {
    const amount = Number(withdrawAmount)
    if (!amount || amount <= 0) { toast.error('Vui lòng nhập số tiền hợp lệ'); return }
    if (!selectedAccountId) { toast.error('Vui lòng chọn tài khoản'); return }
    setWithdrawing(true)
    try {
      await withdrawalsApi.create({ amount, bankAccountId: selectedAccountId })
      toast.success('Yêu cầu rút tiền đã được gửi!')
      setShowWithdraw(false)
      setWithdrawAmount('')
    } catch {
      toast.error('Không thể gửi yêu cầu rút tiền')
    } finally {
      setWithdrawing(false)
    }
  }

  return (
    <div className="space-y-6 max-w-2xl">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-serif font-bold">Tài khoản ngân hàng</h1>
          <p className="text-muted-foreground text-sm mt-1">Quản lý tài khoản và rút tiền</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => setShowWithdraw(true)}>
            <ArrowDownCircle className="w-4 h-4 mr-2" />
            Rút tiền
          </Button>
          <Button onClick={() => setShowAdd(true)}>
            <Plus className="w-4 h-4 mr-2" />
            Thêm tài khoản
          </Button>
        </div>
      </div>

      {accounts.length === 0 ? (
        <div className="text-center py-16 bg-card rounded-xl border border-dashed border-border">
          <BanknoteIcon className="w-12 h-12 text-muted-foreground/20 mx-auto mb-4" />
          <p className="text-muted-foreground mb-4">Chưa có tài khoản ngân hàng nào.</p>
          <Button onClick={() => setShowAdd(true)}>
            <Plus className="w-4 h-4 mr-2" />
            Thêm tài khoản
          </Button>
        </div>
      ) : (
        <div className="space-y-3">
          {accounts.map((acc) => (
            <div key={acc.id} className="bg-card rounded-xl border border-border p-5 flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                <BanknoteIcon className="w-6 h-6 text-primary" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold">{acc.bankName}</p>
                <p className="text-sm text-muted-foreground">{acc.accountNumber}</p>
                <p className="text-sm text-muted-foreground">{acc.accountHolder}</p>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => { setSelectedAccountId(acc.id); setShowWithdraw(true) }}
              >
                <ArrowDownCircle className="w-3 h-3 mr-1" />
                Rút tiền
              </Button>
            </div>
          ))}
        </div>
      )}

      {/* Add Account Dialog */}
      <Dialog open={showAdd} onOpenChange={setShowAdd}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="font-serif">Thêm tài khoản ngân hàng</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <div className="space-y-2">
              <Label>Tên ngân hàng *</Label>
              <Input
                placeholder="Vietcombank, Techcombank..."
                value={form.bankName}
                onChange={(e) => setForm({ ...form, bankName: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label>Số tài khoản *</Label>
              <Input
                placeholder="1234567890"
                value={form.accountNumber}
                onChange={(e) => setForm({ ...form, accountNumber: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label>Chủ tài khoản *</Label>
              <Input
                placeholder="NGUYEN VAN A"
                value={form.accountHolder}
                onChange={(e) => setForm({ ...form, accountHolder: e.target.value })}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowAdd(false)}>Hủy</Button>
            <Button onClick={handleAddAccount} disabled={adding}>
              {adding ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : null}
              Lưu tài khoản
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Withdraw Dialog */}
      <Dialog open={showWithdraw} onOpenChange={setShowWithdraw}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="font-serif">Yêu cầu rút tiền</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <div className="space-y-2">
              <Label>Số tiền (VNĐ) *</Label>
              <Input
                type="number"
                placeholder="100000"
                value={withdrawAmount}
                onChange={(e) => setWithdrawAmount(e.target.value)}
              />
            </div>
            {!selectedAccountId && accounts.length > 0 && (
              <div className="space-y-2">
                <Label>Tài khoản nhận</Label>
                <div className="space-y-2">
                  {accounts.map((acc) => (
                    <button
                      key={acc.id}
                      onClick={() => setSelectedAccountId(acc.id)}
                      className={`w-full text-left p-3 rounded-lg border transition-colors ${
                        selectedAccountId === acc.id ? 'border-primary bg-primary/5' : 'border-border hover:bg-muted'
                      }`}
                    >
                      <p className="text-sm font-medium">{acc.bankName} - {acc.accountNumber}</p>
                      <p className="text-xs text-muted-foreground">{acc.accountHolder}</p>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowWithdraw(false)}>Hủy</Button>
            <Button onClick={handleWithdraw} disabled={withdrawing}>
              {withdrawing ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : null}
              Gửi yêu cầu
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
