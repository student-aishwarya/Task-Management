import { defineStore } from 'pinia'
import api from '../utils/axios'
import { alertError, toast } from '../utils/notify'

type User = { id: number; name: string; email: string } | null

export const useUserStore = defineStore('user', {
  state: () => ({
    user: null as User,
    checked: false, // whether /me was attempted
    loading: false,
  }),
  actions: {
    async register(name: string, email: string, password: string, password_confirmation: string) {
      try {
        this.loading = true
        // backend validates; we do a light check
        if (!name || !email || !password || password !== password_confirmation) {
          return alertError('Validation', 'Please fill all fields and confirm password correctly.')
        }
        await api.post('/register', { name, email, password, password_confirmation })
        toast.fire({ icon: 'success', title: 'Registration successful' })
      } catch (e: any) {
        alertError('Registration failed', e?.response?.data?.message ?? 'Try again.')
      } finally { this.loading = false }
    },

    async login(email: string, password: string) {
      try {
        this.loading = true
        if (!email || !password) return alertError('Validation', 'Email and password are required')
        await api.get('/sanctum/csrf-cookie') // important for Sanctum
        const res = await api.post('/login', { email, password })
        this.user = res.data.user
        toast.fire({ icon: 'success', title: 'Login successful' })
      } catch (e: any) {
        alertError('Login failed', e?.response?.data?.message ?? 'Invalid credentials')
      } finally { this.loading = false }
    },

    async getUser() {
      try {
        const res = await api.get('/me')
        this.user = res.data
      } catch {
        this.user = null
      } finally {
        this.checked = true
      }
    },

    async logout() {
      try {
        await api.post('/logout')
        this.user = null
        toast.fire({ icon: 'success', title: 'Logged out' })
      } catch {
        // ignore
      }
    },
  },
})
