'use client'

import { useState, useEffect } from 'react'
import { Dialog, Transition } from '@headlessui/react'
import { Fragment } from 'react'
import { XMarkIcon } from '@heroicons/react/24/outline'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { apiService } from '@/lib/api'

interface TrainingType {
  _id: string
  code: string
  name: string
  description: string
  deliveryMethod: string
  duration: {
    value: number
    unit: string
  }
  maxParticipants: number
  requiresAssessment: boolean
  passingScore?: number
  isActive: boolean
  createdAt: string
  updatedAt: string
}

interface TrainingTypeModalProps {
  isOpen: boolean
  onClose: () => void
  onSuccess: () => void
  trainingType: TrainingType | null
  isEditing: boolean
}

interface FormData {
  code: string
  name: string
  description: string
  deliveryMethod: string
  isActive: boolean
}

interface FormErrors {
  code?: string
  name?: string
  description?: string
  deliveryMethod?: string
  isActive?: string
}

export default function TrainingTypeModal({
  isOpen,
  onClose,
  onSuccess,
  trainingType,
  isEditing
}: TrainingTypeModalProps) {
  const [formData, setFormData] = useState<FormData>({
    code: '',
    name: '',
    description: '',
    deliveryMethod: 'Instructor-led',
    isActive: true
  })
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState<FormErrors>({})

  // Initialize form data when training type changes
  useEffect(() => {
    if (isEditing && trainingType) {
      setFormData({
        code: trainingType.code,
        name: trainingType.name,
        description: trainingType.description,
        deliveryMethod: trainingType.deliveryMethod,
        isActive: trainingType.isActive
      })
    } else {
      setFormData({
        code: '',
        name: '',
        description: '',
        deliveryMethod: 'Instructor-led',
        isActive: true
      })
    }
    setErrors({})
  }, [trainingType, isEditing, isOpen])

  // Validate form
  const validateForm = (): boolean => {
    const newErrors: FormErrors = {}

    if (!formData.code.trim()) {
      newErrors.code = 'Training type code is required'
    } else if (formData.code.trim().length < 2) {
      newErrors.code = 'Training type code must be at least 2 characters'
    }

    if (!formData.name.trim()) {
      newErrors.name = 'Training type name is required'
    } else if (formData.name.trim().length < 2) {
      newErrors.name = 'Training type name must be at least 2 characters'
    }

    if (!formData.description.trim()) {
      newErrors.description = 'Description is required'
    } else if (formData.description.trim().length < 10) {
      newErrors.description = 'Description must be at least 10 characters'
    }

    if (!formData.deliveryMethod) {
      newErrors.deliveryMethod = 'Delivery method is required'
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
        code: formData.code.trim(),
        name: formData.name.trim(),
        description: formData.description.trim(),
        deliveryMethod: formData.deliveryMethod,
        isActive: formData.isActive
      }

      if (isEditing && trainingType) {
        await apiService.put(`/training-types/${trainingType._id}`, payload)
      } else {
        await apiService.post('/training-types', payload)
      }

      onSuccess()
    } catch (error: unknown) {
      console.error('Error saving training type:', error)
      if (error && typeof error === 'object' && 'response' in error && error.response && typeof error.response === 'object' && 'data' in error.response && error.response.data && typeof error.response.data === 'object' && 'message' in error.response.data) {
        alert(`Error: ${error.response.data.message}`)
      } else {
        alert('Error saving training type. Please try again.')
      }
    } finally {
      setLoading(false)
    }
  }

  // Handle input changes
  const handleChange = (field: keyof FormData, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }))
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
              <Dialog.Panel className="w-full max-w-md transform overflow-hidden rounded-2xl bg-white p-6 text-left align-middle shadow-xl transition-all">
                <div className="flex items-center justify-between mb-4">
                  <Dialog.Title as="h3" className="text-lg font-medium leading-6 text-gray-900">
                    {isEditing ? 'Edit Training Type' : 'Create New Training Type'}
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
                  {/* Training Type Name */}
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                      Training Type Name *
                    </label>
                    <Input
                      id="name"
                      type="text"
                      value={formData.name}
                      onChange={(e) => handleChange('name', e.target.value)}
                      placeholder="Enter training type name"
                      className={errors.name ? 'border-red-300' : ''}
                    />
                    {errors.name && (
                      <p className="mt-1 text-sm text-red-600">{errors.name}</p>
                    )}
                  </div>

                  {/* Code */}
                  <div>
                    <label htmlFor="code" className="block text-sm font-medium text-gray-700 mb-1">
                      Code *
                    </label>
                    <input
                      type="text"
                      id="code"
                      value={formData.code}
                      onChange={(e) => handleChange('code', e.target.value)}
                      className={`w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                        errors.code ? 'border-red-300' : 'border-gray-300'
                      }`}
                      placeholder="Enter training type code"
                    />
                    {errors.code && (
                      <p className="mt-1 text-sm text-red-600">{errors.code}</p>
                    )}
                  </div>

                  {/* Delivery Method */}
                  <div>
                    <label htmlFor="deliveryMethod" className="block text-sm font-medium text-gray-700 mb-1">
                      Delivery Method *
                    </label>
                    <select
                      id="deliveryMethod"
                      value={formData.deliveryMethod}
                      onChange={(e) => handleChange('deliveryMethod', e.target.value)}
                      className={`w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                        errors.deliveryMethod ? 'border-red-300' : 'border-gray-300'
                      }`}
                    >
                      <option value="Instructor-led">Instructor-led</option>
                      <option value="Self-paced">Self-paced</option>
                      <option value="Webinar">Webinar</option>
                      <option value="On-the-job">On-the-job</option>
                      <option value="Blended">Blended</option>
                      <option value="Virtual Classroom">Virtual Classroom</option>
                    </select>
                    {errors.deliveryMethod && (
                      <p className="mt-1 text-sm text-red-600">{errors.deliveryMethod}</p>
                    )}
                  </div>

                  {/* Description */}
                  <div>
                    <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">
                      Description *
                    </label>
                    <textarea
                      id="description"
                      rows={3}
                      value={formData.description}
                      onChange={(e) => handleChange('description', e.target.value)}
                      placeholder="Enter training type description"
                      className={`w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                        errors.description ? 'border-red-300' : 'border-gray-300'
                      }`}
                    />
                    {errors.description && (
                      <p className="mt-1 text-sm text-red-600">{errors.description}</p>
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
                        isEditing ? 'Update Training Type' : 'Create Training Type'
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