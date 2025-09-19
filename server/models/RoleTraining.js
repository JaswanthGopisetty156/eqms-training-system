const mongoose = require('mongoose');

const roleTrainingSchema = new mongoose.Schema({
  roleName: {
    type: String,
    required: [true, 'Role name is required'],
    trim: true,
    maxlength: [100, 'Role name cannot exceed 100 characters']
  },
  roleCode: {
    type: String,
    required: [true, 'Role code is required'],
    trim: true,
    uppercase: true,
    maxlength: [20, 'Role code cannot exceed 20 characters']
  },
  department: {
    type: String,
    required: [true, 'Department is required'],
    trim: true,
    maxlength: [100, 'Department cannot exceed 100 characters']
  },
  level: {
    type: String,
    enum: ['Entry', 'Junior', 'Senior', 'Lead', 'Manager', 'Director', 'Executive'],
    required: [true, 'Level is required']
  },
  requiredTrainings: [{
    course: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Course',
      required: true
    },
    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'TrainingCategory',
      required: true
    },
    priority: {
      type: String,
      enum: ['Critical', 'High', 'Medium', 'Low'],
      default: 'Medium'
    },
    frequency: {
      type: String,
      enum: ['Once', 'Annual', 'Biennial', 'Triennial', 'As-needed'],
      default: 'Once'
    },
    dueWithinDays: {
      type: Number,
      min: [1, 'Due within days must be at least 1'],
      default: 30
    },
    isRequired: {
      type: Boolean,
      default: true
    },
    effectiveDate: {
      type: Date,
      default: Date.now
    },
    expiryDate: {
      type: Date
    },
    notes: {
      type: String,
      trim: true,
      maxlength: [500, 'Notes cannot exceed 500 characters']
    }
  }],
  optionalTrainings: [{
    course: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Course'
    },
    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'TrainingCategory'
    },
    recommendedLevel: {
      type: String,
      enum: ['Beginner', 'Intermediate', 'Advanced'],
      default: 'Beginner'
    },
    benefits: {
      type: String,
      trim: true,
      maxlength: [500, 'Benefits description cannot exceed 500 characters']
    }
  }],
  competencies: [{
    name: {
      type: String,
      required: true,
      trim: true,
      maxlength: [100, 'Competency name cannot exceed 100 characters']
    },
    description: {
      type: String,
      trim: true,
      maxlength: [500, 'Competency description cannot exceed 500 characters']
    },
    level: {
      type: String,
      enum: ['Basic', 'Intermediate', 'Advanced', 'Expert'],
      required: true
    },
    assessmentMethod: {
      type: String,
      enum: ['Training', 'Assessment', 'Observation', 'Portfolio', 'Interview'],
      default: 'Training'
    }
  }],
  isActive: {
    type: Boolean,
    default: true
  },
  effectiveDate: {
    type: Date,
    default: Date.now
  },
  reviewDate: {
    type: Date
  },
  approvedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  approvedDate: {
    type: Date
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

// Compound index for unique role code + department
roleTrainingSchema.index({ roleCode: 1, department: 1 }, { unique: true });

// Other indexes for performance
roleTrainingSchema.index({ department: 1, level: 1 });
roleTrainingSchema.index({ isActive: 1, effectiveDate: 1 });

// Virtual for total required trainings count
roleTrainingSchema.virtual('totalRequiredTrainings').get(function() {
  return this.requiredTrainings ? this.requiredTrainings.length : 0;
});

// Virtual for critical trainings count
roleTrainingSchema.virtual('criticalTrainingsCount').get(function() {
  return this.requiredTrainings 
    ? this.requiredTrainings.filter(t => t.priority === 'Critical').length 
    : 0;
});

module.exports = mongoose.model('RoleTraining', roleTrainingSchema);