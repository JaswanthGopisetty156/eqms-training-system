'use client'

import { useState, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'
import { EyeIcon, EyeSlashIcon, BuildingOfficeIcon, UserGroupIcon, ChartBarIcon } from '@heroicons/react/24/outline'
import { useAuth } from '@/contexts/AuthContext'

interface LoginCredentials {
  username: string
  password: string
}

const loginSchema = yup.object({
  username: yup.string().required('Username is required').min(3, 'Username must be at least 3 characters'),
  password: yup.string().required('Password is required').min(6, 'Password must be at least 6 characters'),
})

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false)
  const [currentTime, setCurrentTime] = useState(new Date())
  const [scanningEffect, setScanningEffect] = useState(false)
  const { login, isLoading } = useAuth()

  // Update time every second
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  // Scanning animation effect
  useEffect(() => {
    const scanTimer = setInterval(() => {
      setScanningEffect(true)
      setTimeout(() => setScanningEffect(false), 2000)
    }, 8000)
    return () => clearInterval(scanTimer)
  }, [])

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginCredentials>({
    resolver: yupResolver(loginSchema),
  })

  const onSubmit = async (data: LoginCredentials) => {
    try {
      await login(data)
    } catch (error) {
      console.error('Login failed:', error)
    }
  }

  // Quick login buttons for testing
  const handleQuickLogin = async (role: 'admin' | 'trainer' | 'user') => {
    setScanningEffect(true)
    const credentials = {
      admin: { username: 'qms.admin', password: 'eqms2025' },
      trainer: { username: 'qms.auditor', password: 'protocol2025' },
      user: { username: 'qms.analyst', password: 'standard2025' }
    }
    
    try {
      await login(credentials[role])
    } catch (error) {
      console.error('Access denied:', error)
    } finally {
      setTimeout(() => setScanningEffect(false), 2000)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 relative overflow-hidden">
      {/* Enhanced Background Effects */}
      <div className="absolute inset-0">
        {/* Animated Grid Pattern */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0" style={{
            backgroundImage: `
              linear-gradient(rgba(59, 130, 246, 0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(59, 130, 246, 0.1) 1px, transparent 1px)
            `,
            backgroundSize: '40px 40px',
            animation: 'grid-flow 20s linear infinite'
          }}></div>
        </div>
        
        {/* Floating Orbs */}
        <div className="absolute inset-0">
          {Array.from({ length: 15 }).map((_, i) => (
            <div
              key={i}
              className="absolute rounded-full animate-pulse"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                width: `${4 + Math.random() * 8}px`,
                height: `${4 + Math.random() * 8}px`,
                background: `radial-gradient(circle, ${
                  ['#3b82f6', '#6366f1', '#8b5cf6', '#06b6d4'][Math.floor(Math.random() * 4)]
                } 0%, transparent 70%)`,
                animationDelay: `${Math.random() * 3}s`,
                animationDuration: `${3 + Math.random() * 4}s`
              }}
            />
          ))}
        </div>

        {/* Scanning Line Effect */}
        {scanningEffect && (
          <div className="absolute inset-0">
            <div className="h-0.5 w-full bg-gradient-to-r from-transparent via-blue-400 to-transparent animate-pulse">
              <div className="h-full w-full bg-blue-400 shadow-lg shadow-blue-400/50 animate-ping"></div>
            </div>
          </div>
        )}
      </div>

      {/* Main Content */}
      <div className="relative z-10 min-h-screen flex">
        
        {/* Left Panel - Branding */}
        <div className="hidden lg:flex lg:w-1/2 flex-col justify-center items-center p-12 text-white">
          <div className="max-w-lg text-center">
            {/* Logo Section */}
            <div className="mb-8">
              <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-blue-400 to-indigo-600 rounded-2xl flex items-center justify-center shadow-2xl">
                <BuildingOfficeIcon className="h-10 w-10 text-white" />
              </div>
              <h1 className="text-5xl font-bold mb-2">
                <span className="bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">e</span>QMS
              </h1>
              <p className="text-xl text-blue-200 font-light">Training Management Portal</p>
            </div>

            {/* Features */}
            <div className="space-y-6 mb-12">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center">
                  <UserGroupIcon className="h-6 w-6 text-blue-300" />
                </div>
                <div className="text-left">
                  <h3 className="text-lg font-semibold text-white">Comprehensive Training</h3>
                  <p className="text-blue-200 text-sm">Manage courses, categories, and learning paths</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-indigo-500/20 rounded-lg flex items-center justify-center">
                  <ChartBarIcon className="h-6 w-6 text-indigo-300" />
                </div>
                <div className="text-left">
                  <h3 className="text-lg font-semibold text-white">Analytics & Reports</h3>
                  <p className="text-blue-200 text-sm">Track progress and performance metrics</p>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-purple-500/20 rounded-lg flex items-center justify-center">
                  <BuildingOfficeIcon className="h-6 w-6 text-purple-300" />
                </div>
                <div className="text-left">
                  <h3 className="text-lg font-semibold text-white">Quality Management</h3>
                  <p className="text-blue-200 text-sm">Ensure compliance and standards</p>
                </div>
              </div>
            </div>

            {/* Time Display */}
            <div className="text-center">
              <div className="text-blue-300 text-sm font-mono mb-2">
                System Time: {currentTime.toLocaleTimeString()}
              </div>
              <div className="text-blue-400 text-xs">
                {currentTime.toLocaleDateString('en-US', { 
                  weekday: 'long', 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric' 
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Right Panel - Login Form */}
        <div className="w-full lg:w-1/2 flex items-center justify-center p-6">
          <div className="w-full max-w-md">
            
            {/* Mobile Header */}
            <div className="lg:hidden text-center mb-8">
              <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-blue-400 to-indigo-600 rounded-xl flex items-center justify-center">
                <BuildingOfficeIcon className="h-8 w-8 text-white" />
              </div>
              <h1 className="text-3xl font-bold text-white mb-2">
                <span className="bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">e</span>QMS
              </h1>
              <p className="text-blue-200">Training Management Portal</p>
            </div>

            {/* Login Container */}
            <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-8 shadow-2xl">
              
              {/* Status Indicators */}
              <div className="flex justify-between items-center mb-6 text-xs font-mono">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                  <span className="text-green-300">SECURE</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
                  <span className="text-blue-300">ONLINE</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse"></div>
                  <span className="text-purple-300">ENCRYPTED</span>
                </div>
              </div>

              {/* Login Header */}
              <div className="text-center mb-8">
                <h2 className="text-2xl font-bold text-white mb-2">Welcome Back</h2>
                <p className="text-blue-200">Sign in to access your training dashboard</p>
              </div>

              {/* Login Form */}
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div>
                  <label htmlFor="username" className="block text-sm font-medium text-blue-200 mb-2">
                    Username
                  </label>
                  <input
                    id="username"
                    type="text"
                    placeholder="Enter your username"
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-blue-300/70 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition-all duration-300 backdrop-blur-sm"
                    {...register('username')}
                    autoComplete="username"
                    autoFocus
                  />
                  {errors.username && (
                    <p className="mt-2 text-sm text-red-400">{errors.username.message}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="password" className="block text-sm font-medium text-blue-200 mb-2">
                    Password
                  </label>
                  <div className="relative">
                    <input
                      id="password"
                      type={showPassword ? 'text' : 'password'}
                      placeholder="Enter your password"
                      className="w-full px-4 py-3 pr-12 bg-white/10 border border-white/20 rounded-xl text-white placeholder-blue-300/70 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition-all duration-300 backdrop-blur-sm"
                      {...register('password')}
                      autoComplete="current-password"
                    />
                    <button
                      type="button"
                      className="absolute right-3 top-3.5 text-blue-300 hover:text-blue-200 transition-colors"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? (
                        <EyeSlashIcon className="h-5 w-5" />
                      ) : (
                        <EyeIcon className="h-5 w-5" />
                      )}
                    </button>
                  </div>
                  {errors.password && (
                    <p className="mt-2 text-sm text-red-400">{errors.password.message}</p>
                  )}
                </div>

                <div className="flex items-center justify-between">
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      className="rounded border-white/20 text-blue-500 focus:ring-blue-400 bg-white/10"
                    />
                    <span className="ml-2 text-sm text-blue-200">Remember me</span>
                  </label>
                  <a href="#" className="text-sm text-blue-300 hover:text-blue-200 transition-colors">
                    Forgot password?
                  </a>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-400 hover:to-indigo-500 text-white font-medium py-3 px-4 rounded-xl shadow-lg shadow-blue-500/25 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-400 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-[1.02]"
                >
                  {isSubmitting ? (
                    <span className="flex items-center justify-center">
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                      Signing in...
                    </span>
                  ) : (
                    'Sign In'
                  )}
                </button>
              </form>

              {/* Quick Access */}
              <div className="mt-8 space-y-4">
                <div className="text-sm font-medium text-blue-200 text-center">Quick Access (Demo)</div>
                <div className="grid grid-cols-1 gap-3">
                  <button
                    type="button"
                    onClick={() => handleQuickLogin('admin')}
                    disabled={isLoading}
                    className="w-full px-4 py-3 text-sm bg-white/5 border border-white/10 rounded-xl text-blue-200 hover:bg-white/10 hover:border-blue-400/50 disabled:opacity-50 transition-all duration-300"
                  >
                    <div className="flex items-center justify-between">
                      <span>👑 QMS Administrator</span>
                      <span className="text-xs text-blue-400">qms.admin</span>
                    </div>
                    <div className="text-xs text-blue-300 mt-1 flex items-center">
                      ✨ Includes AI Assistant
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleQuickLogin('trainer')}
                    disabled={isLoading}
                    className="w-full px-4 py-3 text-sm bg-white/5 border border-white/10 rounded-xl text-blue-200 hover:bg-white/10 hover:border-purple-400/50 disabled:opacity-50 transition-all duration-300 flex items-center justify-between"
                  >
                    <span>📋 Quality Auditor</span>
                    <span className="text-xs text-purple-400">qms.auditor</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleQuickLogin('user')}
                    disabled={isLoading}
                    className="w-full px-4 py-3 text-sm bg-white/5 border border-white/10 rounded-xl text-blue-200 hover:bg-white/10 hover:border-green-400/50 disabled:opacity-50 transition-all duration-300 flex items-center justify-between"
                  >
                    <span>📊 Quality Analyst</span>
                    <span className="text-xs text-green-400">qms.analyst</span>
                  </button>
                </div>
              </div>

              {/* Footer */}
              <div className="mt-8 text-center text-xs text-blue-300">
                <div>Secure Training Management System</div>
                <div className="mt-1">© 2025 eQMS Portal. All rights reserved.</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Custom Styles */}
      <style jsx>{`
        @keyframes grid-flow {
          0% { transform: translate(0, 0); }
          100% { transform: translate(40px, 40px); }
        }
        @keyframes blob {
          0% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
          100% { transform: translate(0px, 0px) scale(1); }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
      `}</style>
    </div>
  )
}