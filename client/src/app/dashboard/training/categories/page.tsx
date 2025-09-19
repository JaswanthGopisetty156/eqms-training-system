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
  color: string
  isActive: boolean
  sortOrder: number
  createdAt: string
  updatedAt: string
  createdBy?: {
    firstName: string
    lastName: string
    username: string
  }
}

export default function TrainingCategoriesPage() {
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
      setCategories(response.categories || [])
    } catch (error) {
      console.error('Error fetching categories:', error)
      // Set empty array on error instead of mock data
      setCategories([])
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
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-cyan-50 to-blue-50 p-6">
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -inset-10 opacity-50">
          <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-emerald-200 rounded-full mix-blend-multiply filter blur-xl animate-blob"></div>
          <div className="absolute top-1/3 right-1/4 w-64 h-64 bg-cyan-200 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-2000"></div>
          <div className="absolute bottom-1/4 left-1/3 w-64 h-64 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-4000"></div>
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <PageHeader
          title="Training Categories"
          description="Organize your training courses with comprehensive category management."
          showBackButton={true}
          backHref="/dashboard/training"
          backLabel="Back to Training"
          actions={
            canManageCategories && (
              <Button onClick={handleCreate} className="inline-flex items-center bg-emerald-600 hover:bg-emerald-700">
                <PlusIcon className="h-4 w-4 mr-2" />
                Add Category
              </Button>
            )
          }
        />

        {/* Search and Filters */}
        <Card className="backdrop-blur-sm bg-white/80 border-emerald-200 shadow-xl">
          <div className="p-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
              <div className="relative">
                <MagnifyingGlassIcon className="h-5 w-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-emerald-500" />
                <Input
                  type="text"
                  placeholder="Search categories..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-4 py-2 w-full sm:w-80 border-emerald-300 focus:ring-emerald-500 focus:border-emerald-500"
                />
              </div>
              <div className="flex items-center space-x-2 text-sm text-emerald-700">
                <span>Total Categories: <span className="font-semibold text-emerald-800">{filteredCategories.length}</span></span>
              </div>
            </div>
          </div>
        </Card>

        {/* Categories Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <Card key={i} className="animate-pulse backdrop-blur-sm bg-white/60">
                <div className="p-6 space-y-4">
                  <div className="h-4 bg-emerald-200 rounded w-3/4"></div>
                  <div className="h-3 bg-emerald-100 rounded w-1/2"></div>
                  <div className="space-y-2">
                    <div className="h-3 bg-emerald-100 rounded"></div>
                    <div className="h-3 bg-emerald-100 rounded w-5/6"></div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        ) : filteredCategories.length === 0 ? (
          <Card className="backdrop-blur-sm bg-white/80 border-emerald-200 shadow-xl">
            <div className="p-12 text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-emerald-100 rounded-full flex items-center justify-center">
                <PlusIcon className="h-8 w-8 text-emerald-600" />
              </div>
              <h3 className="text-lg font-semibold text-emerald-900 mb-2">No Categories Found</h3>
              <p className="text-emerald-700 mb-4">
                {searchTerm ? 'No categories match your search criteria.' : 'Get started by creating your first training category.'}
              </p>
              {canManageCategories && !searchTerm && (
                <Button onClick={handleCreate} className="bg-emerald-600 hover:bg-emerald-700">
                  <PlusIcon className="h-4 w-4 mr-2" />
                  Create Category
                </Button>
              )}
            </div>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCategories.map((category) => (
              <Card key={category._id} className="group backdrop-blur-sm bg-white/80 border-emerald-200 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
                <div className="p-6 space-y-4">
                  {/* Category Header */}
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <div 
                          className="w-4 h-4 rounded-full border-2 border-white shadow-sm"
                          style={{ backgroundColor: category.color || '#10b981' }}
                        ></div>
                        <h3 className="text-lg font-semibold text-emerald-900 group-hover:text-emerald-700 transition-colors">
                          {category.name}
                        </h3>
                      </div>
                      <div className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-100 text-emerald-800 border border-emerald-200">
                        {category.code}
                      </div>
                    </div>
                    
                    {canManageCategories && (
                      <div className="flex items-center space-x-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleEdit(category)}
                          className="p-2 border-emerald-300 text-emerald-700 hover:bg-emerald-50"
                        >
                          <PencilIcon className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleDelete(category._id)}
                          className="p-2 border-red-300 text-red-700 hover:bg-red-50"
                        >
                          <TrashIcon className="h-4 w-4" />
                        </Button>
                      </div>
                    )}
                  </div>

                  {/* Category Description */}
                  <p className="text-emerald-700 text-sm line-clamp-3">
                    {category.description || 'No description available'}
                  </p>

                  {/* Category Stats */}
                  <div className="flex items-center justify-between pt-3 border-t border-emerald-100">
                    <div className="flex items-center space-x-4 text-xs text-emerald-600">
                      <span className={`inline-flex items-center px-2 py-1 rounded-full ${
                        category.isActive 
                          ? 'bg-emerald-100 text-emerald-800' 
                          : 'bg-gray-100 text-gray-800'
                      }`}>
                        {category.isActive ? 'Active' : 'Inactive'}
                      </span>
                    </div>
                    <div className="text-xs text-emerald-600">
                      Order: {category.sortOrder || 0}
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}

        {/* Category Modal */}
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

      <style jsx>{`
        @keyframes blob {
          0% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
          100% { transform: translate(0px, 0px) scale(1); }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
        .line-clamp-3 {
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </div>
  )
}
