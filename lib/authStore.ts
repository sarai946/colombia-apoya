import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { AuthSession, UserRole } from '@/types'

interface AuthStore {
  session: AuthSession | null
  login: (session: AuthSession) => void
  logout: () => void
  isRole: (role: UserRole) => boolean
}

export const useAuthStore = create<AuthStore>()(
  persist(
    (set, get) => ({
      session: null,
      login: (session) => set({ session }),
      logout: () => set({ session: null }),
      isRole: (role) => get().session?.role === role,
    }),
    { name: 'auth-session' }
  )
)

// Usuarios demo para pruebas
export const DEMO_USERS = [
  {
    id: 'user-1',
    name: 'Ana Compradora',
    email: 'usuario@demo.com',
    password: '123456',
    role: 'usuario' as UserRole,
    avatar: 'https://i.pravatar.cc/80?img=5',
  },
  {
    id: 'seller-1',
    name: 'María García',
    email: 'vendedor@demo.com',
    password: '123456',
    role: 'vendedor' as UserRole,
    avatar: 'https://i.pravatar.cc/80?img=47',
    storeName: 'Modas María',
  },
  {
    id: 'admin-1',
    name: 'Administrador',
    email: 'admin@demo.com',
    password: '123456',
    role: 'admin' as UserRole,
    avatar: 'https://i.pravatar.cc/80?img=3',
  },
]
