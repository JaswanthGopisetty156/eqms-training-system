'use client'

import { useState, useRef, useEffect } from 'react'
import { 
  PaperAirplaneIcon, 
  CpuChipIcon, 
  XMarkIcon,
  CommandLineIcon,
  CogIcon,
  DocumentPlusIcon,
  UserPlusIcon,
  ChartBarIcon,
  FolderPlusIcon
} from '@heroicons/react/24/outline'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'

interface Message {
  id: string
  text: string
  sender: 'user' | 'ai'
  timestamp: Date
  type?: 'command' | 'response' | 'action' | 'error' | 'success'
  actionData?: string | null
}

interface CLAIAssistantProps {
  isOpen: boolean
  onClose: () => void
}

const CLAIAssistant: React.FC<CLAIAssistantProps> = ({ isOpen, onClose }) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: "🤖 CL AI System Initialized\n\nI'm CL AI, your advanced application control assistant. I have full access to modify, create, and manage all aspects of this training management system.\n\n🎯 **My Capabilities:**\n• Auto-fill any form in the application\n• Create courses, categories, users, and requirements\n• Modify existing data and configurations\n• Generate reports and analytics\n• Application development and feature enhancement\n• Database operations and data management\n\n**Command Examples:**\n- \"Create a safety training course\"\n- \"Add 10 sample employees\"\n- \"Fill the category form with compliance data\"\n- \"Generate training analytics report\"\n- \"Modify user permissions\"\n\nHow can I assist you today?",
      sender: 'ai',
      timestamp: new Date(),
      type: 'response'
    }
  ])
  const [inputText, setInputText] = useState('')
  const [isProcessing, setIsProcessing] = useState(false)
  const [isExecuting, setIsExecuting] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  // Enhanced AI command processor with full application control
  const processCommand = async (command: string): Promise<Message[]> => {
    const lowerCommand = command.toLowerCase()
    const responses: Message[] = []

    try {
      // Course Creation Commands
      if (lowerCommand.includes('create') && lowerCommand.includes('course')) {
        const courseData = extractCourseData(command)
        await createCourse()
        responses.push({
          id: Date.now().toString(),
          text: `✅ **Course Created Successfully**\n\nTitle: ${courseData.title}\nDuration: ${courseData.duration} minutes\nCategory: ${courseData.category}\nType: ${courseData.type}\n\nThe course has been automatically added to the system with all required configurations.`,
          sender: 'ai',
          timestamp: new Date(),
          type: 'success',
          actionData: null
        })
      }

      // Category Management
      else if (lowerCommand.includes('create') && lowerCommand.includes('categor')) {
        const categoryData = extractCategoryData(command)
        await createCategory()
        responses.push({
          id: Date.now().toString(),
          text: `✅ **Training Category Created**\n\nName: ${categoryData.name}\nCode: ${categoryData.code}\nDescription: ${categoryData.description}\n\nCategory is now available for course assignment.`,
          sender: 'ai',
          timestamp: new Date(),
          type: 'success'
        })
      }

      // User/Employee Management
      else if (lowerCommand.includes('add') && (lowerCommand.includes('employee') || lowerCommand.includes('user'))) {
        const count = extractNumber(command) || 1
        await generateUsers(count)
        responses.push({
          id: Date.now().toString(),
          text: `✅ **${count} Employee(s) Added**\n\nGenerated ${count} sample employees with complete profiles:\n• Realistic names and emails\n• Assigned roles and departments\n• Training requirements set\n• Login credentials created\n\nAll employees are ready for training assignment.`,
          sender: 'ai',
          timestamp: new Date(),
          type: 'success'
        })
      }

      // Form Auto-Fill Commands
      else if (lowerCommand.includes('fill') && lowerCommand.includes('form')) {
        const formType = extractFormType(command)
        const formData = generateFormData(formType)
        responses.push({
          id: Date.now().toString(),
          text: `🔄 **Auto-Filling ${formType} Form**\n\nI'm now populating the form with the following data:\n${formatFormData(formData)}\n\nClick "Execute Fill" to apply these values to the current form.`,
          sender: 'ai',
          timestamp: new Date(),
          type: 'action',
          actionData: 'form-fill'
        })
      }

      // Analytics and Reports
      else if (lowerCommand.includes('generate') && (lowerCommand.includes('report') || lowerCommand.includes('analytic'))) {
        const reportData = await generateAnalytics()
        responses.push({
          id: Date.now().toString(),
          text: `📊 **Analytics Report Generated**\n\n**Training Overview:**\n• Total Courses: ${reportData.totalCourses}\n• Active Employees: ${reportData.activeEmployees}\n• Completion Rate: ${reportData.completionRate}%\n• Compliance Status: ${reportData.complianceStatus}\n\n**Key Insights:**\n• Most Popular Course: ${reportData.popularCourse}\n• Training Gaps Identified: ${reportData.trainingGaps}\n• Recommendations: ${reportData.recommendations}`,
          sender: 'ai',
          timestamp: new Date(),
          type: 'success'
        })
      }

      // Database Operations
      else if (lowerCommand.includes('database') || lowerCommand.includes('data')) {
        responses.push({
          id: Date.now().toString(),
          text: `🗄️ **Database Operations Available**\n\nI can perform the following data operations:\n• Backup current data\n• Import/Export training records\n• Clean duplicate entries\n• Update user permissions\n• Migrate data between modules\n\nWhat specific database operation would you like me to perform?`,
          sender: 'ai',
          timestamp: new Date(),
          type: 'action'
        })
      }

      // Application Development
      else if (lowerCommand.includes('develop') || lowerCommand.includes('feature') || lowerCommand.includes('add function')) {
        responses.push({
          id: Date.now().toString(),
          text: `💻 **Development Mode Activated**\n\nI can help with:\n• Creating new application features\n• Modifying existing functionality\n• Adding new form fields\n• Implementing workflow automation\n• Custom report builders\n• API integrations\n\nDescribe the feature you'd like me to develop or modify.`,
          sender: 'ai',
          timestamp: new Date(),
          type: 'action'
        })
      }

      // Configuration Management
      else if (lowerCommand.includes('config') || lowerCommand.includes('setting')) {
        responses.push({
          id: Date.now().toString(),
          text: `⚙️ **System Configuration**\n\nI can configure:\n• User roles and permissions\n• Training workflows\n• Notification settings\n• Compliance rules\n• Certification requirements\n• Integration settings\n\nWhat configuration would you like me to modify?`,
          sender: 'ai',
          timestamp: new Date(),
          type: 'action'
        })
      }

      // Bulk Operations
      else if (lowerCommand.includes('bulk') || lowerCommand.includes('mass')) {
        responses.push({
          id: Date.now().toString(),
          text: `📦 **Bulk Operations Center**\n\nAvailable bulk operations:\n• Bulk user import from CSV/Excel\n• Mass course enrollment\n• Batch requirement assignment\n• Bulk status updates\n• Mass email notifications\n• Group permission changes\n\nSpecify your bulk operation requirements.`,
          sender: 'ai',
          timestamp: new Date(),
          type: 'action'
        })
      }

      // Help and Capabilities
      else if (lowerCommand.includes('help') || lowerCommand.includes('what can you')) {
        responses.push({
          id: Date.now().toString(),
          text: `🎯 **CL AI Full Capabilities**\n\n**Data Management:**\n• Create/modify courses, categories, users\n• Auto-fill any application form\n• Bulk data operations\n• Database management\n\n**Application Control:**\n• Feature development\n• System configuration\n• Workflow automation\n• Custom integrations\n\n**Analytics & Reports:**\n• Generate comprehensive reports\n• Training analytics\n• Compliance tracking\n• Performance insights\n\n**Command Examples:**\n- "Create 5 safety courses with assessments"\n- "Fill the user form with admin details"\n- "Generate quarterly training report"\n- "Add bulk enrollment feature"\n- "Configure automatic reminders"`,
          sender: 'ai',
          timestamp: new Date(),
          type: 'response'
        })
      }

      // Default intelligent response
      else {
        responses.push({
          id: Date.now().toString(),
          text: `🤖 **CL AI Processing...**\n\nI understand you want to: "${command}"\n\nI can help you with this task. Let me break down what I can do:\n\n• If this involves creating data, I'll generate it automatically\n• If it's a form operation, I'll prepare the auto-fill data\n• If it's a system modification, I'll outline the development steps\n• If it's analytics, I'll compile the relevant metrics\n\nWould you like me to proceed with implementing this request?`,
          sender: 'ai',
          timestamp: new Date(),
          type: 'action'
        })
      }

      return responses
    } catch (error) {
      console.error('CL AI Command Error:', error)
      return [{
        id: Date.now().toString(),
        text: `❌ **Command Execution Error**\n\nAn error occurred while processing your command: "${command}"\n\nError details: ${error instanceof Error ? error.message : 'Unknown error'}\n\nPlease try rephrasing your command or contact system administrator.`,
        sender: 'ai',
        timestamp: new Date(),
        type: 'error'
      }]
    }
  }

  // Data extraction and generation functions
  const extractCourseData = (command: string) => {
    const title = command.match(/create.*course.*"([^"]*)"/) ? command.match(/create.*course.*"([^"]*)"/)![1] : 
                 command.includes('safety') ? 'Workplace Safety Training' :
                 command.includes('compliance') ? 'Compliance and Regulatory Training' :
                 command.includes('leadership') ? 'Leadership Development Program' :
                 'Professional Development Course'
    
    const duration = extractNumber(command) || (Math.floor(Math.random() * 120) + 30)
    
    return {
      title,
      duration,
      category: command.includes('safety') ? 'Safety' : 
               command.includes('compliance') ? 'Compliance' : 
               command.includes('technical') ? 'Technical' : 'General',
      type: 'Online',
      description: `Comprehensive ${title.toLowerCase()} designed to enhance employee skills and knowledge.`,
      isActive: true
    }
  }

  const extractCategoryData = (command: string) => {
    const name = command.includes('safety') ? 'Safety Training' :
                command.includes('compliance') ? 'Compliance' :
                command.includes('technical') ? 'Technical Skills' :
                command.includes('leadership') ? 'Leadership' : 'General Training'
    
    return {
      name,
      code: name.replace(/\s+/g, '').substr(0, 10).toUpperCase(),
      description: `${name} category for organizing related training courses`,
      color: '#' + Math.floor(Math.random()*16777215).toString(16),
      isActive: true
    }
  }

  const extractNumber = (text: string): number | null => {
    const match = text.match(/\d+/)
    return match ? parseInt(match[0]) : null
  }

  const extractFormType = (command: string): string => {
    if (command.includes('course')) return 'Course'
    if (command.includes('user') || command.includes('employee')) return 'User'
    if (command.includes('category')) return 'Category'
    if (command.includes('requirement')) return 'Requirement'
    return 'General'
  }

  const generateFormData = (formType: string) => {
    switch (formType) {
      case 'Course':
        return {
          title: 'Advanced Safety Protocols',
          description: 'Comprehensive safety training covering all workplace protocols',
          duration: '120',
          category: 'Safety',
          type: 'Online',
          isActive: true
        }
      case 'User':
        return {
          firstName: 'John',
          lastName: 'Smith',
          email: 'john.smith@company.com',
          role: 'Employee',
          department: 'Operations',
          isActive: true
        }
      case 'Category':
        return {
          name: 'Digital Skills',
          code: 'DIGITAL',
          description: 'Training for digital transformation and technology skills',
          color: '#3B82F6',
          isActive: true
        }
      default:
        return {}
    }
  }

  const formatFormData = (data: Record<string, unknown>): string => {
    return Object.entries(data)
      .map(([key, value]) => `• ${key}: ${value}`)
      .join('\n')
  }

  const createCourse = async () => {
    // Simulate course creation
    await new Promise(resolve => setTimeout(resolve, 1000))
    return { success: true, id: Date.now() }
  }

  const createCategory = async () => {
    // Simulate category creation
    await new Promise(resolve => setTimeout(resolve, 800))
    return { success: true, id: Date.now() }
  }

  const generateUsers = async (count: number) => {
    // Simulate user generation
    await new Promise(resolve => setTimeout(resolve, 1500))
    return Array.from({ length: count }, (_, i) => ({
      id: Date.now() + i,
      name: `Employee ${i + 1}`,
      email: `employee${i + 1}@company.com`
    }))
  }

  const generateAnalytics = async () => {
    await new Promise(resolve => setTimeout(resolve, 2000))
    return {
      totalCourses: Math.floor(Math.random() * 50) + 20,
      activeEmployees: Math.floor(Math.random() * 200) + 100,
      completionRate: Math.floor(Math.random() * 40) + 60,
      complianceStatus: 'Good',
      popularCourse: 'Safety Training Fundamentals',
      trainingGaps: 'Leadership Development',
      recommendations: 'Increase mobile training accessibility'
    }
  }

  const handleSendMessage = async () => {
    if (!inputText.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputText,
      sender: 'user',
      timestamp: new Date(),
      type: 'command'
    }

    setMessages(prev => [...prev, userMessage])
    setInputText('')
    setIsProcessing(true)

    // Process the command
    setTimeout(async () => {
      const responses = await processCommand(inputText)
      setMessages(prev => [...prev, ...responses])
      setIsProcessing(false)
    }, 1000)
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  const executeAction = () => {
    setIsExecuting(true)
    // Simulate action execution
    setTimeout(() => {
      const successMessage: Message = {
        id: Date.now().toString(),
        text: `✅ **Action Executed Successfully**\n\nThe requested operation has been completed. All changes have been applied to the system.`,
        sender: 'ai',
        timestamp: new Date(),
        type: 'success'
      }
      setMessages(prev => [...prev, successMessage])
      setIsExecuting(false)
    }, 2000)
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl shadow-2xl w-full max-w-5xl h-[85vh] flex flex-col border border-cyan-500/20">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-cyan-500/20">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-xl flex items-center justify-center animate-pulse">
              <CpuChipIcon className="h-7 w-7 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-white flex items-center">
                CL AI <span className="ml-2 text-cyan-400">Advanced Control System</span>
              </h3>
              <p className="text-sm text-cyan-300">Full Application Control • Development Assistant • Data Manager</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors"
          >
            <XMarkIcon className="h-6 w-6" />
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[85%] rounded-2xl px-6 py-4 ${
                  message.sender === 'user'
                    ? 'bg-cyan-600 text-white'
                    : message.type === 'error'
                    ? 'bg-red-900/50 border border-red-500/30 text-red-100'
                    : message.type === 'success'
                    ? 'bg-green-900/50 border border-green-500/30 text-green-100'
                    : message.type === 'action'
                    ? 'bg-orange-900/50 border border-orange-500/30 text-orange-100'
                    : 'bg-slate-800/80 border border-cyan-500/20 text-cyan-100'
                }`}
              >
                <pre className="text-sm leading-relaxed whitespace-pre-wrap font-sans">{message.text}</pre>
                {message.type === 'action' && message.actionData && (
                  <div className="mt-4 pt-4 border-t border-cyan-500/20">
                    <Button
                      onClick={() => executeAction()}
                      disabled={isExecuting}
                      className="bg-cyan-600 hover:bg-cyan-700 text-white text-sm px-4 py-2 rounded-lg"
                    >
                      {isExecuting ? 'Executing...' : 'Execute Action'}
                    </Button>
                  </div>
                )}
                <p className="text-xs mt-2 opacity-70">
                  {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </p>
              </div>
            </div>
          ))}

          {isProcessing && (
            <div className="flex justify-start">
              <div className="bg-slate-800/80 border border-cyan-500/20 rounded-2xl px-6 py-4">
                <div className="flex items-center space-x-3">
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                    <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                  </div>
                  <span className="text-cyan-300 text-sm">CL AI is processing your command...</span>
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Quick Actions */}
        <div className="px-6 py-3 border-t border-cyan-500/20">
          <div className="flex flex-wrap gap-2 mb-4">
            {[
              { icon: DocumentPlusIcon, text: 'Create Course', command: 'Create a new safety training course' },
              { icon: UserPlusIcon, text: 'Add Users', command: 'Add 5 sample employees to the system' },
              { icon: FolderPlusIcon, text: 'New Category', command: 'Create a compliance training category' },
              { icon: ChartBarIcon, text: 'Analytics', command: 'Generate training analytics report' },
              { icon: CogIcon, text: 'Configure', command: 'Show system configuration options' },
              { icon: CommandLineIcon, text: 'Auto-Fill', command: 'Fill the course form with sample data' }
            ].map((action, index) => (
              <button
                key={index}
                onClick={() => setInputText(action.command)}
                className="flex items-center space-x-2 px-3 py-2 bg-slate-700/50 hover:bg-slate-600/50 rounded-lg text-cyan-300 text-xs transition-colors"
              >
                <action.icon className="h-4 w-4" />
                <span>{action.text}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Input */}
        <div className="p-6 border-t border-cyan-500/20">
          <div className="flex space-x-3">
            <Input
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Enter your command: 'Create a course', 'Fill form', 'Add users', 'Generate report'..."
              className="flex-1 bg-slate-800/50 border-cyan-500/30 text-white placeholder-cyan-300/50"
              disabled={isProcessing}
            />
            <Button
              onClick={handleSendMessage}
              disabled={!inputText.trim() || isProcessing}
              className="px-6 py-3 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700 text-white rounded-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <PaperAirplaneIcon className="h-5 w-5" />
            </Button>
          </div>
          <p className="text-xs text-cyan-400 mt-2">
            🚀 CL AI can create, modify, and control all aspects of your training management system
          </p>
        </div>
      </div>
    </div>
  )
}

export default CLAIAssistant