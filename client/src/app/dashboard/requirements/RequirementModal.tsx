'use client'

import { useState, useEffect } from 'react'
import { Dialog, Transition } from '@headlessui/react'
import { Fragment } from 'react'
import { XMarkIcon } from '@heroicons/react/24/outline'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { apiService } from '@/lib/api'

interface TrainingRequirement {
  _id: string
  user: {
    _id: string
    firstName: string
    lastName: string
    email: string
    role: string
  }
  trainingType: {
    _id: string
    name: string
    category: {
      _id: string
      name: string
    }
  }
  dueDate: string
  completedDate?: string
  status: 'Pending' | 'Completed' | 'Overdue'
  notes: string
  isActive: boolean
}

interface User {
  _id: string
  firstName: string
  lastName: string
  email: string
  role: string
}

interface TrainingType {
  _id: string
  name: string
  category: {
    _id: string
    name: string
  }
  isActive: boolean
}

interface RequirementModalProps {
  isOpen: boolean
  onClose: () => void
  onSuccess: () => void
  requirement: TrainingRequirement | null
  isEditing: boolean
  users: User[]
  trainingTypes: TrainingType[]
}

interface FormData {
  userId: string
  trainingTypeId: string
  dueDate: string
  completedDate: string
  status: 'Pending' | 'Completed' | 'Overdue'
  notes: string
  isActive: boolean
}

export default function RequirementModal({
  isOpen,
  onClose,
  onSuccess,
  requirement,
  isEditing,
  users,
  trainingTypes
}: RequirementModalProps) {
  const [formData, setFormData] = useState<FormData>({
    userId: '',
    trainingTypeId: '',
    dueDate: '',
    completedDate: '',
    status: 'Pending',
    notes: '',
    isActive: true
  })
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState<Partial<FormData>>({})

  // Initialize form data when requirement changes
  useEffect(() => {
    if (isEditing && requirement) {
      setFormData({
        userId: requirement.user._id,
        trainingTypeId: requirement.trainingType._id,
        dueDate: requirement.dueDate.split('T')[0], // Format for date input
        completedDate: requirement.completedDate ? requirement.completedDate.split('T')[0] : '',
        status: requirement.status,
        notes: requirement.notes,
        isActive: requirement.isActive
      })
    } else {
      // Set default due date to 30 days from now
      const defaultDueDate = new Date()
      defaultDueDate.setDate(defaultDueDate.getDate() + 30)
      
      setFormData({
        userId: users.length > 0 ? users[0]._id : '',
        trainingTypeId: trainingTypes.length > 0 ? trainingTypes[0]._id : '',
        dueDate: defaultDueDate.toISOString().split('T')[0],
        completedDate: '',
        status: 'Pending',
        notes: '',
        isActive: true
      })
    }
    setErrors({})
  }, [requirement, isEditing, isOpen, users, trainingTypes])

  // Validate form
  const validateForm = (): boolean => {
    const newErrors: Partial<FormData> = {}

    if (!formData.userId) {
      newErrors.userId = 'User is required'
    }

    if (!formData.trainingTypeId) {
      newErrors.trainingTypeId = 'Training type is required'
    }

    if (!formData.dueDate) {
      newErrors.dueDate = 'Due date is required'
    }

    if (formData.status === 'Completed' && !formData.completedDate) {
      newErrors.completedDate = 'Completed date is required when status is Completed'
    }

    if (formData.completedDate && formData.dueDate && formData.completedDate < formData.dueDate) {
      newErrors.completedDate = 'Completed date cannot be before due date'
    }

    if (!formData.notes.trim()) {
      newErrors.notes = 'Notes are required'
    } else if (formData.notes.trim().length < 10) {
      newErrors.notes = 'Notes must be at least 10 characters'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) {
      return
    }

    setLoading(true)

    try {
      const payload = {
        user: formData.userId,
        trainingType: formData.trainingTypeId,
        dueDate: formData.dueDate,
        completedDate: formData.completedDate || undefined,
        status: formData.status,
        notes: formData.notes.trim(),
        isActive: formData.isActive
      }

      if (isEditing && requirement) {
        await apiService.put(`/training-requirements/${requirement._id}`, payload)
      } else {
        await apiService.post('/training-requirements', payload)
      }

      onSuccess()
    } catch (error: unknown) {
      console.error('Error saving training requirement:', error)
      if (error && typeof error === 'object' && 'response' in error && error.response && typeof error.response === 'object' && 'data' in error.response && error.response.data && typeof error.response.data === 'object' && 'message' in error.response.data) {
        alert(`Error: ${error.response.data.message}`)
      } else {
        alert('Error saving training requirement. Please try again.')
      }
    } finally {
      setLoading(false)
    }
  }

  // Handle input changes
  const handleChange = (field: keyof FormData, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }))
    
    // Auto-clear completed date if status is not Completed
    if (field === 'status' && value !== 'Completed') {
      setFormData(prev => ({ ...prev, completedDate: '' }))
    }
    
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }))
    }
  }

  return (
    <Transition appear show={isOpen} as={Fragment}>
      <Dialog as="div" className="relative z-50" onClose={onClose}>
        <Transition.Child
          as={Fragment}
          enter="ease-out duration-300"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in duration-200"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-black bg-opacity-25" />
        </Transition.Child>

        <div className="fixed inset-0 overflow-y-auto">
          <div className="flex min-h-full items-center justify-center p-4 text-center">
            <Transition.Child
              as={Fragment}
              enter="ease-out duration-300"
              enterFrom="opacity-0 scale-95"
              enterTo="opacity-100 scale-100"
              leave="ease-in duration-200"
              leaveFrom="opacity-100 scale-100"
              leaveTo="opacity-0 scale-95"
            >
              <Dialog.Panel className="w-full max-w-lg transform overflow-hidden rounded-2xl bg-white p-6 text-left align-middle shadow-xl transition-all">
                <div className="flex items-center justify-between mb-4">
                  <Dialog.Title as="h3" className="text-lg font-medium leading-6 text-gray-900">
                    {isEditing ? 'Edit Training Requirement' : 'Create Training Requirement'}
                  </Dialog.Title>
                  <button
                    type="button"
                    className="text-gray-400 hover:text-gray-600"
                    onClick={onClose}
                  >
                    <XMarkIcon className="h-6 w-6" />
                  </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* User and Training Type */}
                  <div className="grid grid-cols-1 gap-4">
                    <div>
                      <label htmlFor="userId" className="block text-sm font-medium text-gray-700 mb-1">
                        User *
                      </label>
                      <select
                        id="userId"
                        value={formData.userId}
                        onChange={(e) => handleChange('userId', e.target.value)}
                        className={`w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                          errors.userId ? 'border-red-300' : 'border-gray-300'
                        }`}
                      >
                        <option value="">Select a user</option>
                        {users.map((user) => (
                          <option key={user._id} value={user._id}>
                            {user.firstName} {user.lastName} ({user.role})
                          </option>
                        ))}
                      </select>
                      {errors.userId && (
                        <p className="mt-1 text-sm text-red-600">{errors.userId}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="trainingTypeId" className="block text-sm font-medium text-gray-700 mb-1">
                        Training Type *
                      </label>
                      <select
                        id="trainingTypeId"
                        value={formData.trainingTypeId}
                        onChange={(e) => handleChange('trainingTypeId', e.target.value)}
                        className={`w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                          errors.trainingTypeId ? 'border-red-300' : 'border-gray-300'
                        }`}
                      >
                        <option value="">Select training type</option>
                        {trainingTypes.map((type) => (
                          <option key={type._id} value={type._id}>
                            {type.category?.name || 'N/A'} - {type.name || 'N/A'}
                          </option>
                        ))}
                      </select>
                      {errors.trainingTypeId && (
                        <p className="mt-1 text-sm text-red-600">{errors.trainingTypeId}</p>
                      )}
                    </div>
                  </div>

                  {/* Dates and Status */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="dueDate" className="block text-sm font-medium text-gray-700 mb-1">
                        Due Date *
                      </label>
                      <Input
                        id="dueDate"
                        type="date"
                        value={formData.dueDate}
                        onChange={(e) => handleChange('dueDate', e.target.value)}
                        className={errors.dueDate ? 'border-red-300' : ''}
                      />
                      {errors.dueDate && (
                        <p className="mt-1 text-sm text-red-600">{errors.dueDate}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="status" className="block text-sm font-medium text-gray-700 mb-1">
                        Status *
                      </label>
                      <select
                        id="status"
                        value={formData.status}
                        onChange={(e) => handleChange('status', e.target.value as 'Pending' | 'Completed' | 'Overdue')}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      >
                        <option value="Pending">Pending</option>
                        <option value="Completed">Completed</option>
                        <option value="Overdue">Overdue</option>
                      </select>
                    </div>
                  </div>

                  {/* Completed Date */}
                  {formData.status === 'Completed' && (
                    <div>
                      <label htmlFor="completedDate" className="block text-sm font-medium text-gray-700 mb-1">
                        Completed Date *
                      </label>
                      <Input
                        id="completedDate"
                        type="date"
                        value={formData.completedDate}
                        onChange={(e) => handleChange('completedDate', e.target.value)}
                        className={errors.completedDate ? 'border-red-300' : ''}
                      />
                      {errors.completedDate && (
                        <p className="mt-1 text-sm text-red-600">{errors.completedDate}</p>
                      )}
                    </div>
                  )}

                  {/* Notes */}
                  <div>
                    <label htmlFor="notes" className="block text-sm font-medium text-gray-700 mb-1">
                      Notes *
                    </label>
                    <textarea
                      id="notes"
                      rows={3}
                      value={formData.notes}
                      onChange={(e) => handleChange('notes', e.target.value)}
                      placeholder="Add notes about this training requirement"
                      className={`w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                        errors.notes ? 'border-red-300' : 'border-gray-300'
                      }`}
                    />
                    {errors.notes && (
                      <p className="mt-1 text-sm text-red-600">{errors.notes}</p>
                    )}
                  </div>

                  {/* Active Status */}
                  <div className="flex items-center">
                    <input
                      id="isActive"
                      type="checkbox"
                      checked={formData.isActive}
                      onChange={(e) => handleChange('isActive', e.target.checked)}
                      className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                    />
                    <label htmlFor="isActive" className="ml-2 block text-sm text-gray-900">
                      Active
                    </label>
                  </div>

                  {/* Form Actions */}
                  <div className="flex justify-end space-x-3 pt-4">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={onClose}
                      disabled={loading}
                    >
                      Cancel
                    </Button>
                    <Button
                      type="submit"
                      disabled={loading}
                    >
                      {loading ? (
                        <span className="flex items-center">
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                          Saving...
                        </span>
                      ) : (
                        isEditing ? 'Update Requirement' : 'Create Requirement'
                      )}
                    </Button>
                  </div>
                </form>
              </Dialog.Panel>
            </Transition.Child>
          </div>
        </div>
      </Dialog>
    </Transition>
  )
}