'use client'

import { useState } from 'react'
import { 
  AcademicCapIcon,
  DocumentTextIcon,
  UserGroupIcon,
  ChartBarIcon,
  ClipboardDocumentListIcon,
  MagnifyingGlassIcon,
  PlusIcon,
  EyeIcon,
  PencilIcon,
  CalendarIcon
} from '@heroicons/react/24/outline'
import { useAuth } from '@/contexts/AuthContext'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import PageHeader from '@/components/PageHeader'

export default function TrainerDashboardPage() {
  const { user, logout } = useAuth()
  const [currentDateTime] = useState(new Date())

  const trainingStats = [
    { label: 'My Courses', value: '12', icon: AcademicCapIcon, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'Active Trainees', value: '156', icon: UserGroupIcon, color: 'text-green-600', bg: 'bg-green-50' },
    { label: 'Pending Reviews', value: '8', icon: ClipboardDocumentListIcon, color: 'text-orange-600', bg: 'bg-orange-50' },
    { label: 'This Month Classes', value: '24', icon: CalendarIcon, color: 'text-purple-600', bg: 'bg-purple-50' }
  ]

  const courseManagement = [
    {
      title: 'COURSE MANAGEMENT',
      description: 'Create, edit, and manage training courses',
      items: [
        { name: 'Create New Course', icon: PlusIcon, description: 'Design new training programs', action: 'create', permission: 'write' },
        { name: 'Edit My Courses', icon: PencilIcon, description: 'Modify existing courses', action: 'edit', permission: 'edit' },
        { name: 'View All Courses', icon: EyeIcon, description: 'Browse course catalog', action: 'view', permission: 'read' },
        { name: 'Course Analytics', icon: ChartBarIcon, description: 'Track course performance', action: 'analytics', permission: 'read' }
      ]
    },
    {
      title: 'TRAINING DELIVERY',
      description: 'Manage training sessions and delivery',
      items: [
        { name: 'Schedule Classes', icon: CalendarIcon, description: 'Plan training sessions', action: 'schedule', permission: 'write' },
        { name: 'Manage Trainees', icon: UserGroupIcon, description: 'View and manage participants', action: 'trainees', permission: 'edit' },
        { name: 'View Progress', icon: ChartBarIcon, description: 'Monitor trainee progress', action: 'progress', permission: 'read' },
        { name: 'Generate Reports', icon: DocumentTextIcon, description: 'Create training reports', action: 'reports', permission: 'read' }
      ]
    },
    {
      title: 'CONTENT MANAGEMENT',
      description: 'Manage training materials and resources',
      items: [
        { name: 'Upload Materials', icon: PlusIcon, description: 'Add training resources', action: 'upload', permission: 'write' },
        { name: 'Edit Materials', icon: PencilIcon, description: 'Modify training content', action: 'editContent', permission: 'edit' },
        { name: 'Browse Library', icon: EyeIcon, description: 'Access material library', action: 'library', permission: 'read' },
        { name: 'Search Content', icon: MagnifyingGlassIcon, description: 'Find specific materials', action: 'search', permission: 'read' }
      ]
    },
    {
      title: 'ASSESSMENT TOOLS',
      description: 'Create and manage assessments',
      items: [
        { name: 'Create Exams', icon: PlusIcon, description: 'Design assessments', action: 'createExam', permission: 'write' },
        { name: 'Review Submissions', icon: ClipboardDocumentListIcon, description: 'Grade trainee work', action: 'review', permission: 'edit' },
        { name: 'View Results', icon: ChartBarIcon, description: 'Analyze exam results', action: 'results', permission: 'read' },
        { name: 'Export Grades', icon: DocumentTextIcon, description: 'Export grade reports', action: 'export', permission: 'read' }
      ]
    }
  ]

  const recentActivity = [
    { type: 'Course', title: 'Safety Protocols Updated', time: '2 hours ago', status: 'completed' },
    { type: 'Assessment', title: 'Quiz 3 - Emergency Procedures', time: '4 hours ago', status: 'pending' },
    { type: 'Class', title: 'Advanced Safety Training', time: '1 day ago', status: 'scheduled' },
    { type: 'Report', title: 'Monthly Training Summary', time: '2 days ago', status: 'completed' }
  ]

  const upcomingClasses = [
    { title: 'Fire Safety Training', date: 'Today', time: '2:00 PM', trainees: 15, room: 'Room A-101' },
    { title: 'First Aid Certification', date: 'Tomorrow', time: '10:00 AM', trainees: 12, room: 'Room B-205' },
    { title: 'Equipment Handling', date: 'Sep 20', time: '9:00 AM', trainees: 20, room: 'Workshop 1' }
  ]

  const getPermissionBadge = (permission: string) => {
    const colors = {
      read: 'bg-blue-100 text-blue-800',
      write: 'bg-green-100 text-green-800', 
      edit: 'bg-orange-100 text-orange-800'
    }
    return colors[permission as keyof typeof colors] || 'bg-gray-100 text-gray-800'
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-100">
      {/* Professional Header */}
      <div className="bg-gradient-to-r from-emerald-800 via-teal-800 to-cyan-900 shadow-2xl">
        <div className="relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-transparent via-white/5 to-transparent"></div>
          
          <div className="relative flex items-center justify-between px-8 py-6 text-white">
            <div className="flex items-center space-x-6">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-xl flex items-center justify-center shadow-lg">
                  <AcademicCapIcon className="h-7 w-7 text-white" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold bg-gradient-to-r from-emerald-300 to-cyan-300 bg-clip-text text-transparent">
                    Trainer Excellence Hub
                  </h1>
                  <p className="text-emerald-200 text-sm font-medium">Advanced Training Management & Development</p>
                </div>
              </div>
            </div>
            
            <div className="flex items-center space-x-8">
              <div className="hidden md:flex items-center space-x-6">
                <div className="text-right">
                  <div className="text-emerald-300 text-sm">Session Time</div>
                  <div className="font-mono text-cyan-300 text-lg font-semibold">
                    {currentDateTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </div>
                </div>
                <div className="w-px h-8 bg-emerald-600"></div>
                <div className="text-right">
                  <div className="text-emerald-300 text-sm">Instructor</div>
                  <div className="text-white font-semibold">{user?.fullName || user?.username || 'Trainer'}</div>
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
            title="Trainer Performance Dashboard"
            description="Monitor, manage, and enhance your training programs with advanced analytics"
          />

          {/* Enhanced Statistics Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
            {trainingStats.map((stat, index) => (
              <Card key={index} className={`p-6 border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 ${stat.bg}`}>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold text-gray-600 uppercase tracking-wider">{stat.label}</p>
                    <p className={`text-4xl font-bold ${stat.color} mt-2`}>{stat.value}</p>
                    <div className="mt-3 flex items-center">
                      <div className="text-xs text-gray-500">
                        {index === 0 && "Active courses"}
                        {index === 1 && "Enrolled students"}
                        {index === 2 && "Awaiting review"}
                        {index === 3 && "This month"}
                      </div>
                    </div>
                  </div>
                  <div className={`w-16 h-16 ${stat.color} ${stat.bg} rounded-2xl flex items-center justify-center`}>
                    <stat.icon className="h-8 w-8 text-white" />
                  </div>
                </div>
              </Card>
            ))}
          </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Course Management Sections */}
          <div className="lg:col-span-2">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {courseManagement.map((section, index) => (
                <Card key={index} className="p-6">
                  <div className="mb-4">
                    <h3 className="text-lg font-semibold text-gray-900">{section.title}</h3>
                    <p className="text-sm text-gray-600">{section.description}</p>
                  </div>
                  <div className="space-y-3">
                    {section.items.map((item, itemIndex) => (
                      <Button
                        key={itemIndex}
                        variant="outline"
                        className="w-full justify-start p-3 h-auto text-left hover:bg-gray-50"
                      >
                        <item.icon className="h-5 w-5 mr-3 text-gray-500" />
                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <span className="font-medium text-gray-900">{item.name}</span>
                            <span className={`text-xs px-2 py-1 rounded-full ${getPermissionBadge(item.permission)}`}>
                              {item.permission}
                            </span>
                          </div>
                          <div className="text-xs text-gray-500 mt-1">{item.description}</div>
                        </div>
                      </Button>
                    ))}
                  </div>
                </Card>
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Upcoming Classes */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Upcoming Classes</h3>
              <div className="space-y-4">
                {upcomingClasses.map((cls, index) => (
                  <div key={index} className="p-3 bg-gray-50 rounded-lg">
                    <div className="font-medium text-gray-900">{cls.title}</div>
                    <div className="text-sm text-gray-600">
                      {cls.date} at {cls.time}
                    </div>
                    <div className="text-xs text-gray-500 mt-1">
                      {cls.trainees} trainees • {cls.room}
                    </div>
                  </div>
                ))}
              </div>
              <Button className="w-full mt-4" variant="outline">
                View All Classes
              </Button>
            </Card>

            {/* Recent Activity */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h3>
              <div className="space-y-4">
                {recentActivity.map((activity, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                    <div className="flex-1">
                      <div className="font-medium text-gray-900 text-sm">{activity.title}</div>
                      <div className="text-xs text-gray-500">{activity.type} • {activity.time}</div>
                      <div className={`text-xs mt-1 ${
                        activity.status === 'completed' ? 'text-green-600' :
                        activity.status === 'pending' ? 'text-orange-600' :
                        'text-blue-600'
                      }`}>
                        {activity.status}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>

        {/* Quick Actions */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Button className="flex flex-col items-center p-4 h-auto bg-blue-600 hover:bg-blue-700 text-white">
              <PlusIcon className="h-6 w-6 mb-2" />
              <span className="text-sm">New Course</span>
            </Button>
            <Button className="flex flex-col items-center p-4 h-auto bg-green-600 hover:bg-green-700 text-white">
              <CalendarIcon className="h-6 w-6 mb-2" />
              <span className="text-sm">Schedule Class</span>
            </Button>
            <Button className="flex flex-col items-center p-4 h-auto bg-orange-600 hover:bg-orange-700 text-white">
              <ClipboardDocumentListIcon className="h-6 w-6 mb-2" />
              <span className="text-sm">Grade Exams</span>
            </Button>
            <Button className="flex flex-col items-center p-4 h-auto bg-purple-600 hover:bg-purple-700 text-white">
              <ChartBarIcon className="h-6 w-6 mb-2" />
              <span className="text-sm">View Reports</span>
            </Button>
          </div>
        </Card>
        </div>
      </div>
    </div>
  )
}