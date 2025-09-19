'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function SettingsPage() {
  const router = useRouter()
  const [activeTab, setActiveTab] = useState('general')

  const settingsTabs = [
    { id: 'general', name: 'General', icon: '⚙️' },
    { id: 'notifications', name: 'Notifications', icon: '🔔' },
    { id: 'security', name: 'Security', icon: '🔒' },
    { id: 'integration', name: 'Integration', icon: '🔗' },
    { id: 'backup', name: 'Backup', icon: '💾' }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-gray-900/20 to-slate-800">
      {/* Background Effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-80 h-80 bg-gray-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/3 right-1/3 w-72 h-72 bg-slate-500/5 rounded-full blur-2xl animate-pulse delay-1000"></div>
      </div>

      <div className="relative z-10 p-6">
        {/* Header */}
        <div className="mb-8">
          <div className="bg-slate-800/70 backdrop-blur-md rounded-2xl p-6 border border-gray-500/30">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
              <div>
                <button
                  onClick={() => router.back()}
                  className="text-gray-400 hover:text-gray-300 mb-3 flex items-center space-x-2"
                >
                  <span>←</span> <span>Back to Training</span>
                </button>
                <h1 className="text-4xl font-bold text-white mb-2">
                  <span className="text-gray-400">⚙️</span> Training Settings
                </h1>
                <p className="text-slate-300">Configure training system preferences</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Settings Navigation */}
          <div className="lg:col-span-1">
            <div className="bg-slate-800/70 backdrop-blur-md rounded-xl p-6 border border-gray-500/30">
              <h3 className="text-lg font-semibold text-white mb-4">Settings Menu</h3>
              <div className="space-y-2">
                {settingsTabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center space-x-3 p-3 rounded-lg transition-all duration-200 ${
                      activeTab === tab.id
                        ? 'bg-gray-600/30 text-white border border-gray-500/50'
                        : 'text-slate-300 hover:bg-slate-700/50'
                    }`}
                  >
                    <span className="text-xl">{tab.icon}</span>
                    <span>{tab.name}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Settings Content */}
          <div className="lg:col-span-3">
            <div className="bg-slate-800/70 backdrop-blur-md rounded-xl p-6 border border-gray-500/30">
              {activeTab === 'general' && (
                <div>
                  <h2 className="text-2xl font-semibold text-white mb-6">General Settings</h2>
                  <div className="space-y-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-400 mb-2">
                        System Name
                      </label>
                      <input
                        type="text"
                        defaultValue="eQMS Training System"
                        className="w-full px-4 py-2 bg-slate-700/50 border border-slate-600/50 rounded-lg text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-400 mb-2">
                        Default Course Duration
                      </label>
                      <select className="w-full px-4 py-2 bg-slate-700/50 border border-slate-600/50 rounded-lg text-white">
                        <option>4 weeks</option>
                        <option>6 weeks</option>
                        <option>8 weeks</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-400 mb-2">
                        Minimum Passing Score
                      </label>
                      <input
                        type="number"
                        defaultValue="80"
                        className="w-full px-4 py-2 bg-slate-700/50 border border-slate-600/50 rounded-lg text-white"
                      />
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'notifications' && (
                <div>
                  <h2 className="text-2xl font-semibold text-white mb-6">Notification Settings</h2>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 bg-slate-700/30 rounded-lg">
                      <div>
                        <div className="text-white font-medium">Course Completion</div>
                        <div className="text-slate-400 text-sm">Notify when trainees complete courses</div>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" className="sr-only peer" defaultChecked />
                        <div className="w-11 h-6 bg-gray-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                      </label>
                    </div>
                    <div className="flex items-center justify-between p-4 bg-slate-700/30 rounded-lg">
                      <div>
                        <div className="text-white font-medium">Exam Schedules</div>
                        <div className="text-slate-400 text-sm">Send exam reminders to trainees</div>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" className="sr-only peer" defaultChecked />
                        <div className="w-11 h-6 bg-gray-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                      </label>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'security' && (
                <div>
                  <h2 className="text-2xl font-semibold text-white mb-6">Security Settings</h2>
                  <div className="space-y-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-400 mb-2">
                        Session Timeout (minutes)
                      </label>
                      <input
                        type="number"
                        defaultValue="60"
                        className="w-full px-4 py-2 bg-slate-700/50 border border-slate-600/50 rounded-lg text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-400 mb-2">
                        Two-Factor Authentication
                      </label>
                      <div className="flex items-center space-x-4">
                        <label className="flex items-center">
                          <input type="radio" name="2fa" className="mr-2" />
                          <span className="text-white">Disabled</span>
                        </label>
                        <label className="flex items-center">
                          <input type="radio" name="2fa" className="mr-2" defaultChecked />
                          <span className="text-white">Enabled</span>
                        </label>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'integration' && (
                <div>
                  <h2 className="text-2xl font-semibold text-white mb-6">Integration Settings</h2>
                  <div className="space-y-4">
                    <div className="p-4 bg-slate-700/30 rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <div className="text-white font-medium">LDAP Integration</div>
                        <span className="px-2 py-1 bg-green-600/20 text-green-400 text-xs rounded">Connected</span>
                      </div>
                      <div className="text-slate-400 text-sm">Sync user accounts with LDAP directory</div>
                    </div>
                    <div className="p-4 bg-slate-700/30 rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <div className="text-white font-medium">Email Server</div>
                        <span className="px-2 py-1 bg-red-600/20 text-red-400 text-xs rounded">Disconnected</span>
                      </div>
                      <div className="text-slate-400 text-sm">SMTP server for notifications</div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'backup' && (
                <div>
                  <h2 className="text-2xl font-semibold text-white mb-6">Backup & Recovery</h2>
                  <div className="space-y-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-400 mb-2">
                        Automatic Backup
                      </label>
                      <select className="w-full px-4 py-2 bg-slate-700/50 border border-slate-600/50 rounded-lg text-white">
                        <option>Daily</option>
                        <option>Weekly</option>
                        <option>Monthly</option>
                      </select>
                    </div>
                    <div className="flex space-x-4">
                      <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors">
                        Create Backup Now
                      </button>
                      <button className="px-4 py-2 bg-slate-700/50 hover:bg-slate-600/50 text-slate-300 rounded-lg transition-colors">
                        Restore from Backup
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Save Button */}
              <div className="mt-8 pt-6 border-t border-slate-700/50">
                <div className="flex justify-end space-x-4">
                  <button className="px-6 py-2 bg-slate-700/50 hover:bg-slate-600/50 text-slate-300 rounded-lg transition-colors">
                    Cancel
                  </button>
                  <button className="px-6 py-2 bg-gray-600 hover:bg-gray-700 text-white rounded-lg transition-colors">
                    Save Changes
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}