'use client'

import { useState, useEffect } from 'react'
import { Dialog, Transition } from '@headlessui/react'
import { Fragment } from 'react'
import { XMarkIcon } from '@heroicons/react/24/outline'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { apiService } from '@/lib/api'

interface RoleTraining {
  _id: string
  role: string
  trainingType: {
    _id: string
    name: string
    category: {
      _id: string
      name: string
    }
  }
  isRequired: boolean
  validityPeriod: number
  description: string
  isActive: boolean
  createdAt: string
  updatedAt: string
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

interface RoleTrainingModalProps {
  isOpen: boolean
  onClose: () => void
  onSuccess: () => void
  roleTraining: RoleTraining | null
  isEditing: boolean
  trainingTypes: TrainingType[]
  availableRoles: string[]
}

interface FormData {
  role: string
  trainingTypeId: string
  isRequired: boolean
  validityPeriod: number
  description: string
  isActive: boolean
}

interface FormErrors {
  role?: string
  trainingTypeId?: string
  isRequired?: string
  validityPeriod?: string
  description?: string
  isActive?: string
}

export default function RoleTrainingModal({
  isOpen,
  onClose,
  onSuccess,
  roleTraining,
  isEditing,
  trainingTypes,
  availableRoles
}: RoleTrainingModalProps) {
  const [formData, setFormData] = useState<FormData>({
    role: '',
    trainingTypeId: '',
    isRequired: true,
    validityPeriod: 12,
    description: '',
    isActive: true
  })
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState<FormErrors>({})

  // Initialize form data when role training changes
  useEffect(() => {
    if (isEditing && roleTraining) {
      setFormData({
        role: roleTraining.role,
        trainingTypeId: roleTraining.trainingType._id,
        isRequired: roleTraining.isRequired,
        validityPeriod: roleTraining.validityPeriod,
        description: roleTraining.description,
        isActive: roleTraining.isActive
      })
    } else {
      setFormData({
        role: availableRoles.length > 0 ? availableRoles[0] : '',
        trainingTypeId: trainingTypes.length > 0 ? trainingTypes[0]._id : '',
        isRequired: true,
        validityPeriod: 12,
        description: '',
        isActive: true
      })
    }
    setErrors({})
  }, [roleTraining, isEditing, isOpen, trainingTypes, availableRoles])

  // Validate form
  const validateForm = (): boolean => {
    const newErrors: FormErrors = {}

    if (!formData.role) {
      newErrors.role = 'Role is required'
    }

    if (!formData.trainingTypeId) {
      newErrors.trainingTypeId = 'Training type is required'
    }

    if (!formData.description.trim()) {
      newErrors.description = 'Description is required'
    } else if (formData.description.trim().length < 10) {
      newErrors.description = 'Description must be at least 10 characters'
    }

    if (formData.validityPeriod < 0) {
      newErrors.validityPeriod = 'Validity period cannot be negative'
    } else if (formData.validityPeriod > 120) {
      newErrors.validityPeriod = 'Validity period cannot exceed 10 years (120 months)'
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
        role: formData.role,
        trainingType: formData.trainingTypeId,
        isRequired: formData.isRequired,
        validityPeriod: formData.validityPeriod,
        description: formData.description.trim(),
        isActive: formData.isActive
      }

      if (isEditing && roleTraining) {
        await apiService.put(`/role-trainings/${roleTraining._id}`, payload)
      } else {
        await apiService.post('/role-trainings', payload)
      }

      onSuccess()
    } catch (error: unknown) {
      console.error('Error saving role training:', error)
      if (error && typeof error === 'object' && 'response' in error && error.response && typeof error.response === 'object' && 'data' in error.response && error.response.data && typeof error.response.data === 'object' && 'message' in error.response.data) {
        alert(`Error: ${error.response.data.message}`)
      } else {
        alert('Error saving role training mapping. Please try again.')
      }
    } finally {
      setLoading(false)
    }
  }

  // Handle input changes
  const handleChange = (field: keyof FormData, value: string | number | boolean) => {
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
                    {isEditing ? 'Edit Role Training' : 'Create Role Training Mapping'}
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
                  {/* Role and Training Type */}
                  <div className="grid grid-cols-1 gap-4">
                    <div>
                      <label htmlFor="role" className="block text-sm font-medium text-gray-700 mb-1">
                        Role *
                      </label>
                      <select
                        id="role"
                        value={formData.role}
                        onChange={(e) => handleChange('role', e.target.value)}
                        className={`w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                          errors.role ? 'border-red-300' : 'border-gray-300'
                        }`}
                      >
                        <option value="">Select a role</option>
                        {availableRoles.map((role) => (
                          <option key={role} value={role}>
                            {role}
                          </option>
                        ))}
                      </select>
                      {errors.role && (
                        <p className="mt-1 text-sm text-red-600">{errors.role}</p>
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

                  {/* Validity Period */}
                  <div>
                    <label htmlFor="validityPeriod" className="block text-sm font-medium text-gray-700 mb-1">
                      Validity Period (months) *
                    </label>
                    <Input
                      id="validityPeriod"
                      type="number"
                      min="0"
                      max="120"
                      value={formData.validityPeriod}
                      onChange={(e) => handleChange('validityPeriod', parseInt(e.target.value) || 0)}
                      placeholder="12"
                      className={errors.validityPeriod ? 'border-red-300' : ''}
                    />
                    <p className="mt-1 text-xs text-gray-500">
                      Set to 0 for no expiry. Maximum 120 months (10 years).
                    </p>
                    {errors.validityPeriod && (
                      <p className="mt-1 text-sm text-red-600">{errors.validityPeriod}</p>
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
                      placeholder="Describe why this training is needed for this role"
                      className={`w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                        errors.description ? 'border-red-300' : 'border-gray-300'
                      }`}
                    />
                    {errors.description && (
                      <p className="mt-1 text-sm text-red-600">{errors.description}</p>
                    )}
                  </div>

                  {/* Options */}
                  <div className="space-y-3">
                    <div className="flex items-center">
                      <input
                        id="isRequired"
                        type="checkbox"
                        checked={formData.isRequired}
                        onChange={(e) => handleChange('isRequired', e.target.checked)}
                        className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                      />
                      <label htmlFor="isRequired" className="ml-2 block text-sm text-gray-900">
                        Required Training
                      </label>
                    </div>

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
                        isEditing ? 'Update Role Training' : 'Create Role Training'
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