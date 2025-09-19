'use client'

import { useState, useRef, useEffect } from 'react'
import { PaperAirplaneIcon, SparklesIcon, XMarkIcon } from '@heroicons/react/24/outline'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'

interface Message {
  id: string
  text: string
  sender: 'user' | 'ai'
  timestamp: Date
}

interface AIAssistantProps {
  isOpen: boolean
  onClose: () => void
}

const AIAssistant: React.FC<AIAssistantProps> = ({ isOpen, onClose }) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: "Hello! I'm your AI Training Assistant. I can help you with training management, course creation, employee development strategies, and more. How can I assist you today?",
      sender: 'ai',
      timestamp: new Date()
    }
  ])
  const [inputText, setInputText] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const getAIResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase()

    // Training management responses
    if (lowerMessage.includes('create') && lowerMessage.includes('course')) {
      return "To create a new course, navigate to Dashboard > Training > Courses and click 'Add Course'. You'll need to specify the course title, description, duration, training type, and category. Would you like me to guide you through the course creation process step by step?"
    }

    if (lowerMessage.includes('training') && lowerMessage.includes('category')) {
      return "Training categories help organize your courses. You can manage them in Dashboard > Categories. I recommend creating categories like 'Safety Training', 'Compliance', 'Technical Skills', 'Leadership Development', and 'Onboarding'. What type of training categories are you planning to implement?"
    }

    if (lowerMessage.includes('employee') && (lowerMessage.includes('assign') || lowerMessage.includes('requirement'))) {
      return "For employee training assignments, use Dashboard > Requirements to set mandatory training for specific roles or departments. You can also use Role Training to assign training based on job positions. Would you like help setting up role-based training requirements?"
    }

    if (lowerMessage.includes('report') || lowerMessage.includes('analytics')) {
      return "Training analytics are available in Dashboard > Training > Analytics. You can track completion rates, identify skill gaps, monitor compliance deadlines, and generate progress reports. What specific metrics would you like to track for your training programs?"
    }

    if (lowerMessage.includes('compliance') || lowerMessage.includes('deadline')) {
      return "For compliance training, I recommend setting up automated reminders in Training Requirements with specific validity periods. You can track upcoming deadlines in the analytics dashboard and send notifications to employees. What compliance training requirements do you need to implement?"
    }

    if (lowerMessage.includes('onboarding') || lowerMessage.includes('new hire')) {
      return "For new hire onboarding, create a dedicated training path in Role Training that includes all essential courses. Consider including company policies, safety training, job-specific skills, and cultural orientation. Would you like help designing an onboarding curriculum?"
    }

    if (lowerMessage.includes('skill') && lowerMessage.includes('gap')) {
      return "To identify skill gaps, use the analytics dashboard to compare required vs completed training by department or role. You can also create assessments and track performance metrics. I can help you design a skill gap analysis framework. What skills are most critical for your organization?"
    }

    if (lowerMessage.includes('trainer') || lowerMessage.includes('instructor')) {
      return "You can manage trainers in Dashboard > Training > Trainers. Assign subject matter experts to specific courses, track their availability, and monitor training effectiveness. Consider creating trainer certification programs. What trainer management challenges are you facing?"
    }

    if (lowerMessage.includes('mobile') || lowerMessage.includes('remote')) {
      return "This training platform is mobile-responsive and supports remote learning. Consider creating bite-sized modules for mobile consumption and implementing progress tracking for remote employees. What remote training strategies would work best for your team?"
    }

    if (lowerMessage.includes('budget') || lowerMessage.includes('cost')) {
      return "To optimize training costs, focus on creating reusable content, leveraging internal experts as trainers, and tracking ROI through performance metrics. Consider blended learning approaches to reduce travel costs. What's your current training budget allocation?"
    }

    // General responses
    if (lowerMessage.includes('help') || lowerMessage.includes('how')) {
      return "I can help you with: 📚 Course creation and management, 👥 Employee training assignments, 📊 Analytics and reporting, ✅ Compliance tracking, 🎯 Skill development planning, 🚀 Onboarding programs. What specific area would you like assistance with?"
    }

    if (lowerMessage.includes('thank')) {
      return "You're welcome! I'm here whenever you need assistance with your training management. Feel free to ask me anything about course creation, employee development, or system features."
    }

    // Default responses
    const defaultResponses = [
      "That's an interesting question about training management! Could you provide more details so I can give you the most helpful guidance?",
      "I'd be happy to help you with that! Can you tell me more about your specific training needs or challenges?",
      "Great question! For the best assistance, could you clarify what aspect of training management you'd like to focus on?",
      "I'm here to help optimize your training programs! What specific goals are you trying to achieve?",
      "Let me help you with that training challenge! Could you share more context about your current situation?"
    ]

    return defaultResponses[Math.floor(Math.random() * defaultResponses.length)]
  }

  const handleSendMessage = async () => {
    if (!inputText.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputText,
      sender: 'user',
      timestamp: new Date()
    }

    setMessages(prev => [...prev, userMessage])
    setInputText('')
    setIsTyping(true)

    // Simulate AI thinking time
    setTimeout(() => {
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: getAIResponse(inputText),
        sender: 'ai',
        timestamp: new Date()
      }
      setMessages(prev => [...prev, aiResponse])
      setIsTyping(false)
    }, 1000 + Math.random() * 2000) // 1-3 seconds delay
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-4xl h-[80vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
              <SparklesIcon className="h-6 w-6 text-white" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900">AI Training Assistant</h3>
              <p className="text-sm text-gray-500">Your intelligent training management helper</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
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
                className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                  message.sender === 'user'
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-900'
                }`}
              >
                <p className="text-sm leading-relaxed">{message.text}</p>
                <p
                  className={`text-xs mt-1 ${
                    message.sender === 'user' ? 'text-blue-100' : 'text-gray-500'
                  }`}
                >
                  {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </p>
              </div>
            </div>
          ))}

          {isTyping && (
            <div className="flex justify-start">
              <div className="bg-gray-100 rounded-2xl px-4 py-3">
                <div className="flex space-x-1">
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="p-6 border-t border-gray-200">
          <div className="flex space-x-3">
            <Input
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Ask me about training management, course creation, compliance, or anything else..."
              className="flex-1"
              disabled={isTyping}
            />
            <Button
              onClick={handleSendMessage}
              disabled={!inputText.trim() || isTyping}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <PaperAirplaneIcon className="h-5 w-5" />
            </Button>
          </div>
          <p className="text-xs text-gray-500 mt-2">
            💡 Try asking: &quot;How do I create a course?&quot;, &quot;Set up compliance training&quot;, or &quot;Track skill gaps&quot;
          </p>
        </div>
      </div>
    </div>
  )
}

export default AIAssistant