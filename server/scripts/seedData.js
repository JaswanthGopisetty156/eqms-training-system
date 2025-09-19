const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

// Import models
const User = require('../models/User');
const TrainingCategory = require('../models/TrainingCategory');
const TrainingType = require('../models/TrainingType');
const Course = require('../models/Course');
const RoleTraining = require('../models/RoleTraining');
const TrainingRequirement = require('../models/TrainingRequirement');

// Connect to MongoDB
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('✅ MongoDB connected for seeding');
  } catch (error) {
    console.error('❌ MongoDB connection error:', error);
    process.exit(1);
  }
};

// Clear existing data
const clearData = async () => {
  try {
    await Promise.all([
      User.deleteMany({}),
      TrainingCategory.deleteMany({}),
      TrainingType.deleteMany({}),
      Course.deleteMany({}),
      RoleTraining.deleteMany({}),
      TrainingRequirement.deleteMany({})
    ]);
    console.log('🗑️  Existing data cleared');
  } catch (error) {
    console.error('Error clearing data:', error);
  }
};

// Seed users
const seedUsers = async () => {
  try {
    const users = [
      {
        username: 'admin',
        email: 'admin@eqms.com',
        password: 'admin123',
        firstName: 'System',
        lastName: 'Administrator',
        role: 'Admin',
        department: 'IT',
        employeeId: 'EMP001',
        isActive: true
      },
      {
        username: 'trainer',
        email: 'trainer@eqms.com',
        password: 'trainer123',
        firstName: 'Training',
        lastName: 'Manager',
        role: 'Trainer',
        department: 'Training',
        employeeId: 'EMP002',
        isActive: true
      },
      {
        username: 'user',
        email: 'user@eqms.com',
        password: 'user123',
        firstName: 'Regular',
        lastName: 'User',
        role: 'User',
        department: 'Quality',
        employeeId: 'EMP003',
        isActive: true
      }
    ];

    // Create users one by one to trigger pre-save middleware for password hashing
    const createdUsers = [];
    for (const userData of users) {
      const user = new User(userData);
      const savedUser = await user.save();
      createdUsers.push(savedUser);
    }
    
    console.log('👥 Users seeded successfully');
    return createdUsers;
  } catch (error) {
    console.error('Error seeding users:', error);
  }
};

// Seed training categories
const seedTrainingCategories = async (adminUser) => {
  try {
    const categories = [
      {
        code: 'GXP',
        name: 'Good Practice (GxP)',
        description: 'Training related to Good Manufacturing, Clinical, and Laboratory Practices',
        color: '#EF4444',
        sortOrder: 1,
        createdBy: adminUser._id
      },
      {
        code: 'SAFETY',
        name: 'Safety & Security',
        description: 'Occupational health, safety, and security training',
        color: '#F97316',
        sortOrder: 2,
        createdBy: adminUser._id
      },
      {
        code: 'TECH',
        name: 'Technical Skills',
        description: 'Job-specific technical and operational skills',
        color: '#3B82F6',
        sortOrder: 3,
        createdBy: adminUser._id
      },
      {
        code: 'SOFT',
        name: 'Soft Skills',
        description: 'Communication, leadership, and professional development',
        color: '#10B981',
        sortOrder: 4,
        createdBy: adminUser._id
      },
      {
        code: 'COMP',
        name: 'Compliance',
        description: 'Regulatory compliance and audit training',
        color: '#8B5CF6',
        sortOrder: 5,
        createdBy: adminUser._id
      }
    ];

    const createdCategories = await TrainingCategory.insertMany(categories);
    console.log('📁 Training categories seeded successfully');
    return createdCategories;
  } catch (error) {
    console.error('Error seeding training categories:', error);
  }
};

// Seed training types
const seedTrainingTypes = async (adminUser) => {
  try {
    const types = [
      {
        code: 'ILT',
        name: 'Instructor-Led Training',
        description: 'Face-to-face training sessions with an instructor',
        deliveryMethod: 'Instructor-led',
        duration: { value: 8, unit: 'hours' },
        maxParticipants: 20,
        requiresAssessment: true,
        passingScore: 80,
        sortOrder: 1,
        createdBy: adminUser._id
      },
      {
        code: 'SP',
        name: 'Self-Paced Learning',
        description: 'Individual learning at your own pace',
        deliveryMethod: 'Self-paced',
        duration: { value: 4, unit: 'hours' },
        maxParticipants: 999,
        requiresAssessment: true,
        passingScore: 80,
        sortOrder: 2,
        createdBy: adminUser._id
      },
      {
        code: 'WEB',
        name: 'Webinar Training',
        description: 'Online live training sessions',
        deliveryMethod: 'Webinar',
        duration: { value: 2, unit: 'hours' },
        maxParticipants: 100,
        requiresAssessment: false,
        sortOrder: 3,
        createdBy: adminUser._id
      },
      {
        code: 'OJT',
        name: 'On-the-Job Training',
        description: 'Practical training in the workplace',
        deliveryMethod: 'On-the-job',
        duration: { value: 1, unit: 'days' },
        maxParticipants: 5,
        requiresAssessment: true,
        passingScore: 85,
        sortOrder: 4,
        createdBy: adminUser._id
      },
      {
        code: 'VC',
        name: 'Virtual Classroom',
        description: 'Interactive online classroom sessions',
        deliveryMethod: 'Virtual Classroom',
        duration: { value: 4, unit: 'hours' },
        maxParticipants: 30,
        requiresAssessment: true,
        passingScore: 80,
        sortOrder: 5,
        createdBy: adminUser._id
      }
    ];

    const createdTypes = await TrainingType.insertMany(types);
    console.log('🎓 Training types seeded successfully');
    return createdTypes;
  } catch (error) {
    console.error('Error seeding training types:', error);
  }
};

// Seed courses
const seedCourses = async (adminUser, categories, types) => {
  try {
    const gxpCategory = categories.find(c => c.code === 'GXP');
    const safetyCategory = categories.find(c => c.code === 'SAFETY');
    const techCategory = categories.find(c => c.code === 'TECH');
    
    const iltType = types.find(t => t.code === 'ILT');
    const spType = types.find(t => t.code === 'SP');
    const webType = types.find(t => t.code === 'WEB');

    const courses = [
      {
        code: 'GMP-001',
        title: 'Good Manufacturing Practices Fundamentals',
        description: 'Comprehensive training on GMP principles, regulations, and implementation in pharmaceutical manufacturing.',
        version: '1.0',
        category: gxpCategory._id,
        trainingType: iltType._id,
        objectives: [
          'Understand GMP principles and regulatory requirements',
          'Identify critical control points in manufacturing',
          'Implement proper documentation practices'
        ],
        content: {
          modules: [
            {
              title: 'Introduction to GMP',
              description: 'Overview of Good Manufacturing Practices',
              duration: { value: 120, unit: 'minutes' }
            },
            {
              title: 'Documentation and Records',
              description: 'Proper documentation practices in GMP',
              duration: { value: 90, unit: 'minutes' }
            }
          ]
        },
        assessment: {
          isRequired: true,
          type: 'exam',
          passingScore: 85,
          timeLimit: { value: 60, unit: 'minutes' },
          attempts: 3
        },
        status: 'Published',
        effectiveDate: new Date(),
        createdBy: adminUser._id
      },
      {
        code: 'SAFETY-001',
        title: 'Laboratory Safety Procedures',
        description: 'Essential safety protocols and procedures for laboratory environments.',
        version: '1.0',
        category: safetyCategory._id,
        trainingType: spType._id,
        objectives: [
          'Understand laboratory safety protocols',
          'Proper use of personal protective equipment',
          'Emergency response procedures'
        ],
        content: {
          modules: [
            {
              title: 'PPE Requirements',
              description: 'Personal protective equipment guidelines',
              duration: { value: 60, unit: 'minutes' }
            }
          ]
        },
        assessment: {
          isRequired: true,
          type: 'quiz',
          passingScore: 80,
          attempts: 2
        },
        status: 'Published',
        effectiveDate: new Date(),
        createdBy: adminUser._id
      },
      {
        code: 'TECH-001',
        title: 'Equipment Qualification Procedures',
        description: 'Training on IQ, OQ, and PQ procedures for pharmaceutical equipment.',
        version: '1.0',
        category: techCategory._id,
        trainingType: webType._id,
        objectives: [
          'Understand qualification lifecycle',
          'Execute IQ, OQ, PQ protocols',
          'Document qualification activities'
        ],
        status: 'Approved',
        effectiveDate: new Date(),
        createdBy: adminUser._id
      }
    ];

    const createdCourses = await Course.insertMany(courses);
    console.log('📚 Courses seeded successfully');
    return createdCourses;
  } catch (error) {
    console.error('Error seeding courses:', error);
  }
};

// Seed role trainings
const seedRoleTrainings = async (adminUser, courses, categories) => {
  try {
    const gmpCourse = courses.find(c => c.code === 'GMP-001');
    const safetyCourse = courses.find(c => c.code === 'SAFETY-001');
    const gxpCategory = categories.find(c => c.code === 'GXP');
    const safetyCategory = categories.find(c => c.code === 'SAFETY');

    const roleTrainings = [
      {
        roleName: 'Quality Assurance Analyst',
        roleCode: 'QA-ANALYST',
        department: 'Quality',
        level: 'Junior',
        requiredTrainings: [
          {
            course: gmpCourse._id,
            category: gxpCategory._id,
            priority: 'Critical',
            frequency: 'Annual',
            dueWithinDays: 30,
            isRequired: true
          },
          {
            course: safetyCourse._id,
            category: safetyCategory._id,
            priority: 'High',
            frequency: 'Biennial',
            dueWithinDays: 60,
            isRequired: true
          }
        ],
        competencies: [
          {
            name: 'GMP Knowledge',
            description: 'Understanding of Good Manufacturing Practices',
            level: 'Intermediate',
            assessmentMethod: 'Training'
          },
          {
            name: 'Quality Control',
            description: 'Quality control testing and analysis',
            level: 'Advanced',
            assessmentMethod: 'Assessment'
          }
        ],
        createdBy: adminUser._id
      },
      {
        roleName: 'Manufacturing Operator',
        roleCode: 'MFG-OP',
        department: 'Manufacturing',
        level: 'Entry',
        requiredTrainings: [
          {
            course: gmpCourse._id,
            category: gxpCategory._id,
            priority: 'Critical',
            frequency: 'Annual',
            dueWithinDays: 15,
            isRequired: true
          },
          {
            course: safetyCourse._id,
            category: safetyCategory._id,
            priority: 'Critical',
            frequency: 'Annual',
            dueWithinDays: 15,
            isRequired: true
          }
        ],
        competencies: [
          {
            name: 'Equipment Operation',
            description: 'Safe and effective equipment operation',
            level: 'Intermediate',
            assessmentMethod: 'Observation'
          }
        ],
        createdBy: adminUser._id
      }
    ];

    const createdRoleTrainings = await RoleTraining.insertMany(roleTrainings);
    console.log('👔 Role trainings seeded successfully');
    return createdRoleTrainings;
  } catch (error) {
    console.error('Error seeding role trainings:', error);
  }
};

// Seed training requirements
const seedTrainingRequirements = async (adminUser, courses) => {
  try {
    const gmpCourse = courses.find(c => c.code === 'GMP-001');

    const requirements = [
      {
        title: 'FDA 21 CFR Part 211 Compliance',
        description: 'Training requirement to ensure compliance with FDA regulations for finished pharmaceuticals.',
        requirementType: 'Regulatory',
        source: 'FDA',
        sourceReference: '21 CFR Part 211',
        applicableDepartments: ['Manufacturing', 'Quality', 'Production'],
        applicableRoles: ['QA Analyst', 'Manufacturing Operator', 'Production Supervisor'],
        linkedDocuments: [
          {
            documentType: 'SOP',
            documentId: 'SOP-QA-001',
            documentTitle: 'Good Manufacturing Practices Implementation',
            version: '2.0',
            isRequired: true,
            notes: 'Primary reference document for GMP implementation'
          }
        ],
        relatedCourses: [
          {
            course: gmpCourse._id,
            relationship: 'Addresses',
            coverage: 'Full',
            notes: 'Comprehensive coverage of FDA GMP requirements'
          }
        ],
        frequency: 'Annual',
        priority: 'Critical',
        complianceDeadline: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000), // 90 days from now
        status: 'Active',
        tags: ['FDA', 'GMP', 'Manufacturing', 'Compliance'],
        createdBy: adminUser._id
      },
      {
        title: 'ISO 9001:2015 Quality Management System',
        description: 'Training requirement for ISO 9001 quality management system implementation.',
        requirementType: 'Quality',
        source: 'ISO',
        sourceReference: 'ISO 9001:2015',
        applicableDepartments: ['Quality', 'Management'],
        applicableRoles: ['Quality Manager', 'QA Analyst'],
        frequency: 'Triennial',
        priority: 'High',
        status: 'Active',
        tags: ['ISO', 'Quality', 'Management'],
        createdBy: adminUser._id
      }
    ];

    const createdRequirements = await TrainingRequirement.insertMany(requirements);
    console.log('📋 Training requirements seeded successfully');
    return createdRequirements;
  } catch (error) {
    console.error('Error seeding training requirements:', error);
  }
};

// Main seeding function
const seedDatabase = async () => {
  try {
    console.log('🌱 Starting database seeding...');
    
    await connectDB();
    await clearData();
    
    const users = await seedUsers();
    const adminUser = users.find(u => u.role === 'Admin');
    
    const categories = await seedTrainingCategories(adminUser);
    const types = await seedTrainingTypes(adminUser);
    const courses = await seedCourses(adminUser, categories, types);
    const roleTrainings = await seedRoleTrainings(adminUser, courses, categories);
    const requirements = await seedTrainingRequirements(adminUser, courses);
    
    console.log('🎉 Database seeding completed successfully!');
    console.log('\n📊 Seeded Data Summary:');
    console.log(`   Users: ${users.length}`);
    console.log(`   Training Categories: ${categories.length}`);
    console.log(`   Training Types: ${types.length}`);
    console.log(`   Courses: ${courses.length}`);
    console.log(`   Role Trainings: ${roleTrainings.length}`);
    console.log(`   Training Requirements: ${requirements.length}`);
    
    console.log('\n🔐 Default User Credentials:');
    console.log('   Admin: admin / admin123');
    console.log('   Trainer: trainer / trainer123');
    console.log('   User: user / user123');
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
};

// Run seeding
seedDatabase();