'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function CoursesPage() {
  const router = useRouter()
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')

  const courses = [
    {
      id: 1,
      title: 'Quality Management Fundamentals',
      category: 'quality',
      duration: '4 weeks',
      level: 'Beginner',
      enrolled: 45,
      completion: 92,
      instructor: 'Dr. Sarah Wilson',
      description: 'Comprehensive introduction to quality management principles and practices',
      status: 'active',
      rating: 4.8
    },
    {
      id: 2,
      title: 'Good Manufacturing Practices (GMP)',
      category: 'compliance',
      duration: '6 weeks',
      level: 'Intermediate',
      enrolled: 32,
      completion: 78,
      instructor: 'Michael Chen',
      description: 'Advanced GMP requirements for pharmaceutical and biotech industries',
      status: 'active',
      rating: 4.9
    },
    {
      id: 3,
      title: 'Risk Assessment & Management',
      category: 'risk',
      duration: '3 weeks',
      level: 'Advanced',
      enrolled: 18,
      completion: 85,
      instructor: 'Jennifer Roberts',
      description: 'Strategic risk identification, assessment and mitigation strategies',
      status: 'draft',
      rating: 4.7
    }
  ]

  const categories = [
    { id: 'all', name: 'All Courses', count: courses.length },
    { id: 'quality', name: 'Quality Management', count: 1 },
    { id: 'compliance', name: 'Compliance', count: 1 },
    { id: 'risk', name: 'Risk Management', count: 1 }
  ]

  const filteredCourses = courses.filter(course => {
    const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         course.instructor.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === 'all' || course.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-emerald-900/20 to-slate-800">
      {/* Background Effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 right-1/4 w-72 h-72 bg-emerald-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/3 left-1/3 w-64 h-64 bg-green-500/5 rounded-full blur-2xl animate-pulse delay-1000"></div>
      </div>

      <div className="relative z-10 p-6">
        {/* Header */}
        <div className="mb-8">
          <div className="bg-slate-800/70 backdrop-blur-md rounded-2xl p-6 border border-emerald-500/30">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
              <div>
                <button
                  onClick={() => router.back()}
                  className="text-emerald-400 hover:text-emerald-300 mb-3 flex items-center space-x-2"
                >
                  <span>←</span> <span>Back to Training</span>
                </button>
                <h1 className="text-4xl font-bold text-white mb-2">
                  <span className="text-emerald-400">📚</span> Course Management
                </h1>
                <p className="text-slate-300">Create, manage and track training courses</p>
              </div>
              <button className="mt-4 lg:mt-0 px-6 py-3 bg-gradient-to-r from-emerald-600 to-emerald-700 text-white rounded-xl hover:from-emerald-500 hover:to-emerald-600 transition-all duration-200 font-medium">
                + New Course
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
                placeholder="Search courses, instructors..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-4 py-3 pl-12 bg-slate-800/70 border border-slate-600/50 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:border-transparent"
              />
              <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400">🔍</span>
            </div>
          </div>
          
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  selectedCategory === category.id
                    ? 'bg-emerald-600 text-white'
                    : 'bg-slate-700/50 text-slate-300 hover:bg-slate-600/50'
                }`}
              >
                {category.name} ({category.count})
              </button>
            ))}
          </div>
        </div>

        {/* Courses Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredCourses.map((course) => (
            <div
              key={course.id}
              className="group bg-slate-800/70 backdrop-blur-md rounded-xl p-6 border border-emerald-500/20 hover:border-emerald-400/40 transition-all duration-300 transform hover:scale-[1.02]"
            >
              {/* Course Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-2">
                  <span className="text-2xl">📖</span>
                  <span className={`px-2 py-1 text-xs rounded-full ${
                    course.status === 'active' ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'
                  }`}>
                    {course.status}
                  </span>
                </div>
                <div className="flex items-center space-x-1 text-yellow-400">
                  <span>⭐</span>
                  <span className="text-sm">{course.rating}</span>
                </div>
              </div>

              {/* Course Info */}
              <h3 className="text-xl font-semibold text-white mb-2">{course.title}</h3>
              <p className="text-slate-300 text-sm mb-4 leading-relaxed">{course.description}</p>

              {/* Course Details */}
              <div className="space-y-3 mb-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-400">Instructor</span>
                  <span className="text-emerald-400">{course.instructor}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-400">Duration</span>
                  <span className="text-white">{course.duration}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-400">Level</span>
                  <span className="text-white">{course.level}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-400">Enrolled</span>
                  <span className="text-white">{course.enrolled} students</span>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="mb-4">
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-slate-400">Completion Rate</span>
                  <span className="text-emerald-400">{course.completion}%</span>
                </div>
                <div className="w-full bg-slate-700 rounded-full h-2">
                  <div
                    className="bg-gradient-to-r from-emerald-500 to-emerald-600 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${course.completion}%` }}
                  ></div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex space-x-2">
                <button className="flex-1 px-4 py-2 bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-400 rounded-lg transition-colors duration-200 text-sm">
                  View Details
                </button>
                <button className="px-4 py-2 bg-slate-700/50 hover:bg-slate-600/50 text-slate-300 rounded-lg transition-colors duration-200 text-sm">
                  Edit
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredCourses.length === 0 && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">📚</div>
            <h3 className="text-xl text-white mb-2">No courses found</h3>
            <p className="text-slate-400 mb-6">Try adjusting your search or filters</p>
            <button className="px-6 py-3 bg-gradient-to-r from-emerald-600 to-emerald-700 text-white rounded-xl hover:from-emerald-500 hover:to-emerald-600 transition-all duration-200">
              Create First Course
            </button>
          </div>
        )}
      </div>
    </div>
  )
}