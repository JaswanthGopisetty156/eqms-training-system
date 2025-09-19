'use client'

import { useState, useEffect } from 'react'
import { PlusIcon, MagnifyingGlassIcon, PencilIcon, TrashIcon } from '@heroicons/react/24/outline'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import PageHeader from '@/components/PageHeader'
import RoleTrainingModal from './RoleTrainingModal'
import { useAuth } from '@/contexts/AuthContext'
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

export default function RoleTrainingPage() {
  const { user } = useAuth()
  const [roleTrainings, setRoleTrainings] = useState<RoleTraining[]>([])
  const [trainingTypes, setTrainingTypes] = useState<TrainingType[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedRole, setSelectedRole] = useState('')
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [selectedRoleTraining, setSelectedRoleTraining] = useState<RoleTraining | null>(null)
  const [isEditing, setIsEditing] = useState(false)

  const availableRoles = ['Admin', 'Trainer', 'User', 'Manager', 'Quality Specialist', 'Operator']

  // Fetch role trainings and training types
  const fetchRoleTrainings = async () => {
    try {
      setLoading(true)
      const response = await apiService.get<{roleTrainings: RoleTraining[], pagination: Record<string, unknown>}>('/role-trainings')
      // API returns { roleTrainings: [], pagination: {} }
      setRoleTrainings(response.roleTrainings || [])
    } catch (error) {
      console.error('Error fetching role trainings:', error)
      setRoleTrainings([]) // Ensure it's always an array
    } finally {
      setLoading(false)
    }
  }

  const fetchTrainingTypes = async () => {
    try {
      const response = await apiService.get<{trainingTypes: TrainingType[], pagination: Record<string, unknown>}>('/training-types')
      setTrainingTypes(response.trainingTypes?.filter((type: TrainingType) => type.isActive) || [])
    } catch (error) {
      console.error('Error fetching training types:', error)
    }
  }

  useEffect(() => {
    fetchRoleTrainings()
    fetchTrainingTypes()
  }, [])

  // Filter role trainings based on search term and role
  const filteredRoleTrainings = roleTrainings.filter(roleTraining => {
    const matchesSearch = roleTraining.role?.toLowerCase()?.includes(searchTerm.toLowerCase()) ||
                         roleTraining.trainingType?.name?.toLowerCase()?.includes(searchTerm.toLowerCase()) ||
                         roleTraining.trainingType?.category?.name?.toLowerCase()?.includes(searchTerm.toLowerCase()) ||
                         roleTraining.description?.toLowerCase()?.includes(searchTerm.toLowerCase())
    
    const matchesRole = !selectedRole || roleTraining.role === selectedRole
    
    return matchesSearch && matchesRole
  })

  const handleCreate = () => {
    setSelectedRoleTraining(null)
    setIsEditing(false)
    setIsModalOpen(true)
  }

  const handleEdit = (roleTraining: RoleTraining) => {
    setSelectedRoleTraining(roleTraining)
    setIsEditing(true)
    setIsModalOpen(true)
  }

  const handleDelete = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this role training mapping?')) {
      try {
        await apiService.delete(`/role-trainings/${id}`)
        await fetchRoleTrainings() // Refresh the list
      } catch (error) {
        console.error('Error deleting role training:', error)
        alert('Error deleting role training mapping. Please try again.')
      }
    }
  }

  const handleModalClose = () => {
    setIsModalOpen(false)
    setSelectedRoleTraining(null)
    setIsEditing(false)
  }

  const handleModalSuccess = () => {
    fetchRoleTrainings() // Refresh the list
    handleModalClose()
  }

  const canManageRoleTrainings = user?.role === 'Admin'

  const formatValidityPeriod = (period: number) => {
    if (period === 0) return 'No expiry'
    if (period < 12) return `${period} month${period > 1 ? 's' : ''}`
    return `${Math.floor(period / 12)} year${Math.floor(period / 12) > 1 ? 's' : ''}`
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <PageHeader
        title="Role Training Mappings"
        description="Define which training types are required for specific roles."
        showBackButton={true}
        backHref="/dashboard"
        backLabel="Back to Dashboard"
        actions={
          canManageRoleTrainings && (
            <Button onClick={handleCreate} className="inline-flex items-center">
              <PlusIcon className="h-4 w-4 mr-2" />
              Add Role Training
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
              placeholder="Search role trainings..."
              value={searchTerm}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          
          <div className="flex items-center space-x-4">
            <select
              value={selectedRole}
              onChange={(e) => setSelectedRole(e.target.value)}
              className="border border-gray-300 rounded-md px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="">All Roles</option>
              {availableRoles.map((role) => (
                <option key={role} value={role}>
                  {role}
                </option>
              ))}
            </select>
            
            <div className="text-sm text-gray-500">
              {filteredRoleTrainings.length} of {roleTrainings.length} mappings
            </div>
          </div>
        </div>
      </Card>

      {/* Role Trainings List */}
      <Card className="overflow-hidden">
        {loading ? (
          <div className="p-8 text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-2 text-gray-600">Loading role training mappings...</p>
          </div>
        ) : filteredRoleTrainings.length === 0 ? (
          <div className="p-8 text-center">
            <p className="text-gray-600">
              {searchTerm || selectedRole 
                ? 'No role training mappings found matching your filters.' 
                : 'No role training mappings available.'}
            </p>
            {canManageRoleTrainings && !searchTerm && !selectedRole && (
              <Button onClick={handleCreate} className="mt-4">
                <PlusIcon className="h-4 w-4 mr-2" />
                Create your first role training mapping
              </Button>
            )}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Role
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Training Type
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Category
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Required
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Validity Period
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  {canManageRoleTrainings && (
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Actions
                    </th>
                  )}
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredRoleTrainings.map((roleTraining) => (
                  <tr key={roleTraining._id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
                        {roleTraining.role}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">{roleTraining.trainingType?.name || 'N/A'}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                        {roleTraining.trainingType?.category?.name || 'N/A'}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span
                        className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                          roleTraining.isRequired
                            ? 'bg-red-100 text-red-800'
                            : 'bg-green-100 text-green-800'
                        }`}
                      >
                        {roleTraining.isRequired ? 'Required' : 'Optional'}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{formatValidityPeriod(roleTraining.validityPeriod)}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span
                        className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                          roleTraining.isActive
                            ? 'bg-green-100 text-green-800'
                            : 'bg-red-100 text-red-800'
                        }`}
                      >
                        {roleTraining.isActive ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                    {canManageRoleTrainings && (
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <div className="flex items-center justify-end space-x-2">
                          <button
                            onClick={() => handleEdit(roleTraining)}
                            className="text-blue-600 hover:text-blue-900"
                            title="Edit role training"
                          >
                            <PencilIcon className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => handleDelete(roleTraining._id)}
                            className="text-red-600 hover:text-red-900"
                            title="Delete role training"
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
        <RoleTrainingModal
          isOpen={isModalOpen}
          onClose={handleModalClose}
          onSuccess={handleModalSuccess}
          roleTraining={selectedRoleTraining}
          isEditing={isEditing}
          trainingTypes={trainingTypes}
          availableRoles={availableRoles}
        />
      )}
    </div>
  )
}