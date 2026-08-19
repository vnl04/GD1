'use client'
import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { authApi, cardsApi, guestsApi } from './api'

// ── Types ────────────────────────────────────────────────────────────────────
export interface User {
  id: string
  email: string
  name: string
  role: 'USER' | 'ADMIN' | 'MODERATOR'
  avatar?: string
  createdAt: string
}

export interface Card {
  id: string
  name: string
  title?: string
  slug: string
  brideName?: string
  groomName?: string
  weddingDate?: string
  location?: string
  story?: string
  content?: Record<string, unknown>
  theme?: Record<string, unknown>
  templateId?: string
  published: boolean
  views?: number
  canvasLayout?: unknown[]
  createdAt: string
  updatedAt: string
}

export interface Guest {
  id: string
  cardId: string
  name: string
  email?: string
  phone?: string
  rsvpStatus: 'pending' | 'attending' | 'not_attending'
  rsvpCount?: number
  viewedAt?: string
  createdAt: string
}

export interface Template {
  id: string
  name: string
  thumbnail?: string
  templateUrl?: string
  component?: string
  htmlFile?: string
  description?: string
  category?: string
  isPremium: boolean
  status: 'pending' | 'approved' | 'rejected'
}

// ── Auth Store ───────────────────────────────────────────────────────────────
interface AuthState {
  user: User | null
  token: string | null
  isAuthenticated: boolean
  isLoading: boolean
  login: (email: string, password: string) => Promise<void>
  register: (data: { email: string; password: string; name: string }) => Promise<void>
  logout: () => void
  setUser: (user: User) => void
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      isAuthenticated: false,
      isLoading: false,
      login: async (email, password) => {
        set({ isLoading: true })
        try {
          const res = await authApi.login({ email, password })
          
          // Handle different response formats
          const responseData = res.data
          const user = responseData.user || responseData.data?.user || responseData
          const token = responseData.token || responseData.data?.token || responseData.access_token
          
          if (!user || !token) {
            throw new Error('Invalid response from server')
          }
          
          localStorage.setItem('wedding_token', token)
          localStorage.setItem('wedding_user', JSON.stringify(user))
          set({ user, token, isAuthenticated: true, isLoading: false })
        } catch (error) {
          console.error('Login error:', error)
          set({ isLoading: false })
          throw error
        }
      },
      register: async (data) => {
        set({ isLoading: true })
        try {
          const res = await authApi.register(data)
          
          // Handle different response formats
          const responseData = res.data
          const user = responseData.user || responseData.data?.user || responseData
          const token = responseData.token || responseData.data?.token || responseData.access_token
          
          if (!user || !token) {
            throw new Error('Invalid response from server')
          }
          
          localStorage.setItem('wedding_token', token)
          localStorage.setItem('wedding_user', JSON.stringify(user))
          set({ user, token, isAuthenticated: true, isLoading: false })
        } catch (error) {
          console.error('Register error:', error)
          set({ isLoading: false })
          throw error
        }
      },
      logout: () => {
        localStorage.removeItem('wedding_token')
        localStorage.removeItem('wedding_user')
        set({ user: null, token: null, isAuthenticated: false })
      },
      setUser: (user) => set({ user }),
    }),
    {
      name: 'wedding-auth',
      partialize: (state) => ({ user: state.user, token: state.token, isAuthenticated: state.isAuthenticated }),
    }
  )
)

// ── Cards Store ──────────────────────────────────────────────────────────────
interface CardsState {
  cards: Card[]
  currentCard: Card | null
  loading: boolean
  fetchCards: () => Promise<void>
  createCard: (data: Partial<Card>) => Promise<Card>
  updateCard: (id: string, data: Partial<Card>) => Promise<void>
  deleteCard: (id: string) => Promise<void>
  setCurrentCard: (card: Card | null) => void
}

export const useCardsStore = create<CardsState>((set, get) => ({
  cards: [],
  currentCard: null,
  loading: false,
  fetchCards: async () => {
    set({ loading: true })
    try {
      const res = await cardsApi.getAll()
      set({ cards: res.data?.data || res.data || [], loading: false })
    } catch {
      set({ loading: false })
    }
  },
  createCard: async (data) => {
    const res = await cardsApi.create(data as Record<string, unknown>)
    const newCard = res.data?.data || res.data
    set((s) => ({ cards: [newCard, ...s.cards] }))
    return newCard
  },
  updateCard: async (id, data) => {
    await cardsApi.update(id, data as Record<string, unknown>)
    set((s) => ({
      cards: s.cards.map((c) => (c.id === id ? { ...c, ...data } : c)),
      currentCard: s.currentCard?.id === id ? { ...s.currentCard, ...data } : s.currentCard,
    }))
  },
  deleteCard: async (id) => {
    await cardsApi.delete(id)
    set((s) => ({ cards: s.cards.filter((c) => c.id !== id) }))
  },
  setCurrentCard: (card) => set({ currentCard: card }),
}))

// ── Guests Store ─────────────────────────────────────────────────────────────
interface GuestsState {
  guests: Guest[]
  loading: boolean
  fetchGuests: (cardId: string) => Promise<void>
  addGuest: (cardId: string, data: Partial<Guest>) => Promise<void>
  importGuests: (cardId: string, file: File) => Promise<void>
}

export const useGuestsStore = create<GuestsState>((set) => ({
  guests: [],
  loading: false,
  fetchGuests: async (cardId) => {
    set({ loading: true })
    try {
      const res = await guestsApi.getAll(cardId)
      set({ guests: res.data?.data || res.data || [], loading: false })
    } catch {
      set({ loading: false })
    }
  },
  addGuest: async (cardId, data) => {
    const res = await guestsApi.add(cardId, data as Record<string, unknown>)
    const newGuest = res.data?.data || res.data
    set((s) => ({ guests: [...s.guests, newGuest] }))
  },
  importGuests: async (cardId, file) => {
    // Parse CSV client-side then send JSON to match backend expectation
    const text = await file.text()
    const lines = text.split('\n').filter(l => l.trim())
    if (lines.length < 2) throw new Error('File CSV rỗng hoặc không hợp lệ')
    
    // First line is header: name,email,phone
    const headers = lines[0].split(',').map(h => h.trim().toLowerCase())
    const nameIdx = headers.findIndex(h => h === 'name' || h === 'tên' || h === 'ten')
    const emailIdx = headers.findIndex(h => h === 'email')
    const phoneIdx = headers.findIndex(h => h === 'phone' || h === 'điện thoại' || h === 'sdt')
    
    const guests = lines.slice(1).map(line => {
      const cols = line.split(',').map(c => c.trim().replace(/^"|"$/g, ''))
      return {
        name: nameIdx >= 0 ? cols[nameIdx] : cols[0] || '',
        email: emailIdx >= 0 ? cols[emailIdx] : undefined,
        phone: phoneIdx >= 0 ? cols[phoneIdx] : undefined,
      }
    }).filter(g => g.name)
    
    await guestsApi.importJson(cardId, guests)
  },
}))
