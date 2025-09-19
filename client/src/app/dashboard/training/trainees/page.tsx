'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function TraineesPage() {
  const router = useRouter()
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedDepartment, setSelectedDepartment] = useState('all')

  const trainees = [
    {
      id: 1,
      name: 'John Smith',
      email: 'john.smith@company.com',
      department: 'Quality Assurance',
      jobCode: 'QA-001',
      enrolledCourses: 5,
      completedCourses: 4,
      pendingCourses: 1,
      averageScore: 92.5,
      lastActivity: '2025-09-15',
      status: 'active',
      compliance: 95,
      certifications: ['GMP', 'ISO 9001']
    },
    {
      id: 2,
      name: 'Sarah Johnson',
      email: 'sarah.johnson@company.com',
      department: 'Production',
      jobCode: 'PROD-003',
      enrolledCourses: 3,
      completedCourses: 2,
      pendingCourses: 1,
      averageScore: 87.3,
      lastActivity: '2025-09-14',
      status: 'active',
      compliance: 89,
      certifications: ['GMP']
    },
    {
      id: 3,
      name: 'Michael Chen',
      email: 'michael.chen@company.com',
      department: 'R&D',
      jobCode: 'RD-002',
      enrolledCourses: 7,
      completedCourses: 6,
      pendingCourses: 1,
      averageScore: 94.1,
      lastActivity: '2025-09-16',
      status: 'active',
      compliance: 98,
      certifications: ['GMP', 'ISO 9001', 'Risk Management']
    }
  ]

  const departments = [
    { id: 'all', name: 'All Departments', count: trainees.length },
    { id: 'Quality Assurance', name: 'Quality Assurance', count: 1 },
    { id: 'Production', name: 'Production', count: 1 },
    { id: 'R&D', name: 'R&D', count: 1 }
  ]

  const filteredTrainees = trainees.filter(trainee => {
    const matchesSearch = trainee.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         trainee.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         trainee.jobCode.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesDepartment = selectedDepartment === 'all' || trainee.department === selectedDepartment
    return matchesSearch && matchesDepartment
  })

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-cyan-900/20 to-slate-800">
      {/* Background Effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/3 right-1/3 w-72 h-72 bg-teal-500/5 rounded-full blur-2xl animate-pulse delay-1000"></div>
      </div>

      <div className="relative z-10 p-6">
        {/* Header */}
        <div className="mb-8">
          <div className="bg-slate-800/70 backdrop-blur-md rounded-2xl p-6 border border-cyan-500/30">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
              <div>
                <button
                  onClick={() => router.back()}
                  className="text-cyan-400 hover:text-cyan-300 mb-3 flex items-center space-x-2"
                >
                  <span>←</span> <span>Back to Training</span>
                </button>
                <h1 className="text-4xl font-bold text-white mb-2">
                  <span className="text-cyan-400">👥</span> Trainee Management
                </h1>
                <p className="text-slate-300">Monitor employee training progress and compliance</p>
              </div>
              <button className="mt-4 lg:mt-0 px-6 py-3 bg-gradient-to-r from-cyan-600 to-cyan-700 text-white rounded-xl hover:from-cyan-500 hover:to-cyan-600 transition-all duration-200 font-medium">
                + Add Trainee
              </button>
            </div>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="mb-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <div className="relative">
              <input
                type="text"
                placeholder="Search trainees by name, email, or job code..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-4 py-3 pl-12 bg-slate-800/70 border border-slate-600/50 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-transparent"
              />
              <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400">🔍</span>
            </div>
          </div>
          
          <div className="flex flex-wrap gap-2">
            {departments.map((dept) => (
              <button
                key={dept.id}
                onClick={() => setSelectedDepartment(dept.id)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  selectedDepartment === dept.id
                    ? 'bg-cyan-600 text-white'
                    : 'bg-slate-700/50 text-slate-300 hover:bg-slate-600/50'
                }`}
              >
                {dept.name}
              </button>
            ))}
          </div>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-slate-800/70 backdrop-blur-md rounded-xl p-4 border border-cyan-500/30">
            <div className="text-center">
              <div className="text-2xl font-bold text-cyan-400 mb-1">342</div>
              <div className="text-slate-400 text-sm">Total Trainees</div>
            </div>
          </div>
          <div className="bg-slate-800/70 backdrop-blur-md rounded-xl p-4 border border-green-500/30">
            <div className="text-center">
              <div className="text-2xl font-bold text-green-400 mb-1">89.7%</div>
              <div className="text-slate-400 text-sm">Avg Completion</div>
            </div>
          </div>
          <div className="bg-slate-800/70 backdrop-blur-md rounded-xl p-4 border border-orange-500/30">
            <div className="text-center">
              <div className="text-2xl font-bold text-orange-400 mb-1">23</div>
              <div className="text-slate-400 text-sm">Pending Training</div>
            </div>
          </div>
          <div className="bg-slate-800/70 backdrop-blur-md rounded-xl p-4 border border-purple-500/30">
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-400 mb-1">94.2%</div>
              <div className="text-slate-400 text-sm">Compliance Rate</div>
            </div>
          </div>
        </div>

        {/* Trainees Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredTrainees.map((trainee) => (
            <div
              key={trainee.id}
              className="group bg-slate-800/70 backdrop-blur-md rounded-xl p-6 border border-cyan-500/20 hover:border-cyan-400/40 transition-all duration-300 transform hover:scale-[1.02]"
            >
              {/* Trainee Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-cyan-600 rounded-full flex items-center justify-center text-white font-semibold">
                    {trainee.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white">{trainee.name}</h3>
                    <p className="text-slate-400 text-sm">{trainee.department}</p>
                  </div>
                </div>
                <span className={`px-2 py-1 text-xs rounded-full ${
                  trainee.status === 'active' ? 'bg-green-500/20 text-green-400' : 'bg-gray-500/20 text-gray-400'
                }`}>
                  {trainee.status}
                </span>
              </div>

              {/* Contact Info */}
              <div className="mb-4 space-y-2">
                <div className="flex items-center text-sm">
                  <span className="text-slate-400 w-20">Email:</span>
                  <span className="text-cyan-400">{trainee.email}</span>
                </div>
                <div className="flex items-center text-sm">
                  <span className="text-slate-400 w-20">Job Code:</span>
                  <span className="text-white">{trainee.jobCode}</span>
                </div>
              </div>

              {/* Training Progress */}
              <div className="mb-4">
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-slate-400">Training Progress</span>
                  <span className="text-cyan-400">{trainee.completedCourses}/{trainee.enrolledCourses}</span>
                </div>
                <div className="w-full bg-slate-700 rounded-full h-2 mb-2">
                  <div
                    className="bg-gradient-to-r from-cyan-500 to-cyan-600 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${(trainee.completedCourses / trainee.enrolledCourses) * 100}%` }}
                  ></div>
                </div>
                <div className="flex justify-between text-xs text-slate-500">
                  <span>Avg Score: {trainee.averageScore}%</span>
                  <span>Compliance: {trainee.compliance}%</span>
                </div>
              </div>

              {/* Certifications */}
              <div className="mb-4">
                <div className="text-sm text-slate-400 mb-2">Certifications:</div>
                <div className="flex flex-wrap gap-1">
                  {trainee.certifications.map((cert, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-cyan-600/20 text-cyan-400 text-xs rounded-full"
                    >
                      {cert}
                    </span>
                  ))}
                </div>
              </div>

              {/* Last Activity */}
              <div className="mb-4 text-sm">
                <span className="text-slate-400">Last Activity: </span>
                <span className="text-white">{trainee.lastActivity}</span>
              </div>

              {/* Action Buttons */}
              <div className="flex space-x-2">
                <button className="flex-1 px-4 py-2 bg-cyan-600/20 hover:bg-cyan-600/30 text-cyan-400 rounded-lg transition-colors duration-200 text-sm">
                  View Profile
                </button>
                <button className="px-4 py-2 bg-slate-700/50 hover:bg-slate-600/50 text-slate-300 rounded-lg transition-colors duration-200 text-sm">
                  Assign
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredTrainees.length === 0 && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">👥</div>
            <h3 className="text-xl text-white mb-2">No trainees found</h3>
            <p className="text-slate-400 mb-6">Try adjusting your search or filters</p>
            <button className="px-6 py-3 bg-gradient-to-r from-cyan-600 to-cyan-700 text-white rounded-xl hover:from-cyan-500 hover:to-cyan-600 transition-all duration-200">
              Add First Trainee
            </button>
          </div>
        )}
      </div>
    </div>
  )
}