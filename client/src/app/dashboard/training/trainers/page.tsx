'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function TrainersPage() {
  const router = useRouter()
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedSpecialty, setSelectedSpecialty] = useState('all')

  const trainers = [
    {
      id: 1,
      name: 'Dr. Sarah Wilson',
      email: 'sarah.wilson@company.com',
      title: 'Senior Quality Manager',
      specialty: 'Quality Management',
      experience: '12 years',
      certifications: ['ASQ CQE', 'ISO 9001 Lead Auditor', 'Six Sigma Black Belt'],
      coursesTeaching: 8,
      totalStudents: 156,
      rating: 4.9,
      status: 'active',
      avatar: 'SW',
      bio: 'Expert in quality management systems with extensive pharmaceutical industry experience',
      upcomingClasses: 3,
      completedSessions: 47
    },
    {
      id: 2,
      name: 'Michael Chen',
      email: 'michael.chen@company.com',
      title: 'GMP Specialist',
      specialty: 'Compliance',
      experience: '8 years',
      certifications: ['GMP Professional', 'Regulatory Affairs Certified'],
      coursesTeaching: 5,
      totalStudents: 89,
      rating: 4.8,
      status: 'active',
      avatar: 'MC',
      bio: 'Specialized in Good Manufacturing Practices and regulatory compliance',
      upcomingClasses: 2,
      completedSessions: 31
    },
    {
      id: 3,
      name: 'Jennifer Roberts',
      email: 'jennifer.roberts@company.com',
      title: 'Risk Management Consultant',
      specialty: 'Risk Management',
      experience: '10 years',
      certifications: ['PMP', 'Risk Management Professional', 'ISO 31000'],
      coursesTeaching: 4,
      totalStudents: 67,
      rating: 4.7,
      status: 'on-leave',
      avatar: 'JR',
      bio: 'Strategic risk assessment and mitigation expert with global project experience',
      upcomingClasses: 0,
      completedSessions: 28
    }
  ]

  const specialties = [
    { id: 'all', name: 'All Specialties', count: trainers.length },
    { id: 'Quality Management', name: 'Quality Management', count: 1 },
    { id: 'Compliance', name: 'Compliance', count: 1 },
    { id: 'Risk Management', name: 'Risk Management', count: 1 }
  ]

  const filteredTrainers = trainers.filter(trainer => {
    const matchesSearch = trainer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         trainer.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         trainer.specialty.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesSpecialty = selectedSpecialty === 'all' || trainer.specialty === selectedSpecialty
    return matchesSearch && matchesSpecialty
  })

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-pink-900/20 to-slate-800">
      {/* Background Effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 right-1/4 w-80 h-80 bg-pink-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/3 left-1/3 w-72 h-72 bg-rose-500/5 rounded-full blur-2xl animate-pulse delay-1000"></div>
      </div>

      <div className="relative z-10 p-6">
        {/* Header */}
        <div className="mb-8">
          <div className="bg-slate-800/70 backdrop-blur-md rounded-2xl p-6 border border-pink-500/30">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
              <div>
                <button
                  onClick={() => router.back()}
                  className="text-pink-400 hover:text-pink-300 mb-3 flex items-center space-x-2"
                >
                  <span>←</span> <span>Back to Training</span>
                </button>
                <h1 className="text-4xl font-bold text-white mb-2">
                  <span className="text-pink-400">👨‍🏫</span> Trainer Management
                </h1>
                <p className="text-slate-300">Manage instructors and training expertise</p>
              </div>
              <button className="mt-4 lg:mt-0 px-6 py-3 bg-gradient-to-r from-pink-600 to-pink-700 text-white rounded-xl hover:from-pink-500 hover:to-pink-600 transition-all duration-200 font-medium">
                + Add Trainer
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
                placeholder="Search trainers by name, email, or specialty..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-4 py-3 pl-12 bg-slate-800/70 border border-slate-600/50 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-pink-400 focus:border-transparent"
              />
              <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400">🔍</span>
            </div>
          </div>
          
          <div className="flex flex-wrap gap-2">
            {specialties.map((specialty) => (
              <button
                key={specialty.id}
                onClick={() => setSelectedSpecialty(specialty.id)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  selectedSpecialty === specialty.id
                    ? 'bg-pink-600 text-white'
                    : 'bg-slate-700/50 text-slate-300 hover:bg-slate-600/50'
                }`}
              >
                {specialty.name}
              </button>
            ))}
          </div>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-slate-800/70 backdrop-blur-md rounded-xl p-4 border border-pink-500/30">
            <div className="text-center">
              <div className="text-2xl font-bold text-pink-400 mb-1">18</div>
              <div className="text-slate-400 text-sm">Total Trainers</div>
            </div>
          </div>
          <div className="bg-slate-800/70 backdrop-blur-md rounded-xl p-4 border border-green-500/30">
            <div className="text-center">
              <div className="text-2xl font-bold text-green-400 mb-1">15</div>
              <div className="text-slate-400 text-sm">Active</div>
            </div>
          </div>
          <div className="bg-slate-800/70 backdrop-blur-md rounded-xl p-4 border border-orange-500/30">
            <div className="text-center">
              <div className="text-2xl font-bold text-orange-400 mb-1">4.8</div>
              <div className="text-slate-400 text-sm">Avg Rating</div>
            </div>
          </div>
          <div className="bg-slate-800/70 backdrop-blur-md rounded-xl p-4 border border-purple-500/30">
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-400 mb-1">312</div>
              <div className="text-slate-400 text-sm">Total Students</div>
            </div>
          </div>
        </div>

        {/* Trainers Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredTrainers.map((trainer) => (
            <div
              key={trainer.id}
              className="group bg-slate-800/70 backdrop-blur-md rounded-xl p-6 border border-pink-500/20 hover:border-pink-400/40 transition-all duration-300 transform hover:scale-[1.02]"
            >
              {/* Trainer Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className="w-16 h-16 bg-gradient-to-br from-pink-500 to-pink-600 rounded-full flex items-center justify-center text-white font-bold text-lg">
                    {trainer.avatar}
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white">{trainer.name}</h3>
                    <p className="text-pink-400 text-sm">{trainer.title}</p>
                    <p className="text-slate-400 text-xs">{trainer.specialty}</p>
                  </div>
                </div>
                <div className="flex flex-col items-end space-y-1">
                  <span className={`px-2 py-1 text-xs rounded-full ${
                    trainer.status === 'active' ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'
                  }`}>
                    {trainer.status}
                  </span>
                  <div className="flex items-center space-x-1 text-yellow-400">
                    <span>⭐</span>
                    <span className="text-xs">{trainer.rating}</span>
                  </div>
                </div>
              </div>

              {/* Bio */}
              <p className="text-slate-300 text-sm mb-4 leading-relaxed">{trainer.bio}</p>

              {/* Stats Grid */}
              <div className="grid grid-cols-2 gap-3 mb-4">
                <div className="bg-slate-700/30 rounded-lg p-3 text-center">
                  <div className="text-pink-400 font-semibold">{trainer.coursesTeaching}</div>
                  <div className="text-slate-400 text-xs">Courses</div>
                </div>
                <div className="bg-slate-700/30 rounded-lg p-3 text-center">
                  <div className="text-pink-400 font-semibold">{trainer.totalStudents}</div>
                  <div className="text-slate-400 text-xs">Students</div>
                </div>
                <div className="bg-slate-700/30 rounded-lg p-3 text-center">
                  <div className="text-pink-400 font-semibold">{trainer.upcomingClasses}</div>
                  <div className="text-slate-400 text-xs">Upcoming</div>
                </div>
                <div className="bg-slate-700/30 rounded-lg p-3 text-center">
                  <div className="text-pink-400 font-semibold">{trainer.completedSessions}</div>
                  <div className="text-slate-400 text-xs">Completed</div>
                </div>
              </div>

              {/* Experience & Email */}
              <div className="mb-4 space-y-2">
                <div className="flex items-center text-sm">
                  <span className="text-slate-400 w-24">Experience:</span>
                  <span className="text-white">{trainer.experience}</span>
                </div>
                <div className="flex items-center text-sm">
                  <span className="text-slate-400 w-24">Email:</span>
                  <span className="text-pink-400 text-xs">{trainer.email}</span>
                </div>
              </div>

              {/* Certifications */}
              <div className="mb-4">
                <div className="text-sm text-slate-400 mb-2">Certifications:</div>
                <div className="flex flex-wrap gap-1">
                  {trainer.certifications.slice(0, 2).map((cert, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-pink-600/20 text-pink-400 text-xs rounded-full"
                    >
                      {cert}
                    </span>
                  ))}
                  {trainer.certifications.length > 2 && (
                    <span className="px-2 py-1 bg-slate-600/20 text-slate-400 text-xs rounded-full">
                      +{trainer.certifications.length - 2} more
                    </span>
                  )}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex space-x-2">
                <button className="flex-1 px-4 py-2 bg-pink-600/20 hover:bg-pink-600/30 text-pink-400 rounded-lg transition-colors duration-200 text-sm">
                  View Profile
                </button>
                <button className="px-4 py-2 bg-slate-700/50 hover:bg-slate-600/50 text-slate-300 rounded-lg transition-colors duration-200 text-sm">
                  Schedule
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredTrainers.length === 0 && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">👨‍🏫</div>
            <h3 className="text-xl text-white mb-2">No trainers found</h3>
            <p className="text-slate-400 mb-6">Try adjusting your search or filters</p>
            <button className="px-6 py-3 bg-gradient-to-r from-pink-600 to-pink-700 text-white rounded-xl hover:from-pink-500 hover:to-pink-600 transition-all duration-200">
              Add First Trainer
            </button>
          </div>
        )}
      </div>
    </div>
  )
}