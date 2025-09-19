'use client'

import { useState } from 'react'
import { 
  ClipboardDocumentListIcon,
  ChartBarIcon,
  UserGroupIcon,
  CogIcon,
  DocumentTextIcon,
  CheckCircleIcon,
  ArrowUpTrayIcon,
  MagnifyingGlassIcon,
  BellIcon,
  SparklesIcon
} from '@heroicons/react/24/outline'
import { useAuth } from '@/contexts/AuthContext'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import CLAIAssistant from '@/components/CLAIAssistant'
import PageHeader from '@/components/PageHeader'

export default function AdminDashboardPage() {
  const { user, logout } = useAuth()
  const [isAIOpen, setIsAIOpen] = useState(false)
  const [currentDateTime] = useState(new Date())

  const quickActions = [
    { title: 'Users', description: 'System Users', icon: UserGroupIcon, color: 'bg-blue-600' },
    { title: 'Job Codes', description: 'Classification Management', icon: DocumentTextIcon, color: 'bg-green-600' },
    { title: 'Settings', description: 'System Configuration', icon: CogIcon, color: 'bg-purple-600' },
  ]

  const mainSections = [
    {
      title: 'USER MANAGEMENT',
      items: [
        { name: 'New User', icon: UserGroupIcon, description: 'Add new system users' },
        { name: 'Search Users', icon: MagnifyingGlassIcon, description: 'Find existing users' },
        { name: 'View All Users', icon: UserGroupIcon, description: 'Browse all users' }
      ]
    },
    {
      title: 'JOB CODES',
      items: [
        { name: 'New Job Code', icon: UserGroupIcon, description: 'Create job classifications' },
        { name: 'Search Codes', icon: MagnifyingGlassIcon, description: 'Find job codes' },
        { name: 'View All Codes', icon: DocumentTextIcon, description: 'Browse job codes' },
        { name: 'Code Status', icon: ChartBarIcon, description: 'Job code status overview' }
      ]
    },
    {
      title: 'SYSTEM TOOLS',
      items: [
        { name: 'Import Data', icon: ArrowUpTrayIcon, description: 'Data import utilities' },
        { name: 'System Reports', icon: ChartBarIcon, description: 'System reports & analytics' },
        { name: 'Explorer', icon: MagnifyingGlassIcon, description: 'Advanced search and exploration' }
      ]
    },
    {
      title: 'SETTINGS',
      items: [
        { name: 'General Settings', icon: CogIcon, description: 'System configuration' },
        { name: 'Notifications', icon: BellIcon, description: 'Notification management' }
      ]
    },
    {
      title: 'TRACKING',
      items: [
        { name: 'View Tasks', icon: ClipboardDocumentListIcon, description: 'Task and progress tracking' },
        { name: 'Search Items', icon: MagnifyingGlassIcon, description: 'Search tracking items' }
      ]
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      {/* Professional Header */}
      <div className="bg-gradient-to-r from-slate-900 via-blue-900 to-indigo-900 shadow-2xl">
        <div className="relative overflow-hidden">
          {/* Geometric pattern overlay */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-transparent via-white/5 to-transparent"></div>
          </div>
          
          <div className="relative flex items-center justify-between px-8 py-6 text-white">
            <div className="flex items-center space-x-6">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-xl flex items-center justify-center shadow-lg">
                  <span className="text-2xl font-bold">🎯</span>
                </div>
                <div>
                  <h1 className="text-3xl font-bold bg-gradient-to-r from-cyan-300 to-blue-300 bg-clip-text text-transparent">
                    System Administration Center
                  </h1>
                  <p className="text-slate-300 text-sm font-medium">Enterprise System Management Platform</p>
                </div>
              </div>
            </div>
            
            <div className="flex items-center space-x-8">
              <div className="hidden md:flex items-center space-x-6">
                <div className="text-right">
                  <div className="text-slate-300 text-sm">System Time</div>
                  <div className="font-mono text-cyan-300 text-lg font-semibold">
                    {currentDateTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </div>
                </div>
                <div className="w-px h-8 bg-slate-600"></div>
                <div className="text-right">
                  <div className="text-slate-300 text-sm">Administrator</div>
                  <div className="text-white font-semibold">{user?.username || 'Admin'}</div>
                </div>
              </div>
              
              <Button 
                onClick={logout} 
                className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white border-0 shadow-lg hover:shadow-xl transition-all duration-200 px-6 py-2"
              >
                <span className="font-medium">Sign Out</span>
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="p-8">
        <div className="max-w-7xl mx-auto">
          <PageHeader
            title="Administrative Control Center"
            description="System management and administrative oversight platform"
          />

          {/* Executive Dashboard Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 mb-10">
            {/* Date & Time Display */}
            <Card className="p-8 bg-gradient-to-br from-indigo-500 to-purple-600 text-white border-0 shadow-xl hover:shadow-2xl transition-all duration-300">
              <div className="text-center">
                <div className="text-sm font-medium text-indigo-200 uppercase tracking-wider">
                  {currentDateTime.toLocaleDateString('en-US', { month: 'short' }).toUpperCase()}
                </div>
                <div className="text-5xl font-bold my-3">
                  {currentDateTime.getDate()}
                </div>
                <div className="text-sm text-indigo-200">
                  {currentDateTime.getFullYear()}
                </div>
                <div className="mt-4 pt-4 border-t border-indigo-400/30">
                  <div className="text-xs text-indigo-200">System Status</div>
                  <div className="text-sm font-semibold text-white">OPERATIONAL</div>
                </div>
              </div>
            </Card>

            {/* Task Management */}
            <Card className="p-8 bg-gradient-to-br from-emerald-500 to-teal-600 text-white border-0 shadow-xl hover:shadow-2xl transition-all duration-300">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-bold">ACTIVE TASKS</h3>
                <ClipboardDocumentListIcon className="h-8 w-8 text-emerald-200" />
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold mb-2">0</div>
                <div className="text-sm text-emerald-200">Pending Items</div>
              </div>
              <div className="mt-6 pt-4 border-t border-emerald-400/30">
                <div className="text-xs text-emerald-200">All tasks completed</div>
              </div>
            </Card>

            {/* Quick Actions Hub */}
            <Card className="p-8 bg-gradient-to-br from-orange-500 to-red-600 text-white border-0 shadow-xl hover:shadow-2xl transition-all duration-300">
              <h3 className="text-lg font-bold mb-6">QUICK LAUNCH</h3>
              <div className="space-y-3">
                {quickActions.slice(0, 3).map((action, index) => (
                  <Button 
                    key={index}
                    className="w-full bg-white/20 hover:bg-white/30 text-white border-white/30 text-sm py-2"
                    variant="outline"
                  >
                    <action.icon className="h-4 w-4 mr-2" />
                    {action.title}
                  </Button>
                ))}
              </div>
            </Card>

            {/* System Help */}
            <Card className="p-8 bg-gradient-to-br from-cyan-500 to-blue-600 text-white border-0 shadow-xl hover:shadow-2xl transition-all duration-300">
              <div className="text-center">
                <div className="text-lg font-bold mb-4">SYSTEM HELP</div>
                <div className="w-20 h-20 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-6 backdrop-blur-sm">
                  <span className="text-3xl">💡</span>
                </div>
                <Button className="bg-white text-cyan-600 hover:bg-gray-50 w-full font-semibold">
                  Access Documentation
                </Button>
              </div>
            </Card>
          </div>

          {/* Professional Management Modules */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {mainSections.map((section, index) => (
              <Card key={index} className="group p-6 bg-white/80 backdrop-blur-sm border-gray-200/60 hover:shadow-xl hover:bg-white transition-all duration-300 hover:-translate-y-1">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm font-bold text-slate-700 tracking-wider uppercase">
                    {section.title}
                  </h3>
                  <div className="w-2 h-2 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full group-hover:scale-150 transition-transform duration-300"></div>
                </div>
                <div className="space-y-2">
                  {section.items.map((item, itemIndex) => (
                    <Button
                      key={itemIndex}
                      variant="ghost"
                      className="w-full justify-start p-3 h-auto text-left hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 group/item"
                    >
                      <item.icon className="h-5 w-5 mr-3 text-slate-500 group-hover/item:text-blue-600 transition-colors" />
                      <div className="flex-1">
                        <div className="font-medium text-slate-800 group-hover/item:text-blue-900">{item.name}</div>
                        <div className="text-xs text-slate-500 mt-1">{item.description}</div>
                      </div>
                    </Button>
                  ))}
                </div>
              </Card>
            ))}
          </div>

          {/* System Status Banner */}
          <div className="mt-10">
            <Card className="p-6 bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 text-white border-0 shadow-xl">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-sm">
                    <CheckCircleIcon className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold">System Status: All Services Operational</h3>
                    <p className="text-emerald-100 text-sm">Last updated: {currentDateTime.toLocaleTimeString()}</p>
                  </div>
                </div>
                <div className="hidden md:flex items-center space-x-6 text-emerald-100 text-sm">
                  <div>
                    <span className="block font-medium">Uptime</span>
                    <span>99.9%</span>
                  </div>
                  <div>
                    <span className="block font-medium">Performance</span>
                    <span>Optimal</span>
                  </div>
                  <div>
                    <span className="block font-medium">Time Zone</span>
                    <span>Asia/Kolkata</span>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>

      {/* Floating CL AI Assistant */}
      <button
        onClick={() => setIsAIOpen(true)}
        className="fixed bottom-6 right-6 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700 text-white p-4 rounded-full shadow-2xl transform hover:scale-110 transition-all duration-300 z-50"
        title="Activate CL AI"
      >
        <SparklesIcon className="h-6 w-6" />
      </button>

      {/* CL AI Assistant Modal */}
      <CLAIAssistant 
        isOpen={isAIOpen} 
        onClose={() => setIsAIOpen(false)} 
      />
    </div>
  )
}