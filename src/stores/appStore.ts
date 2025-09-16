import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'

export interface AppSettings {
  theme: 'light' | 'dark' | 'auto'
  language: string
  notifications: boolean
  soundEnabled: boolean
  autoSave: boolean
}

interface AppState {
  // UI State
  sidebarOpen: boolean
  loading: boolean
  error: string | null
  
  // Settings
  settings: AppSettings
  
  // Actions
  setSidebarOpen: (open: boolean) => void
  setLoading: (loading: boolean) => void
  setError: (error: string | null) => void
  updateSettings: (settings: Partial<AppSettings>) => void
  clearError: () => void
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      // Initial state
      sidebarOpen: false,
      loading: false,
      error: null,
      settings: {
        theme: 'auto',
        language: 'en',
        notifications: true,
        soundEnabled: true,
        autoSave: true,
      },

      // Actions
      setSidebarOpen: (open: boolean) => {
        set({ sidebarOpen: open })
      },

      setLoading: (loading: boolean) => {
        set({ loading })
      },

      setError: (error: string | null) => {
        set({ error })
      },

      updateSettings: (newSettings: Partial<AppSettings>) => {
        const { settings } = get()
        set({ settings: { ...settings, ...newSettings } })
      },

      clearError: () => {
        set({ error: null })
      },
    }),
    {
      name: 'app-storage',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        settings: state.settings,
      }),
    }
  )
)
