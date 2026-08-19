import axios, { AxiosError, type AxiosInstance } from 'axios'

const BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/v1'

const api: AxiosInstance = axios.create({
  baseURL: BASE_URL,
  headers: { 'Content-Type': 'application/json' },
  timeout: 15000,
})

// Request interceptor - attach token
api.interceptors.request.use((config) => {
  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('wedding_token')
    if (token) config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// Response interceptor - handle errors
api.interceptors.response.use(
  (res) => res,
  async (error: AxiosError) => {
    if (error.response?.status === 401 && typeof window !== 'undefined') {
      localStorage.removeItem('wedding_token')
      localStorage.removeItem('wedding_user')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

// ── Auth ────────────────────────────────────────────────────────────────────
export const authApi = {
  register: (data: { email: string; password: string; name: string }) =>
    api.post('/auth/register', data),
  login: (data: { email: string; password: string }) =>
    api.post('/auth/login', data),
  refresh: () => api.post('/auth/refresh-token'),
}

// ── Cards ───────────────────────────────────────────────────────────────────
export const cardsApi = {
  getAll: () => api.get('/cards'),
  create: (data: Record<string, unknown>) => api.post('/cards', data),
  getById: (id: string) => api.get(`/cards/${id}`),
  update: (id: string, data: Record<string, unknown>) => api.patch(`/cards/${id}`, data),
  delete: (id: string) => api.delete(`/cards/${id}`),
  publish: (id: string) => api.post(`/cards/${id}/publish`),
  getStats: (id: string) => api.get(`/cards/${id}/stats`),
  getBySlug: (slug: string) => api.get(`/cards/slug/${slug}`),
}

// ── Templates ───────────────────────────────────────────────────────────────
export const templatesApi = {
  getAll: () => api.get('/templates'),
  getById: (id: string) => api.get(`/templates/${id}`),
}

// ── Guests ──────────────────────────────────────────────────────────────────
export const guestsApi = {
  getAll: (cardId: string) => api.get(`/cards/${cardId}/guests`),
  add: (cardId: string, data: Record<string, unknown>) =>
    api.post(`/cards/${cardId}/guests`, data),
  submitRsvp: (guestId: string, data: Record<string, unknown>) =>
    api.post(`/guests/${guestId}/rsvp`, data),
  // Import JSON (parsed from CSV client-side) - matches backend @Body() expectation
  importJson: (cardId: string, guests: { name: string; email?: string; phone?: string }[]) =>
    api.post(`/cards/${cardId}/guests/import`, { guests }),
  // Legacy: send file as multipart (kept for compatibility)
  importCsv: (cardId: string, file: File) => {
    const form = new FormData()
    form.append('file', file)
    return api.post(`/cards/${cardId}/guests/import`, form, {
      headers: { 'Content-Type': 'multipart/form-data' },
    })
  },
}

// ── Wishes ──────────────────────────────────────────────────────────────────
export const wishesApi = {
  getAll: (cardId: string, status?: string) =>
    api.get(`/cards/${cardId}/wishes`, { params: status ? { status } : undefined }),
  getApproved: (cardId: string) => api.get(`/cards/${cardId}/wishes`),
  submit: (cardId: string, data: Record<string, unknown>) =>
    api.post(`/cards/${cardId}/wishes`, data),
  approve: (wishId: string) => api.patch(`/wishes/${wishId}/approve`),
  hide: (wishId: string) => api.patch(`/wishes/${wishId}/hide`),
  reject: (wishId: string) => api.patch(`/wishes/${wishId}/reject`),
}

// ── Gifts ───────────────────────────────────────────────────────────────────
export const giftsApi = {
  getAll: (cardId: string) => api.get(`/cards/${cardId}/gifts`),
  getTotal: (cardId: string) => api.get(`/cards/${cardId}/gifts/total`),
  record: (cardId: string, data: Record<string, unknown>) =>
    api.post(`/cards/${cardId}/gifts`, data),
}

// ── Payments ─────────────────────────────────────────────────────────────────
export const paymentsApi = {
  checkout: (data: Record<string, unknown>) => api.post('/payments/checkout', data),
  getHistory: () => api.get('/payments'),
}

// ── Subscriptions ─────────────────────────────────────────────────────────────
export const subscriptionsApi = {
  getPlans: () => api.get('/plans'),
  create: (data: Record<string, unknown>) => api.post('/subscriptions', data),
  getCardSubscription: (cardId: string) => api.get(`/cards/${cardId}/subscription`),
}

// ── Withdrawals ────────────────────────────────────────────────────────────────
export const withdrawalsApi = {
  create: (data: Record<string, unknown>) => api.post('/withdrawals', data),
  getHistory: () => api.get('/withdrawals'),
}

// ── Admin ───────────────────────────────────────────────────────────────────
export const adminApi = {
  getDashboard: () => api.get('/admin/dashboard'),
  getUsers: () => api.get('/admin/users'),
  banUser: (userId: string) => api.patch(`/admin/users/${userId}/ban`),
  unbanUser: (userId: string) => api.patch(`/admin/users/${userId}/unban`),
  getTemplates: () => api.get('/admin/templates'),
  approveTemplate: (id: string) => api.patch(`/admin/templates/${id}/approve`),
  rejectTemplate: (id: string) => api.patch(`/admin/templates/${id}/reject`),
  getWishes: () => api.get('/admin/wishes'),
  approveWish: (id: string) => api.patch(`/admin/wishes/${id}/approve`),
  rejectWish: (id: string) => api.patch(`/admin/wishes/${id}/reject`),
  getPayments: () => api.get('/admin/payments'),
  getWithdrawals: () => api.get('/admin/withdrawals'),
  approveWithdrawal: (id: string) => api.patch(`/admin/withdrawals/${id}/approve`),
  rejectWithdrawal: (id: string) => api.patch(`/admin/withdrawals/${id}/reject`),
  completeWithdrawal: (id: string) => api.patch(`/admin/withdrawals/${id}/complete`),
}

// ── Media ───────────────────────────────────────────────────────────────────
export const mediaApi = {
  upload: (cardId: string, file: File, metadata?: { type?: string; section?: string; title?: string }) => {
    const formData = new FormData()
    formData.append('file', file)
    if (metadata?.type) formData.append('type', metadata.type)
    if (metadata?.section) formData.append('section', metadata.section)
    if (metadata?.title) formData.append('title', metadata.title)
    return api.post(`/cards/${cardId}/media/upload`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    })
  },
  getMedia: (cardId: string) => api.get(`/cards/${cardId}/media`),
  deleteMedia: (cardId: string, mediaId: string) => api.delete(`/cards/${cardId}/media/${mediaId}`),
}

// ── Analytics ───────────────────────────────────────────────────────────────
export const analyticsApi = {
  getCardAnalytics: (cardId: string) => api.get(`/cards/${cardId}/analytics`),
  getCardViews: (cardId: string) => api.get(`/cards/${cardId}/analytics/views`),
  getCardReferrers: (cardId: string) => api.get(`/cards/${cardId}/analytics/referrers`),
  trackView: (cardId: string) => api.post(`/cards/${cardId}/analytics/track`),
}

// ── Domains ─────────────────────────────────────────────────────────────────
export const domainsApi = {
  setCustomDomain: (cardId: string, domain: string) => api.post(`/cards/${cardId}/domain`, { domain }),
  getDomainStatus: (cardId: string) => api.get(`/cards/${cardId}/domain`),
  verifyDomain: (cardId: string) => api.post(`/cards/${cardId}/domain/verify`),
  removeDomain: (cardId: string) => api.delete(`/cards/${cardId}/domain`),
}

export default api
