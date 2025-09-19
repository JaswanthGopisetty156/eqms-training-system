// Mock data for development when backend is not available
export const mockCategories = [
  {
    _id: '1',
    name: 'Safety Training',
    description: 'All safety-related training courses',
    isActive: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    _id: '2', 
    name: 'Quality Management',
    description: 'Quality control and management training',
    isActive: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    _id: '3',
    name: 'Technical Skills',
    description: 'Technical and professional development',
    isActive: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  }
]

export const mockTrainingTypes = [
  {
    _id: '1',
    name: 'Fire Safety',
    description: 'Fire prevention and emergency procedures',
    category: {
      _id: '1',
      name: 'Safety Training'
    },
    duration: 120,
    isActive: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    _id: '2',
    name: 'ISO 9001',
    description: 'Quality management system training',
    category: {
      _id: '2',
      name: 'Quality Management'
    },
    duration: 240,
    isActive: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  }
]

export const mockCourses = [
  {
    _id: '1',
    title: 'Basic Fire Safety Course',
    description: 'Learn essential fire safety procedures and emergency response',
    content: 'Comprehensive fire safety training covering prevention, detection, and response procedures.',
    duration: 120,
    trainingType: {
      _id: '1',
      name: 'Fire Safety',
      category: {
        _id: '1',
        name: 'Safety Training'
      }
    },
    instructor: 'John Smith',
    maxParticipants: 20,
    isActive: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  }
]

export const mockRoleTrainings = [
  {
    _id: '1',
    role: 'Safety Officer',
    trainingType: {
      _id: '1',
      name: 'Fire Safety',
      category: {
        _id: '1',
        name: 'Safety Training'
      }
    },
    description: 'Required training for all safety officers',
    isRequired: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  }
]

export const mockRequirements = [
  {
    _id: '1',
    user: {
      _id: '1',
      firstName: 'Jane',
      lastName: 'Doe',
      email: 'jane.doe@company.com',
      role: 'Safety Officer'
    },
    trainingType: {
      _id: '1',
      name: 'Fire Safety',
      category: {
        _id: '1',
        name: 'Safety Training'
      }
    },
    dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(), // 30 days from now
    status: 'Pending',
    assignedBy: 'admin',
    notes: 'Annual certification required',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  }
]