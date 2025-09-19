'use client'

import { useState } from 'react'
import { 
  CpuChipIcon, 
  ChartBarIcon, 
  UserGroupIcon,
  CogIcon,
  CommandLineIcon,
  DocumentPlusIcon,
  UserPlusIcon,
  CodeBracketIcon,
  BoltIcon
} from '@heroicons/react/24/outline'
import PageHeader from '@/components/PageHeader'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import CLAIAssistant from '@/components/CLAIAssistant'

const quickActions = [
  {
    title: 'Auto-Fill Forms',
    description: 'Automatically populate any form with intelligent data',
    icon: CommandLineIcon,
    prompt: 'Fill the course form with safety training data',
    color: 'bg-cyan-500'
  },
  {
    title: 'Create Content',
    description: 'Generate courses, categories, and users instantly',
    icon: DocumentPlusIcon,
    prompt: 'Create 3 compliance training courses with assessments',
    color: 'bg-blue-500'
  },
  {
    title: 'Bulk Operations',
    description: 'Perform mass data operations and imports',
    icon: UserPlusIcon,
    prompt: 'Add 20 sample employees with different roles',
    color: 'bg-green-500'
  },
  {
    title: 'Development Mode',
    description: 'Modify application features and add functionality',
    icon: CodeBracketIcon,
    prompt: 'Add a new certification tracking feature',
    color: 'bg-purple-500'
  },
  {
    title: 'Analytics Engine',
    description: 'Generate comprehensive reports and insights',
    icon: ChartBarIcon,
    prompt: 'Create a detailed training effectiveness report',
    color: 'bg-orange-500'
  },
  {
    title: 'System Control',
    description: 'Configure settings and manage system operations',
    icon: CogIcon,
    prompt: 'Configure automated training reminders',
    color: 'bg-red-500'
  }
]

export default function CLAIAssistantPage() {
  const [isAIOpen, setIsAIOpen] = useState(false)

  const handleQuickAction = () => {
    setIsAIOpen(true)
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="CL AI - Advanced Control System"
        description="Powerful AI assistant with full application control, auto-fill capabilities, and advanced development features"
      />

      {/* Main CTA */}
      <Card className="p-8 text-center bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200">
        <div className="max-w-2xl mx-auto">
          <div className="w-16 h-16 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4 animate-pulse">
            <CpuChipIcon className="h-8 w-8 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            CL AI - Advanced Application Control System
          </h2>
          <p className="text-gray-600 mb-6 leading-relaxed">
            I&apos;m CL AI, your powerful application control assistant with full access to modify, create, and manage all aspects of this training management system. I can auto-fill forms, create content, perform bulk operations, develop features, and handle complex data management tasks.
          </p>
          <Button 
            onClick={() => setIsAIOpen(true)}
            className="bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700 text-white px-8 py-3 rounded-lg text-lg font-medium shadow-lg"
          >
            <CpuChipIcon className="h-5 w-5 mr-2" />
            Activate CL AI
          </Button>
        </div>
      </Card>

      {/* Quick Actions */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">CL AI Command Center</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {quickActions.map((action, index) => (
            <Card 
              key={index} 
              className="p-6 hover:shadow-lg transition-shadow cursor-pointer border-gray-200"
              onClick={() => handleQuickAction()}
            >
              <div className="flex items-start space-x-4">
                <div className={`w-12 h-12 ${action.color} rounded-lg flex items-center justify-center flex-shrink-0`}>
                  <action.icon className="h-6 w-6 text-white" />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-base font-semibold text-gray-900 mb-2">
                    {action.title}
                  </h4>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {action.description}
                  </p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Advanced Features */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">CL AI Advanced Capabilities</h3>
        <Card className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              'Real-time form auto-completion',
              'Intelligent data generation and population', 
              'Custom feature development on demand',
              'Bulk operations and data management',
              'Advanced analytics and reporting',
              'System configuration and optimization',
              'API integrations and workflow automation',
              'Database operations and maintenance'
            ].map((feature, index) => (
              <button
                key={index}
                onClick={() => handleQuickAction()}
                className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors text-left"
              >
                <BoltIcon className="h-5 w-5 text-cyan-500 flex-shrink-0" />
                <span className="text-sm text-gray-700">{feature}</span>
              </button>
            ))}
          </div>
        </Card>
      </div>

      {/* Features */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Core AI Capabilities</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="p-4 text-center border-cyan-200">
            <CommandLineIcon className="h-8 w-8 text-cyan-500 mx-auto mb-3" />
            <h4 className="font-medium text-gray-900 mb-2">Auto-Fill Forms</h4>
            <p className="text-sm text-gray-600">Intelligent form completion with contextual data</p>
          </Card>
          <Card className="p-4 text-center border-blue-200">
            <DocumentPlusIcon className="h-8 w-8 text-blue-500 mx-auto mb-3" />
            <h4 className="font-medium text-gray-900 mb-2">Content Generation</h4>
            <p className="text-sm text-gray-600">Create courses, users, and data automatically</p>
          </Card>
          <Card className="p-4 text-center border-green-200">
            <UserGroupIcon className="h-8 w-8 text-green-500 mx-auto mb-3" />
            <h4 className="font-medium text-gray-900 mb-2">Bulk Operations</h4>
            <p className="text-sm text-gray-600">Mass data operations and system management</p>
          </Card>
          <Card className="p-4 text-center border-purple-200">
            <CodeBracketIcon className="h-8 w-8 text-purple-500 mx-auto mb-3" />
            <h4 className="font-medium text-gray-900 mb-2">Development Mode</h4>
            <p className="text-sm text-gray-600">Custom feature development and modifications</p>
          </Card>
        </div>
      </div>

      {/* Command Examples */}
      <Card className="p-6 bg-slate-50">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Example Commands</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <h4 className="font-medium text-gray-800">Content Creation:</h4>
            <div className="space-y-1 text-sm text-gray-600">
              <div>&quot;Create 5 safety training courses&quot;</div>
              <div>&quot;Add 20 employees with different roles&quot;</div>
              <div>&quot;Generate compliance categories&quot;</div>
            </div>
          </div>
          <div className="space-y-2">
            <h4 className="font-medium text-gray-800">System Operations:</h4>
            <div className="space-y-1 text-sm text-gray-600">
              <div>&quot;Fill the course form with data&quot;</div>
              <div>&quot;Generate training analytics report&quot;</div>
              <div>&quot;Configure automated reminders&quot;</div>
            </div>
          </div>
        </div>
      </Card>

      {/* CL AI Chat Modal */}
      <CLAIAssistant 
        isOpen={isAIOpen} 
        onClose={() => setIsAIOpen(false)} 
      />
    </div>
  )
}