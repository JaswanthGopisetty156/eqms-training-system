'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function AnalyticsPage() {
  const router = useRouter()
  const [timeRange, setTimeRange] = useState('30d')

  const analyticsData = {
    totalTrainees: 342,
    completedCourses: 1247,
    averageScore: 87.5,
    complianceRate: 94.2,
    weeklyGrowth: 12.5,
    monthlyGrowth: 8.3
  }

  const chartData = [
    { name: 'Week 1', completed: 45, enrolled: 52, score: 85 },
    { name: 'Week 2', completed: 52, enrolled: 58, score: 88 },
    { name: 'Week 3', completed: 48, enrolled: 55, score: 87 },
    { name: 'Week 4', completed: 62, enrolled: 67, score: 89 }
  ]

  const topCourses = [
    { name: 'Quality Management Fundamentals', completions: 89, rating: 4.8, trend: 'up' },
    { name: 'GMP Principles', completions: 67, rating: 4.9, trend: 'up' },
    { name: 'Risk Assessment', completions: 45, rating: 4.7, trend: 'down' },
    { name: 'Audit Procedures', completions: 34, rating: 4.6, trend: 'up' }
  ]

  const departmentStats = [
    { name: 'Quality Assurance', trainees: 89, completion: 96, color: 'from-blue-500 to-blue-600' },
    { name: 'Production', trainees: 124, completion: 91, color: 'from-green-500 to-green-600' },
    { name: 'R&D', trainees: 56, completion: 98, color: 'from-purple-500 to-purple-600' },
    { name: 'Regulatory', trainees: 73, completion: 94, color: 'from-orange-500 to-orange-600' }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-orange-900/20 to-slate-800">
      {/* Background Effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-80 h-80 bg-orange-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/3 right-1/3 w-72 h-72 bg-amber-500/5 rounded-full blur-2xl animate-pulse delay-1000"></div>
      </div>

      <div className="relative z-10 p-6">
        {/* Header */}
        <div className="mb-8">
          <div className="bg-slate-800/70 backdrop-blur-md rounded-2xl p-6 border border-orange-500/30">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
              <div>
                <button
                  onClick={() => router.back()}
                  className="text-orange-400 hover:text-orange-300 mb-3 flex items-center space-x-2"
                >
                  <span>←</span> <span>Back to Training</span>
                </button>
                <h1 className="text-4xl font-bold text-white mb-2">
                  <span className="text-orange-400">📊</span> Training Analytics
                </h1>
                <p className="text-slate-300">Performance metrics and insights dashboard</p>
              </div>
              <div className="mt-4 lg:mt-0 flex space-x-2">
                {['7d', '30d', '90d', '1y'].map((range) => (
                  <button
                    key={range}
                    onClick={() => setTimeRange(range)}
                    className={`px-4 py-2 rounded-lg text-sm transition-all duration-200 ${
                      timeRange === range
                        ? 'bg-orange-600 text-white'
                        : 'bg-slate-700/50 text-slate-300 hover:bg-slate-600/50'
                    }`}
                  >
                    {range}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-slate-800/70 backdrop-blur-md rounded-xl p-6 border border-blue-500/30">
            <div className="flex items-center justify-between mb-4">
              <div className="text-3xl">👥</div>
              <div className="text-blue-400 text-sm">↗ +{analyticsData.weeklyGrowth}%</div>
            </div>
            <div className="text-2xl font-bold text-blue-400 mb-1">{analyticsData.totalTrainees}</div>
            <div className="text-slate-400 text-sm">Total Trainees</div>
          </div>

          <div className="bg-slate-800/70 backdrop-blur-md rounded-xl p-6 border border-green-500/30">
            <div className="flex items-center justify-between mb-4">
              <div className="text-3xl">✅</div>
              <div className="text-green-400 text-sm">↗ +{analyticsData.monthlyGrowth}%</div>
            </div>
            <div className="text-2xl font-bold text-green-400 mb-1">{analyticsData.completedCourses}</div>
            <div className="text-slate-400 text-sm">Completed Courses</div>
          </div>

          <div className="bg-slate-800/70 backdrop-blur-md rounded-xl p-6 border border-orange-500/30">
            <div className="flex items-center justify-between mb-4">
              <div className="text-3xl">🎯</div>
              <div className="text-orange-400 text-sm">Target: 90%</div>
            </div>
            <div className="text-2xl font-bold text-orange-400 mb-1">{analyticsData.averageScore}%</div>
            <div className="text-slate-400 text-sm">Average Score</div>
          </div>

          <div className="bg-slate-800/70 backdrop-blur-md rounded-xl p-6 border border-purple-500/30">
            <div className="flex items-center justify-between mb-4">
              <div className="text-3xl">📈</div>
              <div className="text-purple-400 text-sm">Target: 95%</div>
            </div>
            <div className="text-2xl font-bold text-purple-400 mb-1">{analyticsData.complianceRate}%</div>
            <div className="text-slate-400 text-sm">Compliance Rate</div>
          </div>
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Training Progress Chart */}
          <div className="bg-slate-800/70 backdrop-blur-md rounded-xl p-6 border border-orange-500/30">
            <h3 className="text-xl font-semibold text-white mb-6">Training Progress Trends</h3>
            <div className="space-y-4">
              {chartData.map((data, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-400">{data.name}</span>
                    <span className="text-orange-400">{data.completed}/{data.enrolled}</span>
                  </div>
                  <div className="w-full bg-slate-700 rounded-full h-3">
                    <div
                      className="bg-gradient-to-r from-orange-500 to-amber-500 h-3 rounded-full transition-all duration-300"
                      style={{ width: `${(data.completed / data.enrolled) * 100}%` }}
                    ></div>
                  </div>
                  <div className="text-right text-xs text-slate-500">
                    Avg Score: {data.score}%
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Top Performing Courses */}
          <div className="bg-slate-800/70 backdrop-blur-md rounded-xl p-6 border border-orange-500/30">
            <h3 className="text-xl font-semibold text-white mb-6">Top Performing Courses</h3>
            <div className="space-y-4">
              {topCourses.map((course, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-slate-700/50 rounded-lg">
                  <div className="flex-1">
                    <div className="text-white font-medium text-sm">{course.name}</div>
                    <div className="text-slate-400 text-xs">
                      {course.completions} completions • ⭐ {course.rating}
                    </div>
                  </div>
                  <div className={`text-sm ${course.trend === 'up' ? 'text-green-400' : 'text-red-400'}`}>
                    {course.trend === 'up' ? '↗' : '↘'}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Department Performance */}
        <div className="bg-slate-800/70 backdrop-blur-md rounded-xl p-6 border border-orange-500/30 mb-8">
          <h3 className="text-xl font-semibold text-white mb-6">Department Performance</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {departmentStats.map((dept, index) => (
              <div key={index} className="p-4 bg-slate-700/50 rounded-lg">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="text-white font-medium text-sm">{dept.name}</h4>
                  <div className="text-xs text-slate-400">{dept.trainees} trainees</div>
                </div>
                <div className="mb-2">
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-slate-400">Completion</span>
                    <span className="text-white">{dept.completion}%</span>
                  </div>
                  <div className="w-full bg-slate-600 rounded-full h-2">
                    <div
                      className={`bg-gradient-to-r ${dept.color} h-2 rounded-full transition-all duration-300`}
                      style={{ width: `${dept.completion}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <button className="p-6 bg-slate-800/70 backdrop-blur-md rounded-xl border border-orange-500/30 hover:border-orange-400/50 transition-all duration-200 text-left">
            <div className="text-3xl mb-3">📊</div>
            <h3 className="text-white font-semibold mb-2">Generate Report</h3>
            <p className="text-slate-400 text-sm">Create detailed analytics report</p>
          </button>

          <button className="p-6 bg-slate-800/70 backdrop-blur-md rounded-xl border border-orange-500/30 hover:border-orange-400/50 transition-all duration-200 text-left">
            <div className="text-3xl mb-3">📈</div>
            <h3 className="text-white font-semibold mb-2">Export Data</h3>
            <p className="text-slate-400 text-sm">Download analytics data</p>
          </button>

          <button className="p-6 bg-slate-800/70 backdrop-blur-md rounded-xl border border-orange-500/30 hover:border-orange-400/50 transition-all duration-200 text-left">
            <div className="text-3xl mb-3">🔔</div>
            <h3 className="text-white font-semibold mb-2">Set Alerts</h3>
            <p className="text-slate-400 text-sm">Configure performance alerts</p>
          </button>
        </div>
      </div>
    </div>
  )
}