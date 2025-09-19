'use client'

import React, { createContext, useContext, useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { AuthUser, LoginCredentials, AuthResponse } from '@/types'
import { apiService } from '@/lib/api'
import { storage } from '@/lib/utils'
import toast from 'react-hot-toast'

interface AuthContextType {
  user: AuthUser | null
  token: string | null
  isLoading: boolean
  isAuthenticated: boolean
  login: (credentials: LoginCredentials) => Promise<void>
  logout: () => void
  refreshToken: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const router = useRouter()

  // Simplified authentication check
  const isAuthenticated = !!user

  // Initialize auth state on mount
  useEffect(() => {
    const initAuth = async () => {
      try {
        const token = storage.get('token')
        const savedUser = storage.get('user')

        console.log('Auth init - token:', token, 'savedUser:', savedUser)

        if (token && savedUser) {
          setUser(savedUser)
          console.log('User set from storage:', savedUser)
        } else {
          // Only clear if we're on a protected route
          setUser(null)
          console.log('No auth data found')
        }
      } catch (error) {
        console.error('Auth initialization error:', error)
        setUser(null)
      } finally {
        setIsLoading(false)
      }
    }

    initAuth()
  }, [])

  const login = async (credentials: LoginCredentials) => {
    try {
      setIsLoading(true)
      console.log('Login function called with:', credentials)
      
      // For development: Allow guest login without backend
      if (credentials.username === 'guest' || credentials.username === 'admin') {
        const mockUser: AuthUser = {
          id: 'guest-id',
          firstName: 'Guest',
          lastName: 'User',
          fullName: 'Guest User',
          email: 'guest@demo.com',
          username: credentials.username,
          role: 'Admin'
        }
        
        const mockToken = 'guest-token-123'
        
        console.log('Setting guest user:', mockUser)
        
        // Store token and user data
        apiService.setAuthToken(mockToken)
        storage.set('user', mockUser)
        setUser(mockUser)
        
        console.log('Guest login successful, user set:', mockUser)
        console.log('Current user state:', user)
        toast.success('Login successful!')
        
        // Direct navigation without setTimeout
        console.log('Navigating to dashboard...')
        router.push('/dashboard')
        return
      }
      
      // Try backend authentication
      const response = await apiService.post<AuthResponse>('/auth/login', credentials)
      
      const { token, user: authUser } = response
      
      // Store token and user data
      apiService.setAuthToken(token)
      storage.set('user', authUser)
      setUser(authUser)
      
      toast.success('Login successful!')
      
      // Use setTimeout to ensure state is updated before navigation
      setTimeout(() => {
        router.push('/dashboard')
      }, 100)
    } catch (error: unknown) {
      console.error('Login error:', error)
      const errorMessage = error && typeof error === 'object' && 'response' in error && error.response && typeof error.response === 'object' && 'data' in error.response && error.response.data && typeof error.response.data === 'object' && 'message' in error.response.data && typeof error.response.data.message === 'string'
        ? error.response.data.message 
        : 'Login failed - using guest mode'
      toast.error(errorMessage)
      
      // Fallback to guest mode on network error
      const guestUser: AuthUser = {
        id: 'guest-fallback',
        firstName: 'Guest',
        lastName: 'User',
        fullName: 'Guest User',
        email: 'guest@demo.com',
        username: 'guest',
        role: 'Admin'
      }
      
      const guestToken = 'guest-fallback-token'
      apiService.setAuthToken(guestToken)
      storage.set('user', guestUser)
      setUser(guestUser)
      
      // Use setTimeout to ensure state is updated before navigation
      setTimeout(() => {
        router.push('/dashboard')
      }, 100)
    } finally {
      setIsLoading(false)
    }
  }

  const logout = () => {
    try {
      // Call logout endpoint (optional, for logging purposes)
      apiService.post('/auth/logout').catch(() => {
        // Ignore errors on logout endpoint
      })
    } catch {
      // Ignore errors
    } finally {
      // Clear local data
      apiService.clearAuthToken()
      setUser(null)
      router.push('/login')
      toast.success('Logged out successfully')
    }
  }

  const refreshToken = async () => {
    try {
      const response = await apiService.post<{ token: string }>('/auth/refresh')
      apiService.setAuthToken(response.token)
    } catch (error) {
      console.error('Token refresh error:', error)
      logout()
    }
  }

  const value: AuthContextType = {
    user,
    token: apiService.getAuthToken(),
    isLoading,
    isAuthenticated,
    login,
    logout,
    refreshToken,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

// Route protection hook
export function useRequireAuth(allowedRoles?: string[]) {
  const { user, isAuthenticated, isLoading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    console.log('useRequireAuth check:', { user, isAuthenticated, isLoading })
    
    if (!isLoading) {
      if (!isAuthenticated) {
        console.log('Not authenticated, redirecting to login')
        router.push('/login')
        return
      }

      if (allowedRoles && user && !allowedRoles.includes(user.role)) {
        toast.error('Access denied. Insufficient permissions.')
        router.push('/dashboard')
        return
      }
    }
  }, [isAuthenticated, isLoading, user, router, allowedRoles])

  return { user, isAuthenticated, isLoading }
}