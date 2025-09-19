'use client'

import { useState, useEffect } from 'react'
import { PlusIcon, MagnifyingGlassIcon, PencilIcon, TrashIcon } from '@heroicons/react/24/outline'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import PageHeader from '@/components/PageHeader'
// import CourseModal from './CourseModal'
import { useAuth } from '@/contexts/AuthContext'
import { apiService } from '@/lib/api'

interface Course {
  _id: string
  title: string
  description: string
  content: string
  duration: number
  trainingType: {
    _id: string
    name: string
    category: {
      _id: string
      name: string
    }
  }
  instructor: string
  maxParticipants: number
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

export default function CoursesPage() {
  const { user } = useAuth()
  const [courses, setCourses] = useState<Course[]>([])
  const [trainingTypes, setTrainingTypes] = useState<TrainingType[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedTrainingType, setSelectedTrainingType] = useState('')

  // Fetch courses and training types
  const fetchCourses = async () => {
    try {
      setLoading(true)
      const response = await apiService.get<{courses: Course[], pagination: Record<string, unknown>}>('/courses')
      // API returns { courses: [], pagination: {} }
      setCourses(response.courses || [])
    } catch (error) {
      console.error('Error fetching courses:', error)
      setCourses([]) // Ensure it's always an array
    } finally {
      setLoading(false)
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
    fetchCourses()
    fetchTrainingTypes()
  }, [])

  // Filter courses based on search term and training type
  const filteredCourses = (courses || []).filter(course => {
    const matchesSearch = (course.title || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
                         (course.description || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
                         (course.instructor || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
                         (course.trainingType?.name || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
                         (course.trainingType?.category?.name || '').toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesType = !selectedTrainingType || course.trainingType?._id === selectedTrainingType
    
    return matchesSearch && matchesType
  })

  const handleDelete = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this course?')) {
      try {
        await apiService.delete(`/courses/${id}`)
        await fetchCourses() // Refresh the list
      } catch (error) {
        console.error('Error deleting course:', error)
        alert('Error deleting course. Please try again.')
      }
    }
  }

  const canManageCourses = user?.role === 'Admin' || user?.role === 'Trainer'

  const formatDuration = (duration: number) => {
    if (duration < 60) {
      return `${duration} min`
    } else {
      const hours = Math.floor(duration / 60)
      const minutes = duration % 60
      return minutes > 0 ? `${hours}h ${minutes}m` : `${hours}h`
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <PageHeader
        title="Training Courses"
        description="Manage training courses and their content."
        showBackButton={true}
        backHref="/dashboard"
        backLabel="Back to Dashboard"
        actions={
          canManageCourses && (
            <Button disabled className="inline-flex items-center opacity-50">
              <PlusIcon className="h-4 w-4 mr-2" />
              Add Course (Coming Soon)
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
              placeholder="Search courses..."
              value={searchTerm}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          
          <div className="flex items-center space-x-4">
            <select
              value={selectedTrainingType}
              onChange={(e) => setSelectedTrainingType(e.target.value)}
              className="border border-gray-300 rounded-md px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="">All Training Types</option>
              {trainingTypes.map((type) => (
                <option key={type._id} value={type._id}>
                  {type.category?.name || 'N/A'} - {type.name || 'N/A'}
                </option>
              ))}
            </select>
            
            <div className="text-sm text-gray-500">
              {filteredCourses.length} of {courses.length} courses
            </div>
          </div>
        </div>
      </Card>

      {/* Courses List */}
      <Card className="overflow-hidden">
        {loading ? (
          <div className="p-8 text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-2 text-gray-600">Loading courses...</p>
          </div>
        ) : filteredCourses.length === 0 ? (
          <div className="p-8 text-center">
            <p className="text-gray-600">
              {searchTerm || selectedTrainingType 
                ? 'No courses found matching your filters.' 
                : 'No courses available.'}
            </p>
            {canManageCourses && !searchTerm && !selectedTrainingType && (
              <Button disabled className="mt-4 opacity-50">
                <PlusIcon className="h-4 w-4 mr-2" />
                Create your first course (Coming Soon)
              </Button>
            )}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Course
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Training Type
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Instructor
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Duration
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Max Participants
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  {canManageCourses && (
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Actions
                    </th>
                  )}
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredCourses.map((course) => (
                  <tr key={course._id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <div>
                        <div className="text-sm font-medium text-gray-900">{course.title}</div>
                        <div className="text-sm text-gray-500 mt-1 max-w-xs truncate">
                          {course.description}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{course.trainingType?.name || 'N/A'}</div>
                      <div className="text-xs text-gray-500">{course.trainingType?.category?.name || 'N/A'}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{course.instructor}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{formatDuration(course.duration)}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{course.maxParticipants}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span
                        className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                          course.isActive
                            ? 'bg-green-100 text-green-800'
                            : 'bg-red-100 text-red-800'
                        }`}
                      >
                        {course.isActive ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                    {canManageCourses && (
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <div className="flex items-center justify-end space-x-2">
                          <button
                            disabled
                            className="text-gray-400 cursor-not-allowed"
                            title="Edit course (Coming Soon)"
                          >
                            <PencilIcon className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => handleDelete(course._id)}
                            className="text-red-600 hover:text-red-900"
                            title="Delete course"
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
      {/* {isModalOpen && (
        <CourseModal
          isOpen={isModalOpen}
          onClose={handleModalClose}
          onSuccess={handleModalSuccess}
          course={selectedCourse}
          isEditing={isEditing}
          trainingTypes={trainingTypes}
        />
      )} */}
    </div>
  )
}