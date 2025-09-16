import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import { apiClient } from '@services/api/client'
import { updateAuthToken, clearAuthToken } from '@services/graphql/client'

export interface User {
  id: string
  email: string
  name: string
  avatar?: string
  roles: string[]
}

interface AuthState {
  user: User | null
  token: string | null
  isAuthenticated: boolean
  isLoading: boolean
  
  // Actions
  login: (email: string, password: string) => Promise<void>
  logout: () => void
  updateUser: (updates: Partial<User>) => void
  setToken: (token: string) => void
  clearAuth: () => void
  checkAuth: () => Promise<void>
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      isAuthenticated: false,
      isLoading: false,

      login: async (email: string, password: string) => {
        set({ isLoading: true })
        
        try {
          const response = await apiClient.post('/auth/login', { email, password })
          const { user, token } = response.data
          
          // Update API client token
          apiClient.setAuthToken(token)
          updateAuthToken(token)
          
          set({
            user,
            token,
            isAuthenticated: true,
            isLoading: false,
          })
        } catch (error) {
          set({ isLoading: false })
          throw error
        }
      },

      logout: () => {
        // Clear tokens from clients
        apiClient.clearAuthToken()
        clearAuthToken()
        
        set({
          user: null,
          token: null,
          isAuthenticated: false,
        })
      },

      updateUser: (updates: Partial<User>) => {
        const { user } = get()
        if (user) {
          set({ user: { ...user, ...updates } })
        }
      },

      setToken: (token: string) => {
        apiClient.setAuthToken(token)
        updateAuthToken(token)
        set({ token, isAuthenticated: true })
      },

      clearAuth: () => {
        apiClient.clearAuthToken()
        clearAuthToken()
        set({
          user: null,
          token: null,
          isAuthenticated: false,
        })
      },

      checkAuth: async () => {
        const { token } = get()
        
        if (!token) {
          return
        }

        try {
          set({ isLoading: true })
          const response = await apiClient.get('/auth/me')
          const user = response.data
          
          set({
            user,
            isAuthenticated: true,
            isLoading: false,
          })
        } catch (error) {
          // Token is invalid, clear auth
          get().clearAuth()
          set({ isLoading: false })
        }
      },
    }),
    {
      name: 'auth-storage',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        user: state.user,
        token: state.token,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
)
