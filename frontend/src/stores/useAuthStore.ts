import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface User {
    username: string
    emailAddress?: string | null
    authorities: string[]
}

interface AuthState {
    user: User | null
    isAuthenticated: boolean
    authorizationHeader: string | null
    login: (user: User, authorizationHeader: string) => void
    logout: () => void
    updateUserEmail: (email: string | null) => void
    registerUser: (username: string, password: string) => Promise<void>
}

export const useAuthStore = create<AuthState>()(
    persist(
        (set) => ({
            user: null,
            isAuthenticated: false,
            authorizationHeader: null,

            login: (user, authorizationHeader) =>
                set({
                    user,
                    isAuthenticated: true,
                    authorizationHeader,
                }),

            logout: () =>
                set({
                    user: null,
                    isAuthenticated: false,
                    authorizationHeader: null,
                }),

            updateUserEmail: (email) =>
                set((state) => ({
                    user: state.user ? { ...state.user, emailAddress: email } : null
                })),

            registerUser: async (username, password) => {
                console.warn('registerUser called on the store; use useAuth().register instead.', {
                    username,
                    password,
                })
            },
        }),
        {
            name: 'auth',
            partialize: (state) => ({
                user: state.user,
                isAuthenticated: state.isAuthenticated,
                authorizationHeader: state.authorizationHeader,
            }),
        },
    ),
)