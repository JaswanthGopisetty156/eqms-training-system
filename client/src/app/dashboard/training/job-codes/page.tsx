'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function JobCodesPage() {
  const router = useRouter()
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedDepartment, setSelectedDepartment] = useState('all')

  const jobCodes = [
    {
      id: 1,
      code: 'QA-001',
      title: 'Quality Assurance Specialist',
      department: 'Quality Assurance',
      level: 'Mid-Level',
      requiredTraining: 8,
      completedTraining: 6,
      competencies: ['GMP', 'Quality Systems', 'Documentation'],
      employees: 12,
      description: 'Responsible for quality control and assurance processes'
    },
    {
      id: 2,
      code: 'PROD-003',
      title: 'Production Supervisor',
      department: 'Production',
      level: 'Senior',
      requiredTraining: 6,
      completedTraining: 5,
      competencies: ['Manufacturing', 'Team Leadership', 'Safety'],
      employees: 8,
      description: 'Oversees production operations and team management'
    },
    {
      id: 3,
      code: 'RD-002',
      title: 'Research Scientist',
      department: 'R&D',
      level: 'Senior',
      requiredTraining: 10,
      completedTraining: 9,
      competencies: ['Research Methods', 'Data Analysis', 'Innovation'],
      employees: 15,
      description: 'Conducts research and development activities'
    }
  ]

  const departments = [
    { id: 'all', name: 'All Departments' },
    { id: 'Quality Assurance', name: 'Quality Assurance' },
    { id: 'Production', name: 'Production' },
    { id: 'R&D', name: 'R&D' }
  ]

  const filteredJobCodes = jobCodes.filter(job => {
    const matchesSearch = job.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         job.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesDepartment = selectedDepartment === 'all' || job.department === selectedDepartment
    return matchesSearch && matchesDepartment
  })

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900/20 to-slate-800">
      {/* Background Effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 right-1/4 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/3 left-1/3 w-72 h-72 bg-indigo-500/5 rounded-full blur-2xl animate-pulse delay-1000"></div>
      </div>

      <div className="relative z-10 p-6">
        {/* Header */}
        <div className="mb-8">
          <div className="bg-slate-800/70 backdrop-blur-md rounded-2xl p-6 border border-purple-500/30">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
              <div>
                <button
                  onClick={() => router.back()}
                  className="text-purple-400 hover:text-purple-300 mb-3 flex items-center space-x-2"
                >
                  <span>←</span> <span>Back to Training</span>
                </button>
                <h1 className="text-4xl font-bold text-white mb-2">
                  <span className="text-purple-400">💼</span> Job Code Management
                </h1>
                <p className="text-slate-300">Define roles and competency requirements</p>
              </div>
              <button className="mt-4 lg:mt-0 px-6 py-3 bg-gradient-to-r from-purple-600 to-purple-700 text-white rounded-xl hover:from-purple-500 hover:to-purple-600 transition-all duration-200 font-medium">
                + Create Job Code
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
                placeholder="Search job codes, titles, or descriptions..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-4 py-3 pl-12 bg-slate-800/70 border border-slate-600/50 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent"
              />
              <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400">🔍</span>
            </div>
          </div>
          
          <div>
            <select
              value={selectedDepartment}
              onChange={(e) => setSelectedDepartment(e.target.value)}
              className="w-full px-4 py-3 bg-slate-800/70 border border-slate-600/50 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent"
            >
              {departments.map((dept) => (
                <option key={dept.id} value={dept.id}>
                  {dept.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Job Codes Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredJobCodes.map((job) => (
            <div
              key={job.id}
              className="group bg-slate-800/70 backdrop-blur-md rounded-xl p-6 border border-purple-500/20 hover:border-purple-400/40 transition-all duration-300 transform hover:scale-[1.02]"
            >
              {/* Job Header */}
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="flex items-center space-x-3 mb-2">
                    <span className="px-3 py-1 bg-purple-600/20 text-purple-400 text-sm rounded-full font-medium">
                      {job.code}
                    </span>
                    <span className={`px-2 py-1 text-xs rounded-full ${
                      job.level === 'Senior' ? 'bg-red-500/20 text-red-400' :
                      job.level === 'Mid-Level' ? 'bg-yellow-500/20 text-yellow-400' :
                      'bg-green-500/20 text-green-400'
                    }`}>
                      {job.level}
                    </span>
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-1">{job.title}</h3>
                  <p className="text-purple-400 text-sm">{job.department}</p>
                </div>
                <div className="text-right">
                  <div className="text-purple-400 font-semibold">{job.employees}</div>
                  <div className="text-slate-400 text-xs">employees</div>
                </div>
              </div>

              {/* Description */}
              <p className="text-slate-300 text-sm mb-4 leading-relaxed">{job.description}</p>

              {/* Training Progress */}
              <div className="mb-4">
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-slate-400">Training Progress</span>
                  <span className="text-purple-400">{job.completedTraining}/{job.requiredTraining}</span>
                </div>
                <div className="w-full bg-slate-700 rounded-full h-2">
                  <div
                    className="bg-gradient-to-r from-purple-500 to-purple-600 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${(job.completedTraining / job.requiredTraining) * 100}%` }}
                  ></div>
                </div>
              </div>

              {/* Competencies */}
              <div className="mb-4">
                <div className="text-sm text-slate-400 mb-2">Required Competencies:</div>
                <div className="flex flex-wrap gap-1">
                  {job.competencies.map((competency, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-purple-600/20 text-purple-400 text-xs rounded-full"
                    >
                      {competency}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex space-x-2">
                <button className="flex-1 px-4 py-2 bg-purple-600/20 hover:bg-purple-600/30 text-purple-400 rounded-lg transition-colors duration-200 text-sm">
                  View Details
                </button>
                <button className="px-4 py-2 bg-slate-700/50 hover:bg-slate-600/50 text-slate-300 rounded-lg transition-colors duration-200 text-sm">
                  Edit
                </button>
                <button className="px-4 py-2 bg-slate-700/50 hover:bg-slate-600/50 text-slate-300 rounded-lg transition-colors duration-200 text-sm">
                  Assign
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredJobCodes.length === 0 && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">💼</div>
            <h3 className="text-xl text-white mb-2">No job codes found</h3>
            <p className="text-slate-400 mb-6">Try adjusting your search or filters</p>
            <button className="px-6 py-3 bg-gradient-to-r from-purple-600 to-purple-700 text-white rounded-xl hover:from-purple-500 hover:to-purple-600 transition-all duration-200">
              Create First Job Code
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
