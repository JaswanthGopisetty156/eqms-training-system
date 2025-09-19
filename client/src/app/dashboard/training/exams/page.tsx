'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function ExamsPage() {
  const router = useRouter()
  const [activeTab, setActiveTab] = useState('active')

  const exams = [
    {
      id: 1,
      title: 'Quality Management Systems Assessment',
      course: 'Quality Management Fundamentals',
      type: 'Final Assessment',
      duration: '90 minutes',
      questions: 45,
      passingScore: 80,
      attempts: 3,
      scheduled: '2025-09-20',
      status: 'active',
      enrolled: 28,
      completed: 15,
      averageScore: 87.2
    },
    {
      id: 2,
      title: 'GMP Knowledge Check',
      course: 'Good Manufacturing Practices',
      type: 'Quiz',
      duration: '30 minutes',
      questions: 20,
      passingScore: 85,
      attempts: 2,
      scheduled: '2025-09-18',
      status: 'draft',
      enrolled: 0,
      completed: 0,
      averageScore: 0
    },
    {
      id: 3,
      title: 'Risk Assessment Practical',
      course: 'Risk Management',
      type: 'Practical Assessment',
      duration: '120 minutes',
      questions: 8,
      passingScore: 75,
      attempts: 1,
      scheduled: '2025-09-25',
      status: 'scheduled',
      enrolled: 12,
      completed: 0,
      averageScore: 0
    }
  ]

  const examTypes = [
    { id: 'quiz', name: 'Quiz', icon: '📝', color: 'bg-blue-500' },
    { id: 'assessment', name: 'Assessment', icon: '📊', color: 'bg-green-500' },
    { id: 'practical', name: 'Practical', icon: '🔬', color: 'bg-purple-500' },
    { id: 'certification', name: 'Certification', icon: '🏆', color: 'bg-yellow-500' }
  ]

  const recentResults = [
    { student: 'John Smith', exam: 'Quality Management Systems', score: 92, status: 'passed', date: '2025-09-15' },
    { student: 'Sarah Johnson', exam: 'GMP Knowledge Check', score: 78, status: 'failed', date: '2025-09-14' },
    { student: 'Michael Chen', exam: 'Quality Management Systems', score: 88, status: 'passed', date: '2025-09-13' },
    { student: 'Emily Davis', exam: 'Risk Assessment', score: 95, status: 'passed', date: '2025-09-12' }
  ]

  const filteredExams = exams.filter(exam => {
    if (activeTab === 'all') return true
    return exam.status === activeTab
  })

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-red-900/20 to-slate-800">
      {/* Background Effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/3 right-1/4 w-80 h-80 bg-red-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 left-1/3 w-72 h-72 bg-pink-500/5 rounded-full blur-2xl animate-pulse delay-1000"></div>
      </div>

      <div className="relative z-10 p-6">
        {/* Header */}
        <div className="mb-8">
          <div className="bg-slate-800/70 backdrop-blur-md rounded-2xl p-6 border border-red-500/30">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
              <div>
                <button
                  onClick={() => router.back()}
                  className="text-red-400 hover:text-red-300 mb-3 flex items-center space-x-2"
                >
                  <span>←</span> <span>Back to Training</span>
                </button>
                <h1 className="text-4xl font-bold text-white mb-2">
                  <span className="text-red-400">📝</span> Examination Center
                </h1>
                <p className="text-slate-300">Create, manage and monitor assessments</p>
              </div>
              <button className="mt-4 lg:mt-0 px-6 py-3 bg-gradient-to-r from-red-600 to-red-700 text-white rounded-xl hover:from-red-500 hover:to-red-600 transition-all duration-200 font-medium">
                + Create Exam
              </button>
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="mb-8">
          <div className="flex space-x-2 bg-slate-800/50 p-2 rounded-xl border border-slate-700/50">
            {[
              { id: 'active', name: 'Active Exams', count: exams.filter(e => e.status === 'active').length },
              { id: 'draft', name: 'Drafts', count: exams.filter(e => e.status === 'draft').length },
              { id: 'scheduled', name: 'Scheduled', count: exams.filter(e => e.status === 'scheduled').length },
              { id: 'all', name: 'All Exams', count: exams.length }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  activeTab === tab.id
                    ? 'bg-red-600 text-white'
                    : 'text-slate-300 hover:bg-slate-700/50'
                }`}
              >
                {tab.name} ({tab.count})
              </button>
            ))}
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-slate-800/70 backdrop-blur-md rounded-xl p-4 border border-red-500/30">
            <div className="text-center">
              <div className="text-2xl font-bold text-red-400 mb-1">78</div>
              <div className="text-slate-400 text-sm">Total Exams</div>
            </div>
          </div>
          <div className="bg-slate-800/70 backdrop-blur-md rounded-xl p-4 border border-green-500/30">
            <div className="text-center">
              <div className="text-2xl font-bold text-green-400 mb-1">543</div>
              <div className="text-slate-400 text-sm">Completed</div>
            </div>
          </div>
          <div className="bg-slate-800/70 backdrop-blur-md rounded-xl p-4 border border-blue-500/30">
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-400 mb-1">87.5%</div>
              <div className="text-slate-400 text-sm">Avg Score</div>
            </div>
          </div>
          <div className="bg-slate-800/70 backdrop-blur-md rounded-xl p-4 border border-purple-500/30">
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-400 mb-1">92.1%</div>
              <div className="text-slate-400 text-sm">Pass Rate</div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Exams List */}
          <div className="lg:col-span-2 space-y-6">
            {filteredExams.map((exam) => (
              <div
                key={exam.id}
                className="bg-slate-800/70 backdrop-blur-md rounded-xl p-6 border border-red-500/20 hover:border-red-400/40 transition-all duration-300"
              >
                {/* Exam Header */}
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-2">{exam.title}</h3>
                    <p className="text-slate-300 text-sm">{exam.course}</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className={`px-3 py-1 text-xs rounded-full ${
                      exam.status === 'active' ? 'bg-green-500/20 text-green-400' :
                      exam.status === 'draft' ? 'bg-yellow-500/20 text-yellow-400' :
                      'bg-blue-500/20 text-blue-400'
                    }`}>
                      {exam.status}
                    </span>
                    <span className="text-slate-400 text-xs">{exam.type}</span>
                  </div>
                </div>

                {/* Exam Details Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                  <div className="text-center p-3 bg-slate-700/30 rounded-lg">
                    <div className="text-red-400 font-semibold">{exam.duration}</div>
                    <div className="text-slate-400 text-xs">Duration</div>
                  </div>
                  <div className="text-center p-3 bg-slate-700/30 rounded-lg">
                    <div className="text-red-400 font-semibold">{exam.questions}</div>
                    <div className="text-slate-400 text-xs">Questions</div>
                  </div>
                  <div className="text-center p-3 bg-slate-700/30 rounded-lg">
                    <div className="text-red-400 font-semibold">{exam.passingScore}%</div>
                    <div className="text-slate-400 text-xs">Pass Score</div>
                  </div>
                  <div className="text-center p-3 bg-slate-700/30 rounded-lg">
                    <div className="text-red-400 font-semibold">{exam.enrolled}</div>
                    <div className="text-slate-400 text-xs">Enrolled</div>
                  </div>
                </div>

                {/* Progress Bar */}
                {exam.enrolled > 0 && (
                  <div className="mb-4">
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-slate-400">Completion Progress</span>
                      <span className="text-red-400">{exam.completed}/{exam.enrolled}</span>
                    </div>
                    <div className="w-full bg-slate-700 rounded-full h-2">
                      <div
                        className="bg-gradient-to-r from-red-500 to-red-600 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${(exam.completed / exam.enrolled) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                )}

                {/* Action Buttons */}
                <div className="flex space-x-3">
                  <button className="flex-1 px-4 py-2 bg-red-600/20 hover:bg-red-600/30 text-red-400 rounded-lg transition-colors duration-200 text-sm">
                    View Details
                  </button>
                  <button className="px-4 py-2 bg-slate-700/50 hover:bg-slate-600/50 text-slate-300 rounded-lg transition-colors duration-200 text-sm">
                    Edit
                  </button>
                  <button className="px-4 py-2 bg-slate-700/50 hover:bg-slate-600/50 text-slate-300 rounded-lg transition-colors duration-200 text-sm">
                    Results
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Exam Types */}
            <div className="bg-slate-800/70 backdrop-blur-md rounded-xl p-6 border border-red-500/30">
              <h3 className="text-lg font-semibold text-white mb-4">Exam Types</h3>
              <div className="space-y-3">
                {examTypes.map((type) => (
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

            {/* Recent Results */}
            <div className="bg-slate-800/70 backdrop-blur-md rounded-xl p-6 border border-red-500/30">
              <h3 className="text-lg font-semibold text-white mb-4">Recent Results</h3>
              <div className="space-y-3">
                {recentResults.map((result, index) => (
                  <div key={index} className="p-3 bg-slate-700/30 rounded-lg">
                    <div className="flex justify-between items-start mb-1">
                      <div className="text-white text-sm font-medium">{result.student}</div>
                      <div className={`text-sm ${result.status === 'passed' ? 'text-green-400' : 'text-red-400'}`}>
                        {result.score}%
                      </div>
                    </div>
                    <div className="text-slate-400 text-xs">{result.exam}</div>
                    <div className="text-slate-500 text-xs">{result.date}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}