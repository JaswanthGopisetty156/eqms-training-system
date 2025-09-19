'use client'

import { useState, useEffect } from 'react'
import { Dialog, Transition } from '@headlessui/react'
import { Fragment } from 'react'
import { XMarkIcon } from '@heroicons/react/24/outline'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { apiService } from '@/lib/api'

interface TrainingCategory {
  _id: string
  code: string
  name: string
  description: string
  color: string
  isActive: boolean
  sortOrder: number
  createdAt: string
  updatedAt: string
}

interface CategoryModalProps {
  isOpen: boolean
  onClose: () => void
  onSuccess: () => void
  category: TrainingCategory | null
  isEditing: boolean
}

interface FormData {
  code: string
  name: string
  description: string
  color: string
  isActive: boolean
  sortOrder: number
}

interface FormErrors {
  code?: string
  name?: string
  description?: string
  color?: string
  sortOrder?: string
}

const colorOptions = [
  { name: 'Emerald', value: '#10b981' },
  { name: 'Blue', value: '#3b82f6' },
  { name: 'Purple', value: '#8b5cf6' },
  { name: 'Pink', value: '#ec4899' },
  { name: 'Red', value: '#ef4444' },
  { name: 'Orange', value: '#f59e0b' },
  { name: 'Yellow', value: '#eab308' },
  { name: 'Green', value: '#22c55e' },
  { name: 'Teal', value: '#14b8a6' },
  { name: 'Indigo', value: '#6366f1' },
  { name: 'Gray', value: '#6b7280' },
  { name: 'Slate', value: '#64748b' }
]

export default function CategoryModal({
  isOpen,
  onClose,
  onSuccess,
  category,
  isEditing
}: CategoryModalProps) {
  const [formData, setFormData] = useState<FormData>({
    code: '',
    name: '',
    description: '',
    color: '#10b981',
    isActive: true,
    sortOrder: 1
  })
  const [errors, setErrors] = useState<FormErrors>({})
  const [loading, setLoading] = useState(false)

  // Initialize form data when category changes
  useEffect(() => {
    if (category && isEditing) {
      setFormData({
        code: category.code || '',
        name: category.name || '',
        description: category.description || '',
        color: category.color || '#10b981',
        isActive: category.isActive !== undefined ? category.isActive : true,
        sortOrder: category.sortOrder || 1
      })
    } else {
      setFormData({
        code: '',
        name: '',
        description: '',
        color: '#10b981',
        isActive: true,
        sortOrder: 1
      })
    }
    setErrors({})
  }, [category, isEditing, isOpen])

  const handleInputChange = (field: keyof FormData, value: string | boolean | number) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
    
    // Clear error when user starts typing
    if (errors[field as keyof FormErrors]) {
      setErrors(prev => ({
        ...prev,
        [field]: undefined
      }))
    }
  }

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {}

    // Code validation
    if (!formData.code.trim()) {
      newErrors.code = 'Category code is required'
    } else if (formData.code.length > 10) {
      newErrors.code = 'Category code must be 10 characters or less'
    } else if (!/^[A-Z0-9_-]+$/.test(formData.code.toUpperCase())) {
      newErrors.code = 'Category code can only contain letters, numbers, hyphens, and underscores'
    }

    // Name validation
    if (!formData.name.trim()) {
      newErrors.name = 'Category name is required'
    } else if (formData.name.length > 100) {
      newErrors.name = 'Category name must be 100 characters or less'
    }

    // Description validation
    if (formData.description && formData.description.length > 500) {
      newErrors.description = 'Description must be 500 characters or less'
    }

    // Sort order validation
    if (formData.sortOrder < 0) {
      newErrors.sortOrder = 'Sort order must be a positive number'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!validateForm()) {
      return
    }

    try {
      setLoading(true)
      
      const submitData = {
        ...formData,
        code: formData.code.toUpperCase().trim()
      }

      if (isEditing && category) {
        await apiService.put(`/training-categories/${category._id}`, submitData)
      } else {
        await apiService.post('/training-categories', submitData)
      }

      onSuccess()
    } catch (error: unknown) {
      console.error('Error saving category:', error)
      
      // Handle specific API errors
      let errorMessage = 'Error saving category. Please try again.'
      if (error && typeof error === 'object' && 'response' in error) {
        const axiosError = error as { response?: { data?: { message?: string } } }
        if (axiosError.response?.data?.message) {
          if (axiosError.response.data.message.includes('code already exists')) {
            setErrors({ code: 'This category code already exists' })
            return
          } else {
            errorMessage = axiosError.response.data.message
          }
        }
      }
      alert(errorMessage)
    } finally {
      setLoading(false)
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
          <div className="fixed inset-0 bg-black/25 backdrop-blur-sm" />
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
              <Dialog.Panel className="w-full max-w-md transform overflow-hidden rounded-2xl bg-white/95 backdrop-blur-sm p-6 text-left align-middle shadow-xl transition-all border border-emerald-200">
                <div className="flex items-center justify-between mb-6">
                  <Dialog.Title as="h3" className="text-lg font-semibold text-emerald-900">
                    {isEditing ? 'Edit Training Category' : 'Create Training Category'}
                  </Dialog.Title>
                  <button
                    onClick={onClose}
                    className="rounded-lg p-1.5 text-emerald-500 hover:bg-emerald-50 transition-colors"
                  >
                    <XMarkIcon className="h-5 w-5" />
                  </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Category Code */}
                  <div>
                    <label htmlFor="code" className="block text-sm font-medium text-emerald-900 mb-1">
                      Category Code <span className="text-red-500">*</span>
                    </label>
                    <Input
                      id="code"
                      type="text"
                      value={formData.code}
                      onChange={(e) => handleInputChange('code', e.target.value.toUpperCase())}
                      className={`w-full ${errors.code ? 'border-red-300 focus:ring-red-500 focus:border-red-500' : 'border-emerald-300 focus:ring-emerald-500 focus:border-emerald-500'}`}
                      placeholder="e.g., TECH001"
                      maxLength={10}
                    />
                    {errors.code && <p className="mt-1 text-xs text-red-600">{errors.code}</p>}
                  </div>

                  {/* Category Name */}
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-emerald-900 mb-1">
                      Category Name <span className="text-red-500">*</span>
                    </label>
                    <Input
                      id="name"
                      type="text"
                      value={formData.name}
                      onChange={(e) => handleInputChange('name', e.target.value)}
                      className={`w-full ${errors.name ? 'border-red-300 focus:ring-red-500 focus:border-red-500' : 'border-emerald-300 focus:ring-emerald-500 focus:border-emerald-500'}`}
                      placeholder="e.g., Technical Training"
                      maxLength={100}
                    />
                    {errors.name && <p className="mt-1 text-xs text-red-600">{errors.name}</p>}
                  </div>

                  {/* Description */}
                  <div>
                    <label htmlFor="description" className="block text-sm font-medium text-emerald-900 mb-1">
                      Description
                    </label>
                    <textarea
                      id="description"
                      value={formData.description}
                      onChange={(e) => handleInputChange('description', e.target.value)}
                      rows={3}
                      className={`w-full rounded-lg border ${errors.description ? 'border-red-300 focus:ring-red-500 focus:border-red-500' : 'border-emerald-300 focus:ring-emerald-500 focus:border-emerald-500'} px-3 py-2 text-sm focus:outline-none focus:ring-2`}
                      placeholder="Brief description of this category..."
                      maxLength={500}
                    />
                    {errors.description && <p className="mt-1 text-xs text-red-600">{errors.description}</p>}
                    <p className="mt-1 text-xs text-emerald-600">{formData.description.length}/500 characters</p>
                  </div>

                  {/* Color Selection */}
                  <div>
                    <label className="block text-sm font-medium text-emerald-900 mb-2">
                      Category Color
                    </label>
                    <div className="grid grid-cols-6 gap-2">
                      {colorOptions.map((colorOption) => (
                        <button
                          key={colorOption.value}
                          type="button"
                          onClick={() => handleInputChange('color', colorOption.value)}
                          className={`w-10 h-10 rounded-lg border-2 transition-all ${
                            formData.color === colorOption.value
                              ? 'border-emerald-600 scale-110'
                              : 'border-gray-300 hover:border-emerald-400'
                          }`}
                          style={{ backgroundColor: colorOption.value }}
                          title={colorOption.name}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Sort Order */}
                  <div className="flex space-x-4">
                    <div className="flex-1">
                      <label htmlFor="sortOrder" className="block text-sm font-medium text-emerald-900 mb-1">
                        Sort Order
                      </label>
                      <Input
                        id="sortOrder"
                        type="number"
                        min="0"
                        value={formData.sortOrder}
                        onChange={(e) => handleInputChange('sortOrder', parseInt(e.target.value) || 0)}
                        className={`w-full ${errors.sortOrder ? 'border-red-300 focus:ring-red-500 focus:border-red-500' : 'border-emerald-300 focus:ring-emerald-500 focus:border-emerald-500'}`}
                      />
                      {errors.sortOrder && <p className="mt-1 text-xs text-red-600">{errors.sortOrder}</p>}
                    </div>

                    {/* Active Status */}
                    <div className="flex items-end pb-2">
                      <label className="flex items-center space-x-2">
                        <input
                          type="checkbox"
                          checked={formData.isActive}
                          onChange={(e) => handleInputChange('isActive', e.target.checked)}
                          className="rounded border-emerald-300 text-emerald-600 focus:ring-emerald-500"
                        />
                        <span className="text-sm font-medium text-emerald-900">Active</span>
                      </label>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex justify-end space-x-3 pt-4">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={onClose}
                      disabled={loading}
                      className="border-emerald-300 text-emerald-700 hover:bg-emerald-50"
                    >
                      Cancel
                    </Button>
                    <Button
                      type="submit"
                      disabled={loading}
                      className="bg-emerald-600 hover:bg-emerald-700 text-white"
                    >
                      {loading ? 'Saving...' : (isEditing ? 'Update Category' : 'Create Category')}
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
