'use client'

import { useState, useEffect } from 'react'
import { PlusIcon, MagnifyingGlassIcon, PencilIcon, TrashIcon } from '@heroicons/react/24/outline'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import PageHeader from '@/components/PageHeader'
import RequirementModal from './RequirementModal'
import { useAuth } from '@/contexts/AuthContext'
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
  createdAt: string
  updatedAt: string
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

export default function RequirementsPage() {
  const { user } = useAuth()
  const [requirements, setRequirements] = useState<TrainingRequirement[]>([])
  const [users, setUsers] = useState<User[]>([])
  const [trainingTypes, setTrainingTypes] = useState<TrainingType[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedStatus, setSelectedStatus] = useState('')
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [selectedRequirement, setSelectedRequirement] = useState<TrainingRequirement | null>(null)
  const [isEditing, setIsEditing] = useState(false)

  const statusOptions = ['Pending', 'Completed', 'Overdue']

  // Fetch requirements, users, and training types
  const fetchRequirements = async () => {
    try {
      setLoading(true)
      const response = await apiService.get<{requirements: TrainingRequirement[], pagination: Record<string, unknown>}>('/training-requirements')
      // API returns { requirements: [], pagination: {} }
      setRequirements(response.requirements || [])
    } catch (error) {
      console.error('Error fetching training requirements:', error)
      setRequirements([]) // Ensure it's always an array
    } finally {
      setLoading(false)
    }
  }

  const fetchUsers = async () => {
    try {
      const response = await apiService.get<{users?: User[]} | User[]>('/api/users')
      // API might return { users: [] } or just []
      const users = Array.isArray(response) ? response : (response.users || [])
      setUsers(users)
    } catch (error) {
      console.error('Error fetching users:', error)
      setUsers([]) // Ensure it's always an array
    }
  }

  const fetchTrainingTypes = async () => {
    try {
      const response = await apiService.get<{trainingTypes: TrainingType[], pagination: Record<string, unknown>}>('/training-types')
      // API returns { trainingTypes: [], pagination: {} }
      const trainingTypes = response.trainingTypes || []
      setTrainingTypes(trainingTypes.filter((type: TrainingType) => type.isActive))
    } catch (error) {
      console.error('Error fetching training types:', error)
      setTrainingTypes([]) // Ensure it's always an array
    }
  }

  useEffect(() => {
    fetchRequirements()
    fetchUsers()
    fetchTrainingTypes()
  }, [])

  // Filter requirements based on search term and status
  const filteredRequirements = (requirements || []).filter(requirement => {
    const matchesSearch = 
      `${requirement.user?.firstName || ''} ${requirement.user?.lastName || ''}`.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (requirement.user?.email || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      (requirement.trainingType?.name || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      (requirement.trainingType?.category?.name || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      (requirement.notes || '').toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesStatus = !selectedStatus || requirement.status === selectedStatus
    
    return matchesSearch && matchesStatus
  })

  const handleCreate = () => {
    setSelectedRequirement(null)
    setIsEditing(false)
    setIsModalOpen(true)
  }

  const handleEdit = (requirement: TrainingRequirement) => {
    setSelectedRequirement(requirement)
    setIsEditing(true)
    setIsModalOpen(true)
  }

  const handleDelete = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this training requirement?')) {
      try {
        await apiService.delete(`/training-requirements/${id}`)
        await fetchRequirements() // Refresh the list
      } catch (error) {
        console.error('Error deleting training requirement:', error)
        alert('Error deleting training requirement. Please try again.')
      }
    }
  }

  const handleModalClose = () => {
    setIsModalOpen(false)
    setSelectedRequirement(null)
    setIsEditing(false)
  }

  const handleModalSuccess = () => {
    fetchRequirements() // Refresh the list
    handleModalClose()
  }

  const canManageRequirements = user?.role === 'Admin'

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Pending':
        return 'bg-yellow-100 text-yellow-800'
      case 'Completed':
        return 'bg-green-100 text-green-800'
      case 'Overdue':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString()
  }

  const isOverdue = (dueDate: string, status: string) => {
    return status !== 'Completed' && new Date(dueDate) < new Date()
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <PageHeader
        title="Training Requirements"
        description="Track and manage individual training requirements and completion status."
        showBackButton={true}
        backHref="/dashboard"
        backLabel="Back to Dashboard"
        actions={
          canManageRequirements && (
            <Button onClick={handleCreate} className="inline-flex items-center">
              <PlusIcon className="h-4 w-4 mr-2" />
              Add Requirement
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
              placeholder="Search requirements..."
              value={searchTerm}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          
          <div className="flex items-center space-x-4">
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="border border-gray-300 rounded-md px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="">All Status</option>
              {statusOptions.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
            
            <div className="text-sm text-gray-500">
              {filteredRequirements.length} of {requirements.length} requirements
            </div>
          </div>
        </div>
      </Card>

      {/* Requirements List */}
      <Card className="overflow-hidden">
        {loading ? (
          <div className="p-8 text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-2 text-gray-600">Loading training requirements...</p>
          </div>
        ) : filteredRequirements.length === 0 ? (
          <div className="p-8 text-center">
            <p className="text-gray-600">
              {searchTerm || selectedStatus 
                ? 'No training requirements found matching your filters.' 
                : 'No training requirements available.'}
            </p>
            {canManageRequirements && !searchTerm && !selectedStatus && (
              <Button onClick={handleCreate} className="mt-4">
                <PlusIcon className="h-4 w-4 mr-2" />
                Create your first training requirement
              </Button>
            )}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    User
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Training Type
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Due Date
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Completed Date
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Notes
                  </th>
                  {canManageRequirements && (
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Actions
                    </th>
                  )}
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredRequirements.map((requirement) => (
                  <tr key={requirement._id} className={`hover:bg-gray-50 ${
                    isOverdue(requirement.dueDate, requirement.status) ? 'bg-red-50' : ''
                  }`}>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div>
                        <div className="text-sm font-medium text-gray-900">
                          {requirement.user?.firstName || 'N/A'} {requirement.user?.lastName || ''}
                        </div>
                        <div className="text-sm text-gray-500">{requirement.user?.email || 'N/A'}</div>
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-100 text-purple-800 mt-1">
                          {requirement.user?.role || 'User'}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">{requirement.trainingType?.name || 'N/A'}</div>
                      <div className="text-sm text-gray-500">{requirement.trainingType?.category?.name || 'N/A'}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className={`text-sm ${
                        isOverdue(requirement.dueDate, requirement.status) 
                          ? 'text-red-600 font-medium' 
                          : 'text-gray-900'
                      }`}>
                        {formatDate(requirement.dueDate)}
                        {isOverdue(requirement.dueDate, requirement.status) && (
                          <div className="text-xs text-red-500 mt-1">Overdue</div>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">
                        {requirement.completedDate ? formatDate(requirement.completedDate) : '-'}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span
                        className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(requirement.status)}`}
                      >
                        {requirement.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-gray-900 max-w-xs truncate">
                        {requirement.notes || '-'}
                      </div>
                    </td>
                    {canManageRequirements && (
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <div className="flex items-center justify-end space-x-2">
                          <button
                            onClick={() => handleEdit(requirement)}
                            className="text-blue-600 hover:text-blue-900"
                            title="Edit requirement"
                          >
                            <PencilIcon className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => handleDelete(requirement._id)}
                            className="text-red-600 hover:text-red-900"
                            title="Delete requirement"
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
        <RequirementModal
          isOpen={isModalOpen}
          onClose={handleModalClose}
          onSuccess={handleModalSuccess}
          requirement={selectedRequirement}
          isEditing={isEditing}
          users={users}
          trainingTypes={trainingTypes}
        />
      )}
    </div>
  )
}