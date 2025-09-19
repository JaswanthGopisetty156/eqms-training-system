'use client'

import React, { createContext, useContext, useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import axios from 'axios'
import toast from 'react-hot-toast'

// Types
interface User {
  id: string
  username: string
  email: string
  firstName: string
  lastName: string
  fullName: string
  role: 'Admin' | 'Trainer' | 'User'
  department?: string
  employeeId?: string
  lastLogin?: string
}

interface LoginCredentials {
  username: string
  password: string
}

interface AuthContextType {
  user: User | null
  token: string | null
  isLoading: boolean
  isAuthenticated: boolean
  login: (credentials: LoginCredentials) => Promise<void>
  logout: () => void
}

// Create Context
const AuthContext = createContext<AuthContextType | undefined>(undefined)

// Helper function to get role-based dashboard route
const getRoleBasedDashboard = (role: string): string => {
  switch (role) {
    case 'Admin':
      return '/dashboard/admin'
    case 'Trainer':
      return '/dashboard/trainer'
    case 'User':
      return '/dashboard/user'
    default:
      return '/dashboard/user' // Default fallback
  }
}

// Auth Provider Component
export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [token, setToken] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const router = useRouter()

  // Computed authentication status
  const isAuthenticated = !!user && !!token

  // Initialize authentication state on mount
  useEffect(() => {
    const initializeAuth = async () => {
      try {
        // Get token and user from localStorage
        const savedToken = localStorage.getItem('token')
        const savedUser = localStorage.getItem('user')

        if (savedToken && savedUser) {
          try {
            const parsedUser = JSON.parse(savedUser)
            
            // Verify token is still valid by checking expiration
            if (isTokenValid(savedToken)) {
              setToken(savedToken)
              setUser(parsedUser)
              
              // Set axios default header
              axios.defaults.headers.common['Authorization'] = `Bearer ${savedToken}`
              
              console.log('Authentication restored from localStorage')
            } else {
              // Token expired, clear storage
              localStorage.removeItem('token')
              localStorage.removeItem('user')
              delete axios.defaults.headers.common['Authorization']
              console.log('Token expired, cleared localStorage')
            }
          } catch (error) {
            console.error('Error parsing saved user data:', error)
            localStorage.removeItem('token')
            localStorage.removeItem('user')
          }
        }
      } catch (error) {
        console.error('Error initializing auth:', error)
      } finally {
        setIsLoading(false)
      }
    }

    initializeAuth()
  }, [])

  // Check if JWT token is valid (not expired)
  const isTokenValid = (token: string): boolean => {
    try {
      // Handle mock tokens
      if (token.startsWith('mock-token-')) {
        return true; // Mock tokens are always valid for demo
      }
      
      // Handle real JWT tokens
      const payload = JSON.parse(atob(token.split('.')[1]))
      const currentTime = Date.now() / 1000
      return payload.exp > currentTime
    } catch (error) {
      console.error('Error validating token:', error)
      return false
    }
  }

  // Login function
  const login = async (credentials: LoginCredentials) => {
    try {
      setIsLoading(true)
      
      // Call login API
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api'}/auth/login`,
        credentials,
        {
          headers: {
            'Content-Type': 'application/json'
          }
        }
      )

      const { token: authToken, user: authUser } = response.data

      // Save to localStorage
      localStorage.setItem('token', authToken)
      localStorage.setItem('user', JSON.stringify(authUser))

      // Update state
      setToken(authToken)
      setUser(authUser)

      // Set axios default header for future requests
      axios.defaults.headers.common['Authorization'] = `Bearer ${authToken}`

      toast.success('Login successful!')
      
      // Role-based redirect
      const redirectPath = getRoleBasedDashboard(authUser.role)
      router.push(redirectPath)
      
    } catch (error: unknown) {
      console.error('Login error:', error)
      
      let errorMessage = 'Login failed. Please try again.'
      if (error && typeof error === 'object' && 'response' in error) {
        const axiosError = error as { response?: { data?: { message?: string } } }
        errorMessage = axiosError.response?.data?.message || errorMessage
      }
      toast.error(errorMessage)
      
      throw error
    } finally {
      setIsLoading(false)
    }
  }

  // Logout function
  const logout = async () => {
    try {
      // Optional: Call logout endpoint to invalidate token on server
      if (token) {
        try {
          await axios.post(
            `${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api'}/auth/logout`,
            {},
            {
              headers: {
                'Authorization': `Bearer ${token}`
              }
            }
          )
        } catch (error) {
          // Ignore logout endpoint errors
          console.log('Logout endpoint error (ignored):', error)
        }
      }
    } finally {
      // Always clear local state and storage
      localStorage.removeItem('token')
      localStorage.removeItem('user')
      
      setToken(null)
      setUser(null)
      
      // Remove axios default header
      delete axios.defaults.headers.common['Authorization']
      
      toast.success('Logged out successfully')
      router.push('/login')
    }
  }

  // Context value
  const value: AuthContextType = {
    user,
    token,
    isLoading,
    isAuthenticated,
    login,
    logout
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}

// Hook to use auth context
export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

// Protected Route wrapper component
export function ProtectedRoute({ 
  children, 
  allowedRoles = ['Admin', 'Trainer', 'User'] 
}: { 
  children: React.ReactNode
  allowedRoles?: string[]
}) {
  const { user, isLoading, isAuthenticated } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!isLoading) {
      if (!isAuthenticated) {
        console.log('User not authenticated, redirecting to login')
        router.push('/login')
        return
      }

      if (user && !allowedRoles.includes(user.role)) {
        console.log('User role not authorized:', user.role)
        toast.error('Access denied. Insufficient permissions.')
        router.push('/dashboard')
        return
      }
    }
  }, [isAuthenticated, isLoading, user, router, allowedRoles])

  // Show loading while checking authentication
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  // Show nothing while redirecting
  if (!isAuthenticated) {
    return null
  }

  // Check role authorization
  if (user && !allowedRoles.includes(user.role)) {
    return null
  }

  // Render children if authenticated and authorized
  return <>{children}</>
}

export default AuthContext