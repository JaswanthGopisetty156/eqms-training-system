import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// Format date for display
export function formatDate(date: string | Date) {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(new Date(date))
}

// Format date and time for display
export function formatDateTime(date: string | Date) {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(date))
}

// Capitalize first letter
export function capitalize(str: string) {
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase()
}

// Truncate text
export function truncate(str: string, length: number) {
  if (str.length <= length) return str
  return str.substring(0, length) + '...'
}

// Get initials from name
export function getInitials(firstName: string, lastName: string) {
  return `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase()
}

// Format role for display
export function formatRole(role: string) {
  switch (role) {
    case 'Admin':
      return 'Administrator'
    case 'Trainer':
      return 'Training Manager'
    case 'User':
      return 'User'
    default:
      return role
  }
}

// Get status color
export function getStatusColor(status: string) {
  switch (status.toLowerCase()) {
    case 'active':
    case 'published':
    case 'approved':
      return 'bg-green-100 text-green-800'
    case 'inactive':
    case 'archived':
    case 'suspended':
      return 'bg-red-100 text-red-800'
    case 'draft':
    case 'pending':
      return 'bg-yellow-100 text-yellow-800'
    case 'review':
    case 'under review':
      return 'bg-blue-100 text-blue-800'
    default:
      return 'bg-gray-100 text-gray-800'
  }
}

// Get priority color
export function getPriorityColor(priority: string) {
  switch (priority.toLowerCase()) {
    case 'critical':
      return 'bg-red-100 text-red-800'
    case 'high':
      return 'bg-orange-100 text-orange-800'
    case 'medium':
      return 'bg-yellow-100 text-yellow-800'
    case 'low':
      return 'bg-green-100 text-green-800'
    default:
      return 'bg-gray-100 text-gray-800'
  }
}

// Local storage helpers
export const storage = {
  get: (key: string) => {
    if (typeof window !== 'undefined') {
      try {
        const item = localStorage.getItem(key)
        if (!item) return null
        
        // For tokens, return as string, for other data try to parse as JSON
        if (key === 'token') {
          return item
        }
        
        // Try to parse as JSON, if it fails return as string
        try {
          return JSON.parse(item)
        } catch {
          return item
        }
      } catch (error) {
        console.error('Error getting from localStorage:', error)
        return null
      }
    }
    return null
  },
  set: (key: string, value: unknown) => {
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem(key, JSON.stringify(value))
      } catch (error) {
        console.error('Error setting to localStorage:', error)
      }
    }
  },
  remove: (key: string) => {
    if (typeof window !== 'undefined') {
      try {
        localStorage.removeItem(key)
      } catch (error) {
        console.error('Error removing from localStorage:', error)
      }
    }
  }
}