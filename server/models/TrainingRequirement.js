const mongoose = require('mongoose');

const trainingRequirementSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Training requirement title is required'],
    trim: true,
    maxlength: [200, 'Title cannot exceed 200 characters']
  },
  description: {
    type: String,
    required: [true, 'Description is required'],
    trim: true,
    maxlength: [1000, 'Description cannot exceed 1000 characters']
  },
  requirementType: {
    type: String,
    enum: ['Regulatory', 'Compliance', 'Quality', 'Safety', 'Operational', 'Professional Development'],
    required: [true, 'Requirement type is required']
  },
  source: {
    type: String,
    enum: ['FDA', 'EMA', 'ICH', 'ISO', 'GMP', 'GCP', 'GLP', 'OSHA', 'Company Policy', 'Industry Standard', 'Other'],
    required: [true, 'Source is required']
  },
  sourceReference: {
    type: String,
    trim: true,
    maxlength: [100, 'Source reference cannot exceed 100 characters']
  },
  applicableDepartments: [{
    type: String,
    trim: true,
    maxlength: [100, 'Department name cannot exceed 100 characters']
  }],
  applicableRoles: [{
    type: String,
    trim: true,
    maxlength: [100, 'Role name cannot exceed 100 characters']
  }],
  linkedDocuments: [{
    documentType: {
      type: String,
      enum: ['SOP', 'Policy', 'Work Instruction', 'Form', 'Template', 'Guideline', 'Other'],
      required: true
    },
    documentId: {
      type: String,
      required: true,
      trim: true
    },
    documentTitle: {
      type: String,
      required: true,
      trim: true,
      maxlength: [200, 'Document title cannot exceed 200 characters']
    },
    version: {
      type: String,
      trim: true,
      default: '1.0'
    },
    url: {
      type: String,
      trim: true
    },
    isRequired: {
      type: Boolean,
      default: true
    },
    notes: {
      type: String,
      trim: true,
      maxlength: [500, 'Notes cannot exceed 500 characters']
    }
  }],
  relatedCourses: [{
    course: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Course',
      required: true
    },
    relationship: {
      type: String,
      enum: ['Supports', 'Addresses', 'Complements', 'Required for'],
      default: 'Supports'
    },
    coverage: {
      type: String,
      enum: ['Full', 'Partial', 'Introduction'],
      default: 'Full'
    },
    notes: {
      type: String,
      trim: true,
      maxlength: [500, 'Notes cannot exceed 500 characters']
    }
  }],
  frequency: {
    type: String,
    enum: ['Once', 'Annual', 'Biennial', 'Triennial', 'Quarterly', 'Monthly', 'As-needed'],
    default: 'Annual'
  },
  priority: {
    type: String,
    enum: ['Critical', 'High', 'Medium', 'Low'],
    default: 'Medium'
  },
  complianceDeadline: {
    type: Date
  },
  reviewCycle: {
    value: {
      type: Number,
      min: [1, 'Review cycle must be at least 1']
    },
    unit: {
      type: String,
      enum: ['months', 'years'],
      default: 'years'
    }
  },
  lastReviewDate: {
    type: Date
  },
  nextReviewDate: {
    type: Date
  },
  status: {
    type: String,
    enum: ['Active', 'Draft', 'Under Review', 'Suspended', 'Obsolete'],
    default: 'Active'
  },
  implementationDate: {
    type: Date,
    default: Date.now
  },
  effectiveDate: {
    type: Date,
    default: Date.now
  },
  expiryDate: {
    type: Date
  },
  isActive: {
    type: Boolean,
    default: true
  },
  tags: [{
    type: String,
    trim: true,
    maxlength: [50, 'Tag cannot exceed 50 characters']
  }],
  approvedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  approvedDate: {
    type: Date
  },
  reviewedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  updatedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Indexes for performance
trainingRequirementSchema.index({ requirementType: 1, source: 1 });
trainingRequirementSchema.index({ status: 1, isActive: 1 });
trainingRequirementSchema.index({ priority: 1, complianceDeadline: 1 });
trainingRequirementSchema.index({ applicableDepartments: 1 });
trainingRequirementSchema.index({ tags: 1 });
trainingRequirementSchema.index({ effectiveDate: 1, expiryDate: 1 });

// Virtual for linked documents count
trainingRequirementSchema.virtual('linkedDocumentsCount').get(function() {
  return this.linkedDocuments ? this.linkedDocuments.length : 0;
});

// Virtual for related courses count
trainingRequirementSchema.virtual('relatedCoursesCount').get(function() {
  return this.relatedCourses ? this.relatedCourses.length : 0;
});

// Virtual for compliance status
trainingRequirementSchema.virtual('complianceStatus').get(function() {
  if (!this.complianceDeadline) return 'No Deadline';
  
  const now = new Date();
  const deadline = new Date(this.complianceDeadline);
  const daysToDeadline = Math.ceil((deadline - now) / (1000 * 60 * 60 * 24));
  
  if (daysToDeadline < 0) return 'Overdue';
  if (daysToDeadline <= 30) return 'Due Soon';
  if (daysToDeadline <= 90) return 'Upcoming';
  return 'Current';
});

module.exports = mongoose.model('TrainingRequirement', trainingRequirementSchema);