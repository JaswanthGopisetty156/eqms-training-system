'use client'

import { useRouter } from 'next/navigation'

export default function TrainingDashboard() {
  const router = useRouter()

  const trainingModules = [
    {
      id: 'folders',
      title: 'Training Folders',
      description: 'Organize and manage training content in structured folders',
      icon: '📁',
      color: 'from-blue-600 to-blue-800',
      borderColor: 'border-blue-500/30',
      hoverColor: 'hover:border-blue-400',
      stats: '156 Folders',
      route: '/dashboard/training/folders'
    },
    {
      id: 'courses',
      title: 'Courses',
      description: 'Create, manage and track training courses and curricula',
      icon: '🎓',
      color: 'from-emerald-600 to-emerald-800',
      borderColor: 'border-emerald-500/30',
      hoverColor: 'hover:border-emerald-400',
      stats: '89 Courses',
      route: '/dashboard/training/courses'
    },
    {
      id: 'job-codes',
      title: 'Job Codes',
      description: 'Define job roles and required competency frameworks',
      icon: '💼',
      color: 'from-purple-600 to-purple-800',
      borderColor: 'border-purple-500/30',
      hoverColor: 'hover:border-purple-400',
      stats: '45 Job Codes',
      route: '/dashboard/training/job-codes'
    },
    {
      id: 'analytics',
      title: 'Analytics',
      description: 'Training metrics, reports and performance analytics',
      icon: '📊',
      color: 'from-orange-600 to-orange-800',
      borderColor: 'border-orange-500/30',
      hoverColor: 'hover:border-orange-400',
      stats: '12 Reports',
      route: '/dashboard/training/analytics'
    },
    {
      id: 'exams',
      title: 'Exams',
      description: 'Assessment creation, management and grading system',
      icon: '📝',
      color: 'from-red-600 to-red-800',
      borderColor: 'border-red-500/30',
      hoverColor: 'hover:border-red-400',
      stats: '78 Exams',
      route: '/dashboard/training/exams'
    },
    {
      id: 'trainees',
      title: 'Trainees',
      description: 'Employee profiles, training history and progress tracking',
      icon: '👥',
      color: 'from-cyan-600 to-cyan-800',
      borderColor: 'border-cyan-500/30',
      hoverColor: 'hover:border-cyan-400',
      stats: '342 Trainees',
      route: '/dashboard/training/trainees'
    },
    {
      id: 'classes',
      title: 'Classes',
      description: 'Schedule and manage training sessions and workshops',
      icon: '🏫',
      color: 'from-indigo-600 to-indigo-800',
      borderColor: 'border-indigo-500/30',
      hoverColor: 'hover:border-indigo-400',
      stats: '23 Classes',
      route: '/dashboard/training/classes'
    },
    {
      id: 'trainers',
      title: 'Trainers',
      description: 'Instructor management and qualification tracking',
      icon: '👨‍🏫',
      color: 'from-pink-600 to-pink-800',
      borderColor: 'border-pink-500/30',
      hoverColor: 'hover:border-pink-400',
      stats: '18 Trainers',
      route: '/dashboard/training/trainers'
    },
    {
      id: 'settings',
      title: 'Settings',
      description: 'Training system configuration and preferences',
      icon: '⚙️',
      color: 'from-gray-600 to-gray-800',
      borderColor: 'border-gray-500/30',
      hoverColor: 'hover:border-gray-400',
      stats: 'Configure',
      route: '/dashboard/training/settings'
    }
  ]

  const quickActions = [
    { title: 'New Course', icon: '➕', action: () => router.push('/dashboard/training/courses?action=new') },
    { title: 'Schedule Class', icon: '📅', action: () => router.push('/dashboard/training/classes?action=schedule') },
    { title: 'Create Exam', icon: '📋', action: () => router.push('/dashboard/training/exams?action=new') },
    { title: 'Add Trainee', icon: '👤', action: () => router.push('/dashboard/training/trainees?action=add') }
  ]

  const recentActivity = [
    { type: 'course', title: 'Quality Management Basics', action: 'completed', user: 'John Smith', time: '2 hours ago', color: 'text-green-400' },
    { type: 'exam', title: 'GMP Fundamentals', action: 'scheduled', user: 'Training Dept', time: '4 hours ago', color: 'text-blue-400' },
    { type: 'class', title: 'ISO 9001 Workshop', action: 'started', user: 'Sarah Johnson', time: '6 hours ago', color: 'text-yellow-400' },
    { type: 'trainee', title: 'Michael Brown', action: 'enrolled', user: 'HR Dept', time: '1 day ago', color: 'text-purple-400' }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-indigo-900">
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-cyan-500/5 rounded-full blur-2xl animate-pulse delay-500"></div>
      </div>

      <div className="relative z-10 p-6">
        {/* Header Section */}
        <div className="mb-8">
          <div className="bg-slate-800/70 backdrop-blur-md rounded-2xl p-6 border border-slate-700/50 shadow-2xl">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
              <div className="mb-4 lg:mb-0">
                <h1 className="text-4xl font-bold text-white mb-2">
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">
                    Training Command Center
                  </span>
                </h1>
                <p className="text-slate-300 text-lg">Comprehensive Learning Management & Competency Tracking System</p>
                <div className="flex items-center space-x-6 mt-3 text-sm">
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                    <span className="text-green-400">System Active</span>
                  </div>
                  <div className="text-slate-400">
                    <span className="text-indigo-400">Last Sync:</span> {new Date().toLocaleTimeString()}
                  </div>
                </div>
              </div>
              
              <div className="flex flex-col space-y-3">
                <div className="text-right text-slate-300">
                  <div className="text-sm">Training Status</div>
                  <div className="text-2xl font-bold text-indigo-400">Active</div>
                </div>
                <div className="flex space-x-2">
                  {quickActions.map((action, index) => (
                    <button
                      key={index}
                      onClick={action.action}
                      className="p-2 bg-indigo-600/20 hover:bg-indigo-500/30 border border-indigo-500/30 rounded-lg transition-all duration-200 text-indigo-300 hover:text-indigo-200"
                      title={action.title}
                    >
                      <span className="text-lg">{action.icon}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-slate-800/70 backdrop-blur-md rounded-xl p-4 border border-blue-500/30">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm">Active Trainees</p>
                <p className="text-2xl font-bold text-blue-400">342</p>
              </div>
              <div className="text-3xl">👥</div>
            </div>
            <div className="mt-2 text-xs text-blue-300">↗ +12 this week</div>
          </div>
          
          <div className="bg-slate-800/70 backdrop-blur-md rounded-xl p-4 border border-emerald-500/30">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm">Completed Courses</p>
                <p className="text-2xl font-bold text-emerald-400">1,247</p>
              </div>
              <div className="text-3xl">✅</div>
            </div>
            <div className="mt-2 text-xs text-emerald-300">↗ +89 this month</div>
          </div>
          
          <div className="bg-slate-800/70 backdrop-blur-md rounded-xl p-4 border border-purple-500/30">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm">Pending Exams</p>
                <p className="text-2xl font-bold text-purple-400">23</p>
              </div>
              <div className="text-3xl">📝</div>
            </div>
            <div className="mt-2 text-xs text-purple-300">⚠ Due this week</div>
          </div>
          
          <div className="bg-slate-800/70 backdrop-blur-md rounded-xl p-4 border border-orange-500/30">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm">Compliance Rate</p>
                <p className="text-2xl font-bold text-orange-400">94.2%</p>
              </div>
              <div className="text-3xl">📊</div>
            </div>
            <div className="mt-2 text-xs text-orange-300">🎯 Target: 95%</div>
          </div>
        </div>

        {/* Training Modules Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {trainingModules.map((module) => (
            <div
              key={module.id}
              onClick={() => router.push(module.route)}
              className={`group relative bg-slate-800/70 backdrop-blur-md rounded-xl p-6 border ${module.borderColor} ${module.hoverColor} cursor-pointer transition-all duration-300 transform hover:scale-[1.02] hover:shadow-xl`}
            >
              {/* Hover Effect */}
              <div className={`absolute inset-0 bg-gradient-to-r ${module.color} opacity-0 group-hover:opacity-10 rounded-xl transition-opacity duration-300`}></div>
              
              {/* Scanning Line */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
              
              <div className="relative z-10">
                <div className="flex items-start justify-between mb-4">
                  <div className="text-4xl">{module.icon}</div>
                  <div className={`text-sm px-2 py-1 rounded-full bg-gradient-to-r ${module.color} text-white/90`}>
                    {module.stats}
                  </div>
                </div>
                
                <h3 className="text-xl font-semibold text-white mb-2">{module.title}</h3>
                <p className="text-slate-300 text-sm mb-4 leading-relaxed">{module.description}</p>
                
                <div className="flex items-center justify-between">
                  <div className={`text-sm text-transparent bg-clip-text bg-gradient-to-r ${module.color} font-medium`}>
                    Access Module →
                  </div>
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                    <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
                      <span className="text-white text-sm">→</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Recent Activity */}
        <div className="bg-slate-800/70 backdrop-blur-md rounded-2xl p-6 border border-slate-700/50">
          <h2 className="text-2xl font-bold text-white mb-6 flex items-center">
            <span className="text-3xl mr-3">⚡</span>
            Recent Training Activity
          </h2>
          <div className="space-y-4">
            {recentActivity.map((activity, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-4 bg-slate-700/50 rounded-lg border border-slate-600/30 hover:border-slate-500/50 transition-colors duration-200"
              >
                <div className="flex items-center space-x-4">
                  <div className={`w-3 h-3 ${activity.color} rounded-full animate-pulse`}></div>
                  <div>
                    <div className="text-white font-medium">{activity.title}</div>
                    <div className="text-slate-400 text-sm">
                      {activity.action} by {activity.user}
                    </div>
                  </div>
                </div>
                <div className="text-slate-500 text-sm">{activity.time}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}