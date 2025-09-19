'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function ClassesPage() {
  const router = useRouter()
  const [viewMode, setViewMode] = useState('grid')

  const classes = [
    {
      id: 1,
      title: 'Quality Management Workshop',
      instructor: 'Dr. Sarah Wilson',
      course: 'Quality Management Fundamentals',
      schedule: {
        date: '2025-09-20',
        time: '09:00 - 12:00',
        duration: '3 hours'
      },
      location: 'Training Room A',
      capacity: 25,
      enrolled: 18,
      status: 'scheduled',
      type: 'workshop',
      level: 'beginner',
      description: 'Interactive workshop covering core quality management principles'
    },
    {
      id: 2,
      title: 'GMP Practical Session',
      instructor: 'Michael Chen',
      course: 'Good Manufacturing Practices',
      schedule: {
        date: '2025-09-22',
        time: '14:00 - 17:00',
        duration: '3 hours'
      },
      location: 'Lab B',
      capacity: 15,
      enrolled: 12,
      status: 'active',
      type: 'practical',
      level: 'intermediate',
      description: 'Hands-on GMP procedures and compliance demonstration'
    },
    {
      id: 3,
      title: 'Risk Assessment Seminar',
      instructor: 'Jennifer Roberts',
      course: 'Risk Management',
      schedule: {
        date: '2025-09-25',
        time: '10:00 - 16:00',
        duration: '6 hours'
      },
      location: 'Conference Hall',
      capacity: 30,
      enrolled: 8,
      status: 'open',
      type: 'seminar',
      level: 'advanced',
      description: 'Comprehensive risk identification and mitigation strategies'
    }
  ]

  const upcomingClasses = classes.filter(cls => 
    new Date(cls.schedule.date) >= new Date()
  ).sort((a, b) => new Date(a.schedule.date).getTime() - new Date(b.schedule.date).getTime())

  const classTypes = [
    { id: 'workshop', name: 'Workshop', icon: '🛠️', color: 'bg-blue-500' },
    { id: 'seminar', name: 'Seminar', icon: '🎤', color: 'bg-purple-500' },
    { id: 'practical', name: 'Practical', icon: '🔬', color: 'bg-green-500' },
    { id: 'lecture', name: 'Lecture', icon: '📚', color: 'bg-orange-500' }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-900/20 to-slate-800">
      {/* Background Effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/3 right-1/4 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 left-1/3 w-72 h-72 bg-blue-500/5 rounded-full blur-2xl animate-pulse delay-1000"></div>
      </div>

      <div className="relative z-10 p-6">
        {/* Header */}
        <div className="mb-8">
          <div className="bg-slate-800/70 backdrop-blur-md rounded-2xl p-6 border border-indigo-500/30">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
              <div>
                <button
                  onClick={() => router.back()}
                  className="text-indigo-400 hover:text-indigo-300 mb-3 flex items-center space-x-2"
                >
                  <span>←</span> <span>Back to Training</span>
                </button>
                <h1 className="text-4xl font-bold text-white mb-2">
                  <span className="text-indigo-400">🏫</span> Class Management
                </h1>
                <p className="text-slate-300">Schedule and manage training sessions</p>
              </div>
              <div className="mt-4 lg:mt-0 flex space-x-3">
                <div className="flex bg-slate-700/50 rounded-lg p-1">
                  <button
                    onClick={() => setViewMode('grid')}
                    className={`px-3 py-1 rounded text-sm ${viewMode === 'grid' ? 'bg-indigo-600 text-white' : 'text-slate-300'}`}
                  >
                    Grid
                  </button>
                  <button
                    onClick={() => setViewMode('calendar')}
                    className={`px-3 py-1 rounded text-sm ${viewMode === 'calendar' ? 'bg-indigo-600 text-white' : 'text-slate-300'}`}
                  >
                    Calendar
                  </button>
                </div>
                <button className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-indigo-700 text-white rounded-xl hover:from-indigo-500 hover:to-indigo-600 transition-all duration-200 font-medium">
                  + Schedule Class
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-slate-800/70 backdrop-blur-md rounded-xl p-4 border border-indigo-500/30">
            <div className="text-center">
              <div className="text-2xl font-bold text-indigo-400 mb-1">23</div>
              <div className="text-slate-400 text-sm">Total Classes</div>
            </div>
          </div>
          <div className="bg-slate-800/70 backdrop-blur-md rounded-xl p-4 border border-green-500/30">
            <div className="text-center">
              <div className="text-2xl font-bold text-green-400 mb-1">5</div>
              <div className="text-slate-400 text-sm">This Week</div>
            </div>
          </div>
          <div className="bg-slate-800/70 backdrop-blur-md rounded-xl p-4 border border-orange-500/30">
            <div className="text-center">
              <div className="text-2xl font-bold text-orange-400 mb-1">156</div>
              <div className="text-slate-400 text-sm">Total Attendees</div>
            </div>
          </div>
          <div className="bg-slate-800/70 backdrop-blur-md rounded-xl p-4 border border-purple-500/30">
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-400 mb-1">92%</div>
              <div className="text-slate-400 text-sm">Attendance Rate</div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Classes List */}
          <div className="lg:col-span-2 space-y-6">
            <h2 className="text-xl font-semibold text-white mb-4">Upcoming Classes</h2>
            {upcomingClasses.map((classItem) => (
              <div
                key={classItem.id}
                className="bg-slate-800/70 backdrop-blur-md rounded-xl p-6 border border-indigo-500/20 hover:border-indigo-400/40 transition-all duration-300"
              >
                {/* Class Header */}
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-2">{classItem.title}</h3>
                    <p className="text-slate-300 text-sm mb-1">{classItem.course}</p>
                    <p className="text-slate-400 text-sm">{classItem.description}</p>
                  </div>
                  <div className="flex flex-col items-end space-y-2">
                    <span className={`px-3 py-1 text-xs rounded-full ${
                      classItem.status === 'scheduled' ? 'bg-blue-500/20 text-blue-400' :
                      classItem.status === 'active' ? 'bg-green-500/20 text-green-400' :
                      'bg-orange-500/20 text-orange-400'
                    }`}>
                      {classItem.status}
                    </span>
                    <span className={`px-2 py-1 text-xs rounded ${
                      classItem.level === 'beginner' ? 'bg-green-600/20 text-green-400' :
                      classItem.level === 'intermediate' ? 'bg-yellow-600/20 text-yellow-400' :
                      'bg-red-600/20 text-red-400'
                    }`}>
                      {classItem.level}
                    </span>
                  </div>
                </div>

                {/* Schedule Info */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                  <div className="bg-slate-700/30 rounded-lg p-3">
                    <div className="text-indigo-400 font-semibold text-sm">📅 Date & Time</div>
                    <div className="text-white text-sm">{classItem.schedule.date}</div>
                    <div className="text-slate-400 text-xs">{classItem.schedule.time}</div>
                  </div>
                  <div className="bg-slate-700/30 rounded-lg p-3">
                    <div className="text-indigo-400 font-semibold text-sm">📍 Location</div>
                    <div className="text-white text-sm">{classItem.location}</div>
                    <div className="text-slate-400 text-xs">{classItem.schedule.duration}</div>
                  </div>
                  <div className="bg-slate-700/30 rounded-lg p-3">
                    <div className="text-indigo-400 font-semibold text-sm">👨‍🏫 Instructor</div>
                    <div className="text-white text-sm">{classItem.instructor}</div>
                    <div className="text-slate-400 text-xs">{classItem.type}</div>
                  </div>
                </div>

                {/* Enrollment Progress */}
                <div className="mb-4">
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-slate-400">Enrollment</span>
                    <span className="text-indigo-400">{classItem.enrolled}/{classItem.capacity}</span>
                  </div>
                  <div className="w-full bg-slate-700 rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-indigo-500 to-indigo-600 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${(classItem.enrolled / classItem.capacity) * 100}%` }}
                    ></div>
                  </div>
                  <div className="text-xs text-slate-500 mt-1">
                    {classItem.capacity - classItem.enrolled} spots available
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex space-x-3">
                  <button className="flex-1 px-4 py-2 bg-indigo-600/20 hover:bg-indigo-600/30 text-indigo-400 rounded-lg transition-colors duration-200 text-sm">
                    View Details
                  </button>
                  <button className="px-4 py-2 bg-slate-700/50 hover:bg-slate-600/50 text-slate-300 rounded-lg transition-colors duration-200 text-sm">
                    Edit
                  </button>
                  <button className="px-4 py-2 bg-slate-700/50 hover:bg-slate-600/50 text-slate-300 rounded-lg transition-colors duration-200 text-sm">
                    Attendees
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Class Types */}
            <div className="bg-slate-800/70 backdrop-blur-md rounded-xl p-6 border border-indigo-500/30">
              <h3 className="text-lg font-semibold text-white mb-4">Class Types</h3>
              <div className="space-y-3">
                {classTypes.map((type) => (
                  <button
                    key={type.id}
                    className="w-full flex items-center space-x-3 p-3 bg-slate-700/50 hover:bg-slate-600/50 rounded-lg transition-colors duration-200"
                  >
                    <span className="text-xl">{type.icon}</span>
                    <span className="text-white">{type.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-slate-800/70 backdrop-blur-md rounded-xl p-6 border border-indigo-500/30">
              <h3 className="text-lg font-semibold text-white mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <button className="w-full p-3 bg-slate-700/50 hover:bg-slate-600/50 rounded-lg transition-colors duration-200 text-left">
                  <div className="text-white font-medium">📅 View Calendar</div>
                  <div className="text-slate-400 text-sm">Full schedule view</div>
                </button>
                <button className="w-full p-3 bg-slate-700/50 hover:bg-slate-600/50 rounded-lg transition-colors duration-200 text-left">
                  <div className="text-white font-medium">📊 Attendance Report</div>
                  <div className="text-slate-400 text-sm">Generate reports</div>
                </button>
                <button className="w-full p-3 bg-slate-700/50 hover:bg-slate-600/50 rounded-lg transition-colors duration-200 text-left">
                  <div className="text-white font-medium">📧 Send Reminders</div>
                  <div className="text-slate-400 text-sm">Notify attendees</div>
                </button>
              </div>
            </div>

            {/* Today's Schedule */}
            <div className="bg-slate-800/70 backdrop-blur-md rounded-xl p-6 border border-indigo-500/30">
              <h3 className="text-lg font-semibold text-white mb-4">Today&apos;s Schedule</h3>
              <div className="space-y-3">
                <div className="p-3 bg-slate-700/30 rounded-lg">
                  <div className="text-white font-medium text-sm">No classes today</div>
                  <div className="text-slate-400 text-xs">Next class: Tomorrow 9:00 AM</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}