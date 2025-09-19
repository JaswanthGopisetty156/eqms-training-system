'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { 
  HomeIcon,
  FolderIcon,
  AcademicCapIcon,
  BookOpenIcon,
  UserGroupIcon,
  DocumentTextIcon,
  ChevronRightIcon,
  ChevronDownIcon,
  Bars3Icon,
  XMarkIcon,
  SparklesIcon
} from '@heroicons/react/24/outline'
import { cn } from '@/lib/utils'
import { useAuth } from '@/contexts/AuthContext'

interface NavItem {
  name: string
  href: string
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>
  roles?: string[]
  children?: NavItem[]
}

const navigation: NavItem[] = [
  // Admin Navigation
  {
    name: 'Admin Dashboard',
    href: '/dashboard/admin',
    icon: HomeIcon,
    roles: ['Admin']
  },
  {
    name: 'CL AI',
    href: '/dashboard/ai-assistant',
    icon: SparklesIcon,
    roles: ['Admin']
  },
  {
    name: 'Training',
    href: '/dashboard/training',
    icon: AcademicCapIcon,
    roles: ['Admin'],
    children: [
      {
        name: 'Training Categories',
        href: '/dashboard/categories',
        icon: FolderIcon,
        roles: ['Admin']
      },
      {
        name: 'Training Types',
        href: '/dashboard/training-types',
        icon: AcademicCapIcon,
        roles: ['Admin']
      },
      {
        name: 'Courses',
        href: '/dashboard/courses',
        icon: BookOpenIcon,
        roles: ['Admin']
      },
      {
        name: 'Role Mappings',
        href: '/dashboard/role-training',
        icon: UserGroupIcon,
        roles: ['Admin']
      },
      {
        name: 'Training Requirements',
        href: '/dashboard/requirements',
        icon: DocumentTextIcon,
        roles: ['Admin']
      }
    ]
  },
  
  // Trainer Navigation
  {
    name: 'Trainer Dashboard',
    href: '/dashboard/trainer',
    icon: HomeIcon,
    roles: ['Trainer']
  },
  {
    name: 'My Courses',
    href: '/dashboard/courses',
    icon: BookOpenIcon,
    roles: ['Trainer']
  },
  {
    name: 'Training Classes',
    href: '/dashboard/training/classes',
    icon: AcademicCapIcon,
    roles: ['Trainer']
  },
  {
    name: 'Trainees',
    href: '/dashboard/training/trainees',
    icon: UserGroupIcon,
    roles: ['Trainer']
  },
  {
    name: 'Course Analytics',
    href: '/dashboard/training/analytics',
    icon: DocumentTextIcon,
    roles: ['Trainer']
  },

  // User Navigation
  {
    name: 'My Learning',
    href: '/dashboard/user',
    icon: HomeIcon,
    roles: ['User']
  },
  {
    name: 'My Courses',
    href: '/dashboard/user/courses',
    icon: BookOpenIcon,
    roles: ['User']
  },
  {
    name: 'Progress',
    href: '/dashboard/user/progress',
    icon: AcademicCapIcon,
    roles: ['User']
  },
  {
    name: 'Certificates',
    href: '/dashboard/user/certificates',
    icon: DocumentTextIcon,
    roles: ['User']
  }
]

export default function Sidebar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [expandedItems, setExpandedItems] = useState<string[]>([])
  const pathname = usePathname()
  const { user } = useAuth()

  const toggleExpanded = (itemName: string) => {
    setExpandedItems(prev =>
      prev.includes(itemName)
        ? prev.filter(name => name !== itemName)
        : [...prev, itemName]
    )
  }

  const hasPermission = (roles?: string[]) => {
    if (!roles || roles.length === 0) return true
    return user && roles.includes(user.role)
  }

  const renderNavItem = (item: NavItem, depth = 0) => {
    if (!hasPermission(item.roles)) return null

    const isActive = pathname === item.href || pathname.startsWith(item.href + '/')
    const isExpanded = expandedItems.includes(item.name)
    const hasChildren = item.children && item.children.length > 0

    return (
      <div key={item.name}>
        <div className="relative">
          {hasChildren ? (
            <button
              onClick={() => toggleExpanded(item.name)}
              className={cn(
                'group flex w-full items-center rounded-md px-3 py-2 text-sm font-medium transition-colors',
                isActive
                  ? 'bg-blue-100 text-blue-900'
                  : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900',
                depth > 0 && 'ml-4'
              )}
            >
              <item.icon
                className={cn(
                  'mr-3 h-5 w-5 flex-shrink-0',
                  isActive ? 'text-blue-500' : 'text-gray-400 group-hover:text-gray-500'
                )}
              />
              {item.name}
              {hasChildren && (
                <div className="ml-auto">
                  {isExpanded ? (
                    <ChevronDownIcon className="h-4 w-4" />
                  ) : (
                    <ChevronRightIcon className="h-4 w-4" />
                  )}
                </div>
              )}
            </button>
          ) : (
            <Link
              href={item.href}
              className={cn(
                'group flex items-center rounded-md px-3 py-2 text-sm font-medium transition-colors',
                isActive
                  ? 'bg-blue-100 text-blue-900'
                  : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900',
                depth > 0 && 'ml-4'
              )}
            >
              <item.icon
                className={cn(
                  'mr-3 h-5 w-5 flex-shrink-0',
                  isActive ? 'text-blue-500' : 'text-gray-400 group-hover:text-gray-500'
                )}
              />
              {item.name}
            </Link>
          )}
        </div>
        
        {hasChildren && isExpanded && (
          <div className="mt-1 space-y-1">
            {item.children!.map(child => renderNavItem(child, depth + 1))}
          </div>
        )}
      </div>
    )
  }

  return (
    <>
      {/* Mobile menu button */}
      <div className="lg:hidden">
        <button
          type="button"
          className="fixed top-4 left-4 z-50 inline-flex items-center justify-center rounded-md p-2 text-gray-600 hover:bg-gray-100 hover:text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? (
            <XMarkIcon className="h-6 w-6" />
          ) : (
            <Bars3Icon className="h-6 w-6" />
          )}
        </button>
      </div>

      {/* Sidebar */}
      <div
        className={cn(
          'fixed inset-y-0 left-0 z-40 w-64 transform bg-white shadow-lg transition-transform duration-300 ease-in-out lg:static lg:translate-x-0',
          isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        <div className="flex h-full flex-col">
          {/* Logo */}
          <div className="flex h-16 items-center justify-center border-b border-gray-200 px-6">
            <div className="flex items-center">
              <div className="h-8 w-8 rounded bg-blue-600 flex items-center justify-center">
                <svg className="h-5 w-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <span className="ml-2 text-lg font-semibold text-gray-900">eQMS Training</span>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 space-y-1 px-3 py-4">
            {navigation.map(item => renderNavItem(item))}
          </nav>

          {/* User info */}
          <div className="border-t border-gray-200 p-4">
            <div className="flex items-center">
              <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center">
                <span className="text-sm font-medium text-blue-700">
                  {user?.firstName.charAt(0)}{user?.lastName.charAt(0)}
                </span>
              </div>
              <div className="ml-3">
                <p className="text-sm font-medium text-gray-900">{user?.fullName}</p>
                <p className="text-xs text-gray-500">{user?.role}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile menu overlay */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 z-30 bg-black bg-opacity-50 lg:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}
    </>
  )
}