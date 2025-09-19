'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function FoldersPage() {
  const router = useRouter()
  const [searchTerm, setSearchTerm] = useState('')

  const folders = [
    {
      id: 1,
      name: 'Quality Management Documents',
      type: 'category',
      itemCount: 45,
      lastModified: '2025-09-15',
      description: 'Core quality management procedures and policies',
      color: 'from-blue-500 to-blue-600'
    },
    {
      id: 2,
      name: 'GMP Training Materials',
      type: 'category',
      itemCount: 28,
      lastModified: '2025-09-14',
      description: 'Good Manufacturing Practice resources',
      color: 'from-green-500 to-green-600'
    },
    {
      id: 3,
      name: 'Risk Assessment Templates',
      type: 'category',
      itemCount: 12,
      lastModified: '2025-09-13',
      description: 'Risk management frameworks and templates',
      color: 'from-orange-500 to-orange-600'
    }
  ]

  const filteredFolders = folders.filter(folder =>
    folder.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    folder.description.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900/20 to-slate-800">
      {/* Background Effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/3 right-1/3 w-72 h-72 bg-indigo-500/5 rounded-full blur-2xl animate-pulse delay-1000"></div>
      </div>

      <div className="relative z-10 p-6">
        {/* Header */}
        <div className="mb-8">
          <div className="bg-slate-800/70 backdrop-blur-md rounded-2xl p-6 border border-blue-500/30">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
              <div>
                <button
                  onClick={() => router.back()}
                  className="text-blue-400 hover:text-blue-300 mb-3 flex items-center space-x-2"
                >
                  <span>←</span> <span>Back to Training</span>
                </button>
                <h1 className="text-4xl font-bold text-white mb-2">
                  <span className="text-blue-400">📁</span> Training Folders
                </h1>
                <p className="text-slate-300">Organize training content in structured folders</p>
              </div>
              <button className="mt-4 lg:mt-0 px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl hover:from-blue-500 hover:to-blue-600 transition-all duration-200 font-medium">
                + Create Folder
              </button>
            </div>
          </div>
        </div>

        {/* Search */}
        <div className="mb-8">
          <div className="relative max-w-md">
            <input
              type="text"
              placeholder="Search folders..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 py-3 pl-12 bg-slate-800/70 border border-slate-600/50 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent"
            />
            <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400">🔍</span>
          </div>
        </div>

        {/* Folders Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredFolders.map((folder) => (
            <div
              key={folder.id}
              className="group bg-slate-800/70 backdrop-blur-md rounded-xl p-6 border border-blue-500/20 hover:border-blue-400/40 transition-all duration-300 transform hover:scale-[1.02] cursor-pointer"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="text-5xl">📁</div>
                <div className="text-right">
                  <div className="text-blue-400 font-semibold">{folder.itemCount}</div>
                  <div className="text-slate-400 text-xs">items</div>
                </div>
              </div>

              <h3 className="text-xl font-semibold text-white mb-2">{folder.name}</h3>
              <p className="text-slate-300 text-sm mb-4 leading-relaxed">{folder.description}</p>

              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-400">Last modified</span>
                <span className="text-blue-400">{folder.lastModified}</span>
              </div>

              <div className="mt-4 flex space-x-2">
                <button className="flex-1 px-4 py-2 bg-blue-600/20 hover:bg-blue-600/30 text-blue-400 rounded-lg transition-colors duration-200 text-sm">
                  Open Folder
                </button>
                <button className="px-4 py-2 bg-slate-700/50 hover:bg-slate-600/50 text-slate-300 rounded-lg transition-colors duration-200 text-sm">
                  Edit
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredFolders.length === 0 && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">📁</div>
            <h3 className="text-xl text-white mb-2">No folders found</h3>
            <p className="text-slate-400 mb-6">Create your first training folder to get started</p>
            <button className="px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl hover:from-blue-500 hover:to-blue-600 transition-all duration-200">
              Create First Folder
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
