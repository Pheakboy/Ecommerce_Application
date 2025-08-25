import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export interface User {
  id: string
  email: string
  name: string
  role: 'customer' | 'admin'
  avatar?: string
  createdAt: string
}

interface AuthState {
  user: User | null
  isLoading: boolean
  login: (email: string, password: string) => Promise<void>
  register: (email: string, password: string, name: string) => Promise<void>
  logout: () => void
  initializeAuth: () => void
}

// Mock users for demo
const mockUsers: User[] = [
  {
    id: '1',
    email: 'admin@ecomstore.com',
    name: 'Admin User',
    role: 'admin',
    createdAt: '2024-01-01T00:00:00Z'
  },
  {
    id: '2',
    email: 'customer@example.com',
    name: 'John Doe',
    role: 'customer',
    createdAt: '2024-01-01T00:00:00Z'
  }
]

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      isLoading: false,

      login: async (email: string, password: string) => {
        set({ isLoading: true })
        
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000))
        
        const user = mockUsers.find(u => u.email === email)
        if (user && password === 'password') {
          set({ user, isLoading: false })
        } else {
          set({ isLoading: false })
          throw new Error('Invalid credentials')
        }
      },

      register: async (email: string, password: string, name: string) => {
        set({ isLoading: true })
        
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000))
        
        const newUser: User = {
          id: Date.now().toString(),
          email,
          name,
          role: 'customer',
          createdAt: new Date().toISOString()
        }
        
        set({ user: newUser, isLoading: false })
      },

      logout: () => {
        set({ user: null })
      },

      initializeAuth: () => {
        // Initialize auth state from localStorage
        const state = get()
        if (state.user) {
          set({ user: state.user })
        }
      }
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({ user: state.user })
    }
  )
)