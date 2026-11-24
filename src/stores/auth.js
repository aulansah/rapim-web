import { defineStore } from 'pinia'
import { api, session, setSessionListener } from '../api/client'

export const useAuth = defineStore('auth', {
  state: () => ({ session: session.read() }),
  getters: {
    user: (s) => s.session?.user || null,
    isLoggedIn: (s) => !!s.session?.accessToken,
    isAdmin: (s) => s.session?.user?.role === 'admin',
  },
  actions: {
    init() {
      // The API client refreshes tokens on its own; keep the store in sync.
      setSessionListener((s) => { this.session = s })
    },
    save(pair) {
      session.write(pair)
      this.session = pair
    },
    async login(email, password) {
      this.save(await api.post('/api/auth/login', { email, password }))
    },
    async register(input) {
      this.save(await api.post('/api/auth/register', input))
    },
    async logout() {
      const rt = this.session?.refreshToken
      this.save(null)
      if (rt) { try { await api.post('/api/auth/logout', { refreshToken: rt }) } catch { /* already invalid */ } }
    },
    updateUser(user) {
      if (!this.session) return
      this.save({ ...this.session, user })
    },
  },
})
