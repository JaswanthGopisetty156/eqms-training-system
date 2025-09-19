'use client'

import { useState, useEffect } from 'react'
import { PlusIcon, MagnifyingGlassIcon, PencilIcon, TrashIcon } from '@heroicons/react/24/outline'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import PageHeader from '@/components/PageHeader'
import TrainingTypeModal from './TrainingTypeModal'
import { useAuth } from '@/contexts/AuthContext'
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

export default function TrainingTypesPage() {
  const { user } = useAuth()
  const [trainingTypes, setTrainingTypes] = useState<TrainingType[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [selectedTrainingType, setSelectedTrainingType] = useState<TrainingType | null>(null)
  const [isEditing, setIsEditing] = useState(false)

  // Set up axios defaults
  // Fetch training types and categories
  const fetchTrainingTypes = async () => {
    try {
      setLoading(true)
      const response = await apiService.get<{trainingTypes: TrainingType[], pagination: Record<string, unknown>}>('/training-types')
      // API returns { trainingTypes: [], pagination: {} }
      setTrainingTypes(response.trainingTypes || [])
    } catch (error) {
      console.error('Error fetching training types:', error)
      setTrainingTypes([]) // Ensure it's always an array
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchTrainingTypes()
  }, [])

  // Filter training types based on search term
  const filteredTrainingTypes = (trainingTypes || []).filter(type => {
    const matchesSearch = (type.name || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
                         (type.description || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
                         (type.deliveryMethod || '').toLowerCase().includes(searchTerm.toLowerCase())
    
    return matchesSearch
  })

  const handleCreate = () => {
    setSelectedTrainingType(null)
    setIsEditing(false)
    setIsModalOpen(true)
  }

  const handleEdit = (trainingType: TrainingType) => {
    setSelectedTrainingType(trainingType)
    setIsEditing(true)
    setIsModalOpen(true)
  }

  const handleDelete = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this training type?')) {
      try {
        await apiService.delete(`/training-types/${id}`)
        await fetchTrainingTypes() // Refresh the list
      } catch (error) {
        console.error('Error deleting training type:', error)
        alert('Error deleting training type. Please try again.')
      }
    }
  }

  const handleModalClose = () => {
    setIsModalOpen(false)
    setSelectedTrainingType(null)
    setIsEditing(false)
  }

  const handleModalSuccess = () => {
    fetchTrainingTypes() // Refresh the list
    handleModalClose()
  }

  const canManageTrainingTypes = user?.role === 'Admin'

  return (
    <div className="space-y-6">
      {/* Header */}
      <PageHeader
        title="Training Types"
        description="Manage different types of training within categories."
        showBackButton={true}
        backHref="/dashboard"
        backLabel="Back to Dashboard"
        actions={
          canManageTrainingTypes && (
            <Button onClick={handleCreate} className="inline-flex items-center">
              <PlusIcon className="h-4 w-4 mr-2" />
              Add Training Type
            </Button>
          )
        }
      />

      {/* Search and Filters */}
      <Card className="p-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0 sm:space-x-4">
          <div className="relative flex-1 max-w-md">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <MagnifyingGlassIcon className="h-5 w-5 text-gray-400" />
            </div>
            <Input
              type="text"
              placeholder="Search training types..."
              value={searchTerm}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="text-sm text-gray-500">
              {filteredTrainingTypes.length} of {trainingTypes.length} types
            </div>
          </div>
        </div>
      </Card>

      {/* Training Types List */}
      <Card className="overflow-hidden">
        {loading ? (
          <div className="p-8 text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-2 text-gray-600">Loading training types...</p>
          </div>
        ) : filteredTrainingTypes.length === 0 ? (
          <div className="p-8 text-center">
            <p className="text-gray-600">
              {searchTerm 
                ? 'No training types found matching your search.' 
                : 'No training types available.'}
            </p>
            {canManageTrainingTypes && !searchTerm && (
              <Button onClick={handleCreate} className="mt-4">
                <PlusIcon className="h-4 w-4 mr-2" />
                Create your first training type
              </Button>
            )}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Training Type
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Delivery Method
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
                  {canManageTrainingTypes && (
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Actions
                    </th>
                  )}
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredTrainingTypes.map((trainingType) => (
                  <tr key={trainingType._id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">{trainingType.name}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                        {trainingType.deliveryMethod}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-gray-900">{trainingType.description}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span
                        className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                          trainingType.isActive
                            ? 'bg-green-100 text-green-800'
                            : 'bg-red-100 text-red-800'
                        }`}
                      >
                        {trainingType.isActive ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {new Date(trainingType.createdAt).toLocaleDateString()}
                    </td>
                    {canManageTrainingTypes && (
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <div className="flex items-center justify-end space-x-2">
                          <button
                            onClick={() => handleEdit(trainingType)}
                            className="text-blue-600 hover:text-blue-900"
                          >
                            <PencilIcon className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => handleDelete(trainingType._id)}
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
        <TrainingTypeModal
          isOpen={isModalOpen}
          onClose={handleModalClose}
          onSuccess={handleModalSuccess}
          trainingType={selectedTrainingType}
          isEditing={isEditing}
        />
      )}
    </div>
  )
}