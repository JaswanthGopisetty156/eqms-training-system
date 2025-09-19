'use client'

import { useState, useEffect } from 'react'
import { PlusIcon, MagnifyingGlassIcon, PencilIcon, TrashIcon } from '@heroicons/react/24/outline'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import PageHeader from '@/components/PageHeader'
import CategoryModal from './CategoryModal'
import { useAuth } from '@/contexts/AuthContext'
import { apiService } from '@/lib/api'

interface TrainingCategory {
  _id: string
  code: string
  name: string
  description: string
  color?: string
  isActive: boolean
  sortOrder?: number
  createdAt: string
  updatedAt: string
}

export default function CategoriesPage() {
  const { user } = useAuth()
  const [categories, setCategories] = useState<TrainingCategory[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState<TrainingCategory | null>(null)
  const [isEditing, setIsEditing] = useState(false)

  // Fetch categories
  const fetchCategories = async () => {
    try {
      setLoading(true)
      const response = await apiService.get<{categories: TrainingCategory[], pagination: object}>('/training-categories')
      // API returns { categories: [], pagination: {} }
      setCategories(response.categories || [])
    } catch (error) {
      console.error('Error fetching categories:', error)
      
      // Fallback to mock data for demo
      const mockCategories: TrainingCategory[] = [
        {
          _id: '1',
          code: 'DOC001',
          name: 'Document Control',
          description: 'Standard Operating Procedures and document management',
          color: '#06B6D4',
          isActive: true,
          sortOrder: 1,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        },
        {
          _id: '2', 
          code: 'AUD001',
          name: 'Audit Management',
          description: 'Internal and external audit procedures',
          color: '#8B5CF6',
          isActive: true,
          sortOrder: 2,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        },
        {
          _id: '3',
          code: 'RISK001', 
          name: 'Risk Assessment',
          description: 'Risk identification and mitigation protocols',
          color: '#F59E0B',
          isActive: true,
          sortOrder: 3,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        },
        {
          _id: '4',
          code: 'CAPA001', 
          name: 'CAPA Management',
          description: 'Corrective and Preventive Action procedures',
          color: '#EF4444',
          isActive: true,
          sortOrder: 4,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        },
        {
          _id: '5',
          code: 'CHG001', 
          name: 'Change Control',
          description: 'Process and system change management',
          color: '#6366F1',
          isActive: true,
          sortOrder: 5,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        }
      ]
      setCategories(mockCategories)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchCategories()
  }, [])

  // Filter categories based on search term
  const filteredCategories = (categories || []).filter(category =>
    (category.code || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
    (category.name || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
    (category.description || '').toLowerCase().includes(searchTerm.toLowerCase())
  )

  const handleCreate = () => {
    setSelectedCategory(null)
    setIsEditing(false)
    setIsModalOpen(true)
  }

  const handleEdit = (category: TrainingCategory) => {
    setSelectedCategory(category)
    setIsEditing(true)
    setIsModalOpen(true)
  }

  const handleDelete = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this category?')) {
      try {
        await apiService.delete(`/training-categories/${id}`)
        await fetchCategories() // Refresh the list
      } catch (error) {
        console.error('Error deleting category:', error)
        alert('Error deleting category. Please try again.')
      }
    }
  }

  const handleModalClose = () => {
    setIsModalOpen(false)
    setSelectedCategory(null)
    setIsEditing(false)
  }

  const handleModalSuccess = () => {
    fetchCategories() // Refresh the list
    handleModalClose()
  }

  const canManageCategories = user?.role === 'Admin' || user?.role === 'Trainer'

  return (
    <div className="space-y-6">
      {/* Header */}
      <PageHeader
        title="Training Categories"
        description="Manage training categories to organize your courses effectively."
        showBackButton={true}
        backHref="/dashboard"
        backLabel="Back to Dashboard"
        actions={
          canManageCategories && (
            <Button onClick={handleCreate} className="inline-flex items-center">
              <PlusIcon className="h-4 w-4 mr-2" />
              Add Category
            </Button>
          )
        }
      />

      {/* Search and Filters */}
      <Card className="p-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
          <div className="relative flex-1 max-w-md">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <MagnifyingGlassIcon className="h-5 w-5 text-gray-400" />
            </div>
            <Input
              type="text"
              placeholder="Search categories..."
              value={searchTerm}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <div className="text-sm text-gray-500">
            {filteredCategories.length} of {categories.length} categories
          </div>
        </div>
      </Card>

      {/* Categories List */}
      <Card className="overflow-hidden">
        {loading ? (
          <div className="p-8 text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-2 text-gray-600">Loading categories...</p>
          </div>
        ) : filteredCategories.length === 0 ? (
          <div className="p-8 text-center">
            <p className="text-gray-600">
              {searchTerm ? 'No categories found matching your search.' : 'No categories available.'}
            </p>
            {canManageCategories && !searchTerm && (
              <Button onClick={handleCreate} className="mt-4">
                <PlusIcon className="h-4 w-4 mr-2" />
                Create your first category
              </Button>
            )}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Code
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Category
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Description
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Created
                  </th>
                  {canManageCategories && (
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Actions
                    </th>
                  )}
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredCategories.map((category) => (
                  <tr key={category._id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div 
                          className="w-4 h-4 rounded mr-2" 
                          style={{ backgroundColor: category.color || '#3B82F6' }}
                        ></div>
                        <span className="text-sm font-medium text-gray-900">{category.code}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">{category.name}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-gray-900">{category.description}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span
                        className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                          category.isActive
                            ? 'bg-green-100 text-green-800'
                            : 'bg-red-100 text-red-800'
                        }`}
                      >
                        {category.isActive ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {new Date(category.createdAt).toLocaleDateString()}
                    </td>
                    {canManageCategories && (
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <div className="flex items-center justify-end space-x-2">
                          <button
                            onClick={() => handleEdit(category)}
                            className="text-blue-600 hover:text-blue-900"
                          >
                            <PencilIcon className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => handleDelete(category._id)}
                            className="text-red-600 hover:text-red-900"
                          >
                            <TrashIcon className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      {/* Modal */}
      {isModalOpen && (
        <CategoryModal
          isOpen={isModalOpen}
          onClose={handleModalClose}
          onSuccess={handleModalSuccess}
          category={selectedCategory}
          isEditing={isEditing}
        />
      )}
    </div>
  )
}