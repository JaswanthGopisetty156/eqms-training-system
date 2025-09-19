// Mock data for when MongoDB is not available
const mockData = {
  // Training Categories
  trainingCategories: [
    {
      _id: '1',
      code: 'TECH',
      name: 'Technical Training',
      description: 'Technical skills and software training',
      color: '#10b981',
      isActive: true,
      sortOrder: 1,
      createdAt: new Date().toISOString(),
      createdBy: { firstName: 'Admin', lastName: 'User', username: 'admin' }
    },
    {
      _id: '2',
      code: 'COMP',
      name: 'Compliance Training',
      description: 'Regulatory and compliance requirements',
      color: '#ef4444',
      isActive: true,
      sortOrder: 2,
      createdAt: new Date().toISOString(),
      createdBy: { firstName: 'Admin', lastName: 'User', username: 'admin' }
    },
    {
      _id: '3',
      code: 'SAFE',
      name: 'Safety Training',
      description: 'Workplace safety and health protocols',
      color: '#f59e0b',
      isActive: true,
      sortOrder: 3,
      createdAt: new Date().toISOString(),
      createdBy: { firstName: 'Admin', lastName: 'User', username: 'admin' }
    },
    {
      _id: '4',
      code: 'LEAD',
      name: 'Leadership Development',
      description: 'Management and leadership skills',
      color: '#8b5cf6',
      isActive: true,
      sortOrder: 4,
      createdAt: new Date().toISOString(),
      createdBy: { firstName: 'Admin', lastName: 'User', username: 'admin' }
    }
  ],

  // Training Types
  trainingTypes: [
    {
      _id: '1',
      code: 'ONLN',
      name: 'Online Training',
      description: 'Self-paced online courses',
      isActive: true,
      sortOrder: 1,
      createdAt: new Date().toISOString(),
      createdBy: { firstName: 'Admin', lastName: 'User', username: 'admin' }
    },
    {
      _id: '2',
      code: 'ILT',
      name: 'Instructor-Led Training',
      description: 'Classroom-based training sessions',
      isActive: true,
      sortOrder: 2,
      createdAt: new Date().toISOString(),
      createdBy: { firstName: 'Admin', lastName: 'User', username: 'admin' }
    },
    {
      _id: '3',
      code: 'BLND',
      name: 'Blended Learning',
      description: 'Combination of online and classroom training',
      isActive: true,
      sortOrder: 3,
      createdAt: new Date().toISOString(),
      createdBy: { firstName: 'Admin', lastName: 'User', username: 'admin' }
    }
  ],

  // Courses
  courses: [
    {
      _id: '1',
      title: 'JavaScript Fundamentals',
      description: 'Learn the basics of JavaScript programming',
      category: { _id: '1', name: 'Technical Training', code: 'TECH' },
      type: { _id: '1', name: 'Online Training', code: 'ONLN' },
      duration: 40,
      level: 'Beginner',
      status: 'Active',
      instructor: 'John Smith',
      maxEnrollment: 50,
      currentEnrollment: 25,
      startDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
      endDate: new Date(Date.now() + 37 * 24 * 60 * 60 * 1000).toISOString(),
      createdAt: new Date().toISOString(),
      createdBy: { firstName: 'Admin', lastName: 'User', username: 'admin' }
    },
    {
      _id: '2',
      title: 'Safety Protocol Training',
      description: 'Essential workplace safety procedures',
      category: { _id: '3', name: 'Safety Training', code: 'SAFE' },
      type: { _id: '2', name: 'Instructor-Led Training', code: 'ILT' },
      duration: 8,
      level: 'Intermediate',
      status: 'Active',
      instructor: 'Jane Wilson',
      maxEnrollment: 20,
      currentEnrollment: 15,
      startDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString(),
      endDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString(),
      createdAt: new Date().toISOString(),
      createdBy: { firstName: 'Admin', lastName: 'User', username: 'admin' }
    }
  ],

  // Users (Trainees & Trainers)
  users: [
    {
      _id: '1',
      firstName: 'John',
      lastName: 'Doe',
      username: 'john.doe',
      email: 'john.doe@company.com',
      role: 'trainee',
      department: 'Engineering',
      position: 'Software Developer',
      isActive: true,
      createdAt: new Date().toISOString()
    },
    {
      _id: '2',
      firstName: 'Jane',
      lastName: 'Smith',
      username: 'jane.smith',
      email: 'jane.smith@company.com',
      role: 'trainer',
      department: 'Training',
      position: 'Senior Trainer',
      isActive: true,
      createdAt: new Date().toISOString()
    },
    {
      _id: '3',
      firstName: 'Mike',
      lastName: 'Johnson',
      username: 'mike.johnson',
      email: 'mike.johnson@company.com',
      role: 'trainee',
      department: 'HR',
      position: 'HR Specialist',
      isActive: true,
      createdAt: new Date().toISOString()
    }
  ],

  // Training Requirements
  trainingRequirements: [
    {
      _id: '1',
      title: 'Annual Safety Certification',
      description: 'Mandatory annual safety training for all employees',
      requiredCourses: ['2'],
      applicableRoles: ['All Employees'],
      frequency: 'Annual',
      dueDate: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000).toISOString(),
      isActive: true,
      createdAt: new Date().toISOString(),
      createdBy: { firstName: 'Admin', lastName: 'User', username: 'admin' }
    },
    {
      _id: '2',
      title: 'Technical Skills Update',
      description: 'Required technical training for development team',
      requiredCourses: ['1'],
      applicableRoles: ['Software Developer', 'Senior Developer'],
      frequency: 'Quarterly',
      dueDate: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000).toISOString(),
      isActive: true,
      createdAt: new Date().toISOString(),
      createdBy: { firstName: 'Admin', lastName: 'User', username: 'admin' }
    }
  ],

  // Role Training mappings
  roleTrainings: [
    {
      _id: '1',
      roleName: 'Software Developer',
      requiredTrainings: ['1', '2'],
      department: 'Engineering',
      isActive: true,
      createdAt: new Date().toISOString(),
      createdBy: { firstName: 'Admin', lastName: 'User', username: 'admin' }
    },
    {
      _id: '2',
      roleName: 'Safety Officer',
      requiredTrainings: ['2'],
      department: 'Safety',
      isActive: true,
      createdAt: new Date().toISOString(),
      createdBy: { firstName: 'Admin', lastName: 'User', username: 'admin' }
    }
  ],

  // Classes/Sessions
  classes: [
    {
      _id: '1',
      title: 'JavaScript Fundamentals - Session 1',
      course: { _id: '1', title: 'JavaScript Fundamentals' },
      instructor: 'John Smith',
      startDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
      endDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000 + 4 * 60 * 60 * 1000).toISOString(),
      location: 'Room A-101',
      maxCapacity: 25,
      currentEnrollment: 20,
      status: 'Scheduled',
      createdAt: new Date().toISOString()
    },
    {
      _id: '2',
      title: 'Safety Training - Morning Session',
      course: { _id: '2', title: 'Safety Protocol Training' },
      instructor: 'Jane Wilson',
      startDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString(),
      endDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000 + 8 * 60 * 60 * 1000).toISOString(),
      location: 'Main Auditorium',
      maxCapacity: 50,
      currentEnrollment: 35,
      status: 'Scheduled',
      createdAt: new Date().toISOString()
    }
  ],

  // Exams
  exams: [
    {
      _id: '1',
      title: 'JavaScript Fundamentals Final Exam',
      course: { _id: '1', title: 'JavaScript Fundamentals' },
      description: 'Final assessment for JavaScript fundamentals course',
      duration: 60,
      totalQuestions: 25,
      passingScore: 80,
      maxAttempts: 3,
      isActive: true,
      startDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
      endDate: new Date(Date.now() + 40 * 24 * 60 * 60 * 1000).toISOString(),
      createdAt: new Date().toISOString(),
      createdBy: { firstName: 'Admin', lastName: 'User', username: 'admin' }
    },
    {
      _id: '2',
      title: 'Safety Knowledge Assessment',
      course: { _id: '2', title: 'Safety Protocol Training' },
      description: 'Safety procedures and protocols assessment',
      duration: 30,
      totalQuestions: 15,
      passingScore: 85,
      maxAttempts: 2,
      isActive: true,
      startDate: new Date(Date.now() + 20 * 24 * 60 * 60 * 1000).toISOString(),
      endDate: new Date(Date.now() + 35 * 24 * 60 * 60 * 1000).toISOString(),
      createdAt: new Date().toISOString(),
      createdBy: { firstName: 'Admin', lastName: 'User', username: 'admin' }
    }
  ],

  // Analytics/Reports Data
  analytics: {
    trainingMetrics: {
      totalCourses: 2,
      activeCourses: 2,
      totalTrainees: 2,
      totalTrainers: 1,
      completionRate: 75,
      averageScore: 82
    },
    enrollmentTrends: [
      { month: 'Jan', enrollments: 45, completions: 38 },
      { month: 'Feb', enrollments: 52, completions: 41 },
      { month: 'Mar', enrollments: 48, completions: 39 },
      { month: 'Apr', enrollments: 61, completions: 52 },
      { month: 'May', enrollments: 58, completions: 48 },
      { month: 'Jun', enrollments: 67, completions: 59 }
    ],
    topCourses: [
      { name: 'JavaScript Fundamentals', enrollments: 25, completions: 20 },
      { name: 'Safety Protocol Training', enrollments: 15, completions: 12 }
    ]
  },

  // Job Codes
  jobCodes: [
    {
      _id: '1',
      code: 'DEV001',
      title: 'Software Developer',
      department: 'Engineering',
      description: 'Develops and maintains software applications',
      requiredTrainings: ['1'],
      isActive: true,
      createdAt: new Date().toISOString(),
      createdBy: { firstName: 'Admin', lastName: 'User', username: 'admin' }
    },
    {
      _id: '2',
      code: 'SAF001',
      title: 'Safety Officer',
      department: 'Safety',
      description: 'Ensures workplace safety compliance',
      requiredTrainings: ['2'],
      isActive: true,
      createdAt: new Date().toISOString(),
      createdBy: { firstName: 'Admin', lastName: 'User', username: 'admin' }
    }
  ],

  // Folders/Content Organization
  folders: [
    {
      _id: '1',
      name: 'Technical Resources',
      description: 'Technical training materials and resources',
      parentId: null,
      type: 'folder',
      isActive: true,
      createdAt: new Date().toISOString(),
      createdBy: { firstName: 'Admin', lastName: 'User', username: 'admin' }
    },
    {
      _id: '2',
      name: 'Safety Materials',
      description: 'Safety training documents and videos',
      parentId: null,
      type: 'folder',
      isActive: true,
      createdAt: new Date().toISOString(),
      createdBy: { firstName: 'Admin', lastName: 'User', username: 'admin' }
    },
    {
      _id: '3',
      name: 'JavaScript Course Materials',
      description: 'Materials for JavaScript fundamentals course',
      parentId: '1',
      type: 'course_materials',
      isActive: true,
      createdAt: new Date().toISOString(),
      createdBy: { firstName: 'Admin', lastName: 'User', username: 'admin' }
    }
  ]
};

// Helper functions for mock data operations
const mockHelpers = {
  // Simulate pagination
  paginate: (array, page = 1, limit = 10) => {
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    const items = array.slice(startIndex, endIndex);
    
    return {
      items,
      pagination: {
        currentPage: parseInt(page),
        totalPages: Math.ceil(array.length / limit),
        totalItems: array.length,
        itemsPerPage: limit
      }
    };
  },

  // Simulate search
  search: (array, searchTerm, fields) => {
    if (!searchTerm) return array;
    
    return array.filter(item => 
      fields.some(field => {
        const value = field.split('.').reduce((obj, key) => obj?.[key], item);
        return value?.toString().toLowerCase().includes(searchTerm.toLowerCase());
      })
    );
  },

  // Simulate sorting
  sort: (array, sortBy, sortOrder = 'asc') => {
    return [...array].sort((a, b) => {
      const aValue = sortBy.split('.').reduce((obj, key) => obj?.[key], a);
      const bValue = sortBy.split('.').reduce((obj, key) => obj?.[key], b);
      
      if (sortOrder === 'desc') {
        return bValue > aValue ? 1 : bValue < aValue ? -1 : 0;
      }
      return aValue > bValue ? 1 : aValue < bValue ? -1 : 0;
    });
  },

  // Generate new ID
  generateId: () => Date.now().toString(),

  // Simulate async delay
  delay: (ms = 100) => new Promise(resolve => setTimeout(resolve, ms))
};

module.exports = {
  mockData,
  mockHelpers
};