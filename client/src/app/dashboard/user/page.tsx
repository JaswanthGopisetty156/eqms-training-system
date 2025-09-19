'use client'

import { useState } from 'react'
import { 
  AcademicCapIcon,
  ClockIcon,
  CheckCircleIcon,
  PlayIcon,
  EyeIcon,
  CalendarIcon,
  StarIcon,
  TrophyIcon,
  BookOpenIcon
} from '@heroicons/react/24/outline'
import { useAuth } from '@/contexts/AuthContext'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import PageHeader from '@/components/PageHeader'

export default function UserDashboardPage() {
  const { user, logout } = useAuth()
  const [currentDateTime] = useState(new Date())

  const learningStats = [
    { label: 'Enrolled Courses', value: '8', icon: AcademicCapIcon, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'Completed', value: '5', icon: CheckCircleIcon, color: 'text-green-600', bg: 'bg-green-50' },
    { label: 'In Progress', value: '2', icon: ClockIcon, color: 'text-orange-600', bg: 'bg-orange-50' },
    { label: 'Certificates', value: '3', icon: TrophyIcon, color: 'text-purple-600', bg: 'bg-purple-50' }
  ]

  const myCourses = [
    {
      title: 'Workplace Safety Fundamentals',
      description: 'Essential safety protocols and procedures for all employees',
      progress: 100,
      status: 'completed',
      duration: '2 hours',
      instructor: 'Sarah Johnson',
      completedDate: '2025-09-15',
      certificate: true,
      modules: 8,
      completedModules: 8
    },
    {
      title: 'Fire Safety and Emergency Procedures',
      description: 'Comprehensive fire safety training and emergency response',
      progress: 75,
      status: 'in-progress',
      duration: '1.5 hours',
      instructor: 'Mike Chen',
      dueDate: '2025-09-25',
      certificate: false,
      modules: 6,
      completedModules: 4
    },
    {
      title: 'First Aid Certification',
      description: 'Basic first aid techniques and emergency medical response',
      progress: 0,
      status: 'not-started',
      duration: '3 hours',
      instructor: 'Dr. Emily Rodriguez',
      dueDate: '2025-10-01',
      certificate: true,
      modules: 10,
      completedModules: 0
    },
    {
      title: 'Equipment Handling Guidelines',
      description: 'Safe operation and maintenance of workplace equipment',
      progress: 100,
      status: 'completed',
      duration: '1 hour',
      instructor: 'James Wilson',
      completedDate: '2025-09-10',
      certificate: true,
      modules: 4,
      completedModules: 4
    }
  ]

  const upcomingDeadlines = [
    { course: 'Fire Safety Training', dueDate: '2025-09-25', daysLeft: 7, priority: 'medium' },
    { course: 'First Aid Certification', dueDate: '2025-10-01', daysLeft: 13, priority: 'low' },
    { course: 'Data Privacy Workshop', dueDate: '2025-09-22', daysLeft: 4, priority: 'high' }
  ]

  const recentAchievements = [
    { title: 'Workplace Safety Certificate', date: '2025-09-15', type: 'certificate' },
    { title: 'Equipment Handling Badge', date: '2025-09-10', type: 'badge' },
    { title: 'Perfect Attendance', date: '2025-09-01', type: 'achievement' }
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'text-green-600 bg-green-100'
      case 'in-progress': return 'text-orange-600 bg-orange-100'
      case 'not-started': return 'text-gray-600 bg-gray-100'
      default: return 'text-gray-600 bg-gray-100'
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'text-red-600 bg-red-100'
      case 'medium': return 'text-orange-600 bg-orange-100'
      case 'low': return 'text-blue-600 bg-blue-100'
      default: return 'text-gray-600 bg-gray-100'
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-50 via-purple-50 to-indigo-100">
      {/* Premium Header */}
      <div className="bg-gradient-to-r from-violet-800 via-purple-800 to-indigo-900 shadow-2xl">
        <div className="relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-transparent via-white/5 to-transparent"></div>
          
          <div className="relative flex items-center justify-between px-8 py-6 text-white">
            <div className="flex items-center space-x-6">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gradient-to-br from-violet-400 to-purple-500 rounded-xl flex items-center justify-center shadow-lg">
                  <BookOpenIcon className="h-7 w-7 text-white" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold bg-gradient-to-r from-violet-300 to-indigo-300 bg-clip-text text-transparent">
                    Learning Excellence Portal
                  </h1>
                  <p className="text-violet-200 text-sm font-medium">Personal Development & Skill Enhancement</p>
                </div>
              </div>
            </div>
            
            <div className="flex items-center space-x-8">
              <div className="hidden md:flex items-center space-x-6">
                <div className="text-right">
                  <div className="text-violet-300 text-sm">Learning Time</div>
                  <div className="font-mono text-indigo-300 text-lg font-semibold">
                    {currentDateTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </div>
                </div>
                <div className="w-px h-8 bg-violet-600"></div>
                <div className="text-right">
                  <div className="text-violet-300 text-sm">Learner</div>
                  <div className="text-white font-semibold">{user?.fullName || user?.username || 'Learner'}</div>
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
            title="Personal Learning Journey"
            description="Track your progress, explore courses, and achieve your learning goals"
          />

          {/* Premium Learning Statistics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
            {learningStats.map((stat, index) => (
              <Card key={index} className={`p-6 border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 ${stat.bg}`}>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold text-gray-600 uppercase tracking-wider">{stat.label}</p>
                    <p className={`text-4xl font-bold ${stat.color} mt-2`}>{stat.value}</p>
                    <div className="mt-3">
                      <div className="text-xs text-gray-500">
                        {index === 0 && "Available programs"}
                        {index === 1 && "Achievements unlocked"}
                        {index === 2 && "Active learning"}
                        {index === 3 && "Earned credentials"}
                      </div>
                    </div>
                  </div>
                  <div className={`w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg ${
                    index === 0 ? 'bg-gradient-to-br from-blue-500 to-cyan-600' :
                    index === 1 ? 'bg-gradient-to-br from-green-500 to-emerald-600' :
                    index === 2 ? 'bg-gradient-to-br from-orange-500 to-red-600' :
                    'bg-gradient-to-br from-purple-500 to-violet-600'
                  }`}>
                    <stat.icon className="h-8 w-8 text-white" />
                  </div>
                </div>
              </Card>
            ))}
          </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* My Courses */}
          <div className="lg:col-span-2">
            <Card className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-semibold text-gray-900">My Courses</h3>
                <div className="text-sm text-gray-500">
                  {myCourses.filter(c => c.status === 'completed').length} of {myCourses.length} completed
                </div>
              </div>
              
              <div className="space-y-6">
                {myCourses.map((course, index) => (
                  <div key={index} className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
                    {/* Course Header */}
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <h4 className="text-lg font-semibold text-gray-900 mb-2">{course.title}</h4>
                        <p className="text-gray-600 text-sm mb-3">{course.description}</p>
                        <div className="flex items-center space-x-4 text-sm text-gray-500">
                          <span>👨‍🏫 {course.instructor}</span>
                          <span>⏱️ {course.duration}</span>
                          <span>📚 {course.completedModules}/{course.modules} modules</span>
                        </div>
                      </div>
                      <div className="ml-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(course.status)}`}>
                          {course.status.replace('-', ' ')}
                        </span>
                      </div>
                    </div>

                    {/* Progress Bar */}
                    <div className="mb-4">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-700">Progress</span>
                        <span className="text-sm text-gray-600">{course.progress}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full ${
                            course.progress === 100 ? 'bg-green-500' : 'bg-blue-500'
                          }`}
                          style={{ width: `${course.progress}%` }}
                        ></div>
                      </div>
                    </div>

                    {/* Course Details */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4 text-sm text-gray-600">
                        {course.status === 'completed' && (
                          <span className="flex items-center">
                            <CheckCircleIcon className="h-4 w-4 text-green-500 mr-1" />
                            Completed {course.completedDate}
                          </span>
                        )}
                        {course.status === 'in-progress' && (
                          <span className="flex items-center">
                            <ClockIcon className="h-4 w-4 text-orange-500 mr-1" />
                            Due {course.dueDate}
                          </span>
                        )}
                        {course.status === 'not-started' && (
                          <span className="flex items-center">
                            <CalendarIcon className="h-4 w-4 text-gray-500 mr-1" />
                            Due {course.dueDate}
                          </span>
                        )}
                        {course.certificate && (
                          <span className="flex items-center">
                            <TrophyIcon className="h-4 w-4 text-purple-500 mr-1" />
                            Certificate Available
                          </span>
                        )}
                      </div>
                      
                      <div className="flex space-x-2">
                        {course.status === 'completed' ? (
                          <>
                            <Button size="sm" variant="outline" className="text-gray-600">
                              <EyeIcon className="h-4 w-4 mr-1" />
                              Review
                            </Button>
                            {course.certificate && (
                              <Button size="sm" className="bg-purple-600 hover:bg-purple-700 text-white">
                                <TrophyIcon className="h-4 w-4 mr-1" />
                                Certificate
                              </Button>
                            )}
                          </>
                        ) : (
                          <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white">
                            {course.status === 'in-progress' ? (
                              <>
                                <PlayIcon className="h-4 w-4 mr-1" />
                                Continue
                              </>
                            ) : (
                              <>
                                <PlayIcon className="h-4 w-4 mr-1" />
                                Start Course
                              </>
                            )}
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Upcoming Deadlines */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Upcoming Deadlines</h3>
              <div className="space-y-4">
                {upcomingDeadlines.map((deadline, index) => (
                  <div key={index} className="p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <div className="font-medium text-gray-900 text-sm">{deadline.course}</div>
                      <span className={`px-2 py-1 rounded text-xs font-medium ${getPriorityColor(deadline.priority)}`}>
                        {deadline.priority}
                      </span>
                    </div>
                    <div className="text-sm text-gray-600">
                      Due: {deadline.dueDate}
                    </div>
                    <div className="text-xs text-gray-500 mt-1">
                      {deadline.daysLeft} days remaining
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Recent Achievements */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Achievements</h3>
              <div className="space-y-4">
                {recentAchievements.map((achievement, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <div className="w-8 h-8 bg-yellow-100 rounded-full flex items-center justify-center">
                      {achievement.type === 'certificate' && <TrophyIcon className="h-4 w-4 text-yellow-600" />}
                      {achievement.type === 'badge' && <StarIcon className="h-4 w-4 text-yellow-600" />}
                      {achievement.type === 'achievement' && <CheckCircleIcon className="h-4 w-4 text-yellow-600" />}
                    </div>
                    <div className="flex-1">
                      <div className="font-medium text-gray-900 text-sm">{achievement.title}</div>
                      <div className="text-xs text-gray-500">{achievement.date}</div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Learning Progress */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Learning Progress</h3>
              <div className="space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-700">Overall Completion</span>
                    <span className="text-sm text-gray-600">62%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-green-500 h-2 rounded-full" style={{ width: '62%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-700">This Month</span>
                    <span className="text-sm text-gray-600">25 hours</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-blue-500 h-2 rounded-full" style={{ width: '80%' }}></div>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
        </div>
      </div>
    </div>
  )
}