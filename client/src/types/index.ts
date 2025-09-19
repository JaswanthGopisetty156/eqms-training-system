// API Response Types
export interface ApiResponse<T> {
  success: boolean
  message: string
  data?: T
}

export interface PaginationInfo {
  currentPage: number
  totalPages: number
  totalItems: number
  itemsPerPage: number
}

export interface PaginatedResponse<T> extends ApiResponse<T> {
  pagination: PaginationInfo
}

// User Types
export interface User {
  id: string
  username: string
  email: string
  firstName: string
  lastName: string
  fullName: string
  role: UserRole
  department?: string
  employeeId?: string
  isActive: boolean
  lastLogin?: string
  createdAt: string
  updatedAt: string
  createdBy?: User
  updatedBy?: User
}

export type UserRole = 'Admin' | 'Trainer' | 'User'

export interface AuthUser {
  id: string
  username: string
  email: string
  firstName: string
  lastName: string
  fullName: string
  role: UserRole
  department?: string
  employeeId?: string
  lastLogin?: string
}

export interface LoginCredentials {
  username: string
  password: string
}

export interface AuthResponse {
  message: string
  token: string
  user: AuthUser
}

// Training Category Types
export interface TrainingCategory {
  _id: string
  code: string
  name: string
  description?: string
  color: string
  isActive: boolean
  sortOrder: number
  coursesCount?: number
  createdAt: string
  updatedAt: string
  createdBy?: User
  updatedBy?: User
}

export interface CreateTrainingCategoryRequest {
  code: string
  name: string
  description?: string
  color?: string
  isActive?: boolean
  sortOrder?: number
}

// Training Type Types
export interface TrainingType {
  _id: string
  code: string
  name: string
  description?: string
  deliveryMethod: DeliveryMethod
  duration?: {
    value: number
    unit: 'minutes' | 'hours' | 'days' | 'weeks'
  }
  maxParticipants: number
  requiresAssessment: boolean
  passingScore: number
  certificateTemplate?: string
  isActive: boolean
  sortOrder: number
  coursesCount?: number
  createdAt: string
  updatedAt: string
  createdBy?: User
  updatedBy?: User
}

export type DeliveryMethod = 
  | 'Instructor-led' 
  | 'Self-paced' 
  | 'Webinar' 
  | 'On-the-job' 
  | 'Blended' 
  | 'Virtual Classroom'

export interface CreateTrainingTypeRequest {
  code: string
  name: string
  description?: string
  deliveryMethod: DeliveryMethod
  duration?: {
    value: number
    unit: 'minutes' | 'hours' | 'days' | 'weeks'
  }
  maxParticipants?: number
  requiresAssessment?: boolean
  passingScore?: number
  certificateTemplate?: string
  isActive?: boolean
  sortOrder?: number
}

// Course Types
export interface Course {
  _id: string
  code: string
  title: string
  description: string
  version: string
  fullCode: string
  category: TrainingCategory
  trainingType: TrainingType
  objectives?: string[]
  prerequisites?: CoursePrerequisite[]
  content: CourseContent
  assessment?: CourseAssessment
  certification?: CourseCertification
  status: CourseStatus
  effectiveDate?: string
  expiryDate?: string
  isActive: boolean
  totalDuration: number
  approvedBy?: User
  approvedDate?: string
  createdAt: string
  updatedAt: string
  createdBy?: User
  updatedBy?: User
}

export interface CoursePrerequisite {
  course?: Course
  description?: string
}

export interface CourseContent {
  modules: CourseModule[]
}

export interface CourseModule {
  title: string
  description?: string
  duration?: {
    value: number
    unit: 'minutes' | 'hours'
  }
  resources?: CourseResource[]
}

export interface CourseResource {
  type: 'document' | 'video' | 'presentation' | 'link' | 'other'
  title: string
  url?: string
  documentId?: string
}

export interface CourseAssessment {
  isRequired: boolean
  type: 'quiz' | 'assignment' | 'practical' | 'exam'
  passingScore: number
  timeLimit?: {
    value: number
    unit: 'minutes' | 'hours'
  }
  attempts: number
}

export interface CourseCertification {
  isAvailable: boolean
  validityPeriod?: {
    value: number
    unit: 'months' | 'years'
  }
  template?: string
}

export type CourseStatus = 'Draft' | 'Review' | 'Approved' | 'Published' | 'Archived'

export interface CreateCourseRequest {
  code: string
  title: string
  description: string
  version: string
  category: string
  trainingType: string
  objectives?: string[]
  prerequisites?: Omit<CoursePrerequisite, 'course'>[]
  content?: CourseContent
  assessment?: CourseAssessment
  certification?: CourseCertification
  status?: CourseStatus
  effectiveDate?: string
  expiryDate?: string
  isActive?: boolean
}

// Role Training Types
export interface RoleTraining {
  _id: string
  roleName: string
  roleCode: string
  department: string
  level: RoleLevel
  requiredTrainings: RequiredTraining[]
  optionalTrainings: OptionalTraining[]
  competencies: Competency[]
  isActive: boolean
  effectiveDate: string
  reviewDate?: string
  totalRequiredTrainings: number
  criticalTrainingsCount: number
  approvedBy?: User
  approvedDate?: string
  createdAt: string
  updatedAt: string
  createdBy?: User
  updatedBy?: User
}

export type RoleLevel = 'Entry' | 'Junior' | 'Senior' | 'Lead' | 'Manager' | 'Director' | 'Executive'

export interface RequiredTraining {
  course: Course
  category: TrainingCategory
  priority: Priority
  frequency: TrainingFrequency
  dueWithinDays: number
  isRequired: boolean
  effectiveDate: string
  expiryDate?: string
  notes?: string
}

export interface OptionalTraining {
  course: Course
  category: TrainingCategory
  recommendedLevel: 'Beginner' | 'Intermediate' | 'Advanced'
  benefits?: string
}

export interface Competency {
  name: string
  description?: string
  level: 'Basic' | 'Intermediate' | 'Advanced' | 'Expert'
  assessmentMethod: 'Training' | 'Assessment' | 'Observation' | 'Portfolio' | 'Interview'
}

export type Priority = 'Critical' | 'High' | 'Medium' | 'Low'
export type TrainingFrequency = 'Once' | 'Annual' | 'Biennial' | 'Triennial' | 'As-needed'

// Training Requirement Types
export interface TrainingRequirement {
  _id: string
  title: string
  description: string
  requirementType: RequirementType
  source: RequirementSource
  sourceReference?: string
  applicableDepartments: string[]
  applicableRoles: string[]
  linkedDocuments: LinkedDocument[]
  relatedCourses: RelatedCourse[]
  frequency: TrainingFrequency
  priority: Priority
  complianceDeadline?: string
  reviewCycle?: {
    value: number
    unit: 'months' | 'years'
  }
  lastReviewDate?: string
  nextReviewDate?: string
  status: RequirementStatus
  implementationDate: string
  effectiveDate: string
  expiryDate?: string
  isActive: boolean
  tags: string[]
  linkedDocumentsCount: number
  relatedCoursesCount: number
  complianceStatus: string
  approvedBy?: User
  approvedDate?: string
  reviewedBy?: User
  createdAt: string
  updatedAt: string
  createdBy?: User
  updatedBy?: User
}

export type RequirementType = 
  | 'Regulatory' 
  | 'Compliance' 
  | 'Quality' 
  | 'Safety' 
  | 'Operational' 
  | 'Professional Development'

export type RequirementSource = 
  | 'FDA' 
  | 'EMA' 
  | 'ICH' 
  | 'ISO' 
  | 'GMP' 
  | 'GCP' 
  | 'GLP' 
  | 'OSHA' 
  | 'Company Policy' 
  | 'Industry Standard' 
  | 'Other'

export interface LinkedDocument {
  documentType: DocumentType
  documentId: string
  documentTitle: string
  version?: string
  url?: string
  isRequired: boolean
  notes?: string
}

export type DocumentType = 'SOP' | 'Policy' | 'Work Instruction' | 'Form' | 'Template' | 'Guideline' | 'Other'

export interface RelatedCourse {
  course: Course
  relationship: 'Supports' | 'Addresses' | 'Complements' | 'Required for'
  coverage: 'Full' | 'Partial' | 'Introduction'
  notes?: string
}

export type RequirementStatus = 'Active' | 'Draft' | 'Under Review' | 'Suspended' | 'Obsolete'

// Form Types
export interface FormState {
  isLoading: boolean
  error: string | null
}

// UI Component Types
export interface SelectOption {
  value: string
  label: string
  color?: string
}

export interface TableColumn<T> {
  key: keyof T | string
  label: string
  sortable?: boolean
  render?: (value: unknown, item: T) => React.ReactNode
}

export interface FilterConfig {
  key: string
  label: string
  type: 'select' | 'search' | 'date'
  options?: SelectOption[]
  placeholder?: string
}