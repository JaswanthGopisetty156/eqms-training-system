const mongoose = require('mongoose');

const courseSchema = new mongoose.Schema({
  code: {
    type: String,
    required: [true, 'Course code is required'],
    trim: true,
    uppercase: true,
    maxlength: [20, 'Course code cannot exceed 20 characters']
  },
  title: {
    type: String,
    required: [true, 'Course title is required'],
    trim: true,
    maxlength: [200, 'Course title cannot exceed 200 characters']
  },
  description: {
    type: String,
    required: [true, 'Course description is required'],
    trim: true,
    maxlength: [2000, 'Course description cannot exceed 2000 characters']
  },
  version: {
    type: String,
    required: [true, 'Version is required'],
    trim: true,
    default: '1.0'
  },
  category: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'TrainingCategory',
    required: [true, 'Training category is required']
  },
  trainingType: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'TrainingType',
    required: [true, 'Training type is required']
  },
  objectives: [{
    type: String,
    trim: true,
    maxlength: [500, 'Each objective cannot exceed 500 characters']
  }],
  prerequisites: [{
    course: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Course'
    },
    description: {
      type: String,
      trim: true,
      maxlength: [200, 'Prerequisite description cannot exceed 200 characters']
    }
  }],
  content: {
    modules: [{
      title: {
        type: String,
        required: true,
        trim: true,
        maxlength: [200, 'Module title cannot exceed 200 characters']
      },
      description: {
        type: String,
        trim: true,
        maxlength: [1000, 'Module description cannot exceed 1000 characters']
      },
      duration: {
        value: Number,
        unit: {
          type: String,
          enum: ['minutes', 'hours'],
          default: 'minutes'
        }
      },
      resources: [{
        type: {
          type: String,
          enum: ['document', 'video', 'presentation', 'link', 'other'],
          required: true
        },
        title: {
          type: String,
          required: true,
          trim: true
        },
        url: {
          type: String,
          trim: true
        },
        documentId: {
          type: String, // Reference to DMS document
          trim: true
        }
      }]
    }]
  },
  assessment: {
    isRequired: {
      type: Boolean,
      default: false
    },
    type: {
      type: String,
      enum: ['quiz', 'assignment', 'practical', 'exam'],
      default: 'quiz'
    },
    passingScore: {
      type: Number,
      min: [0, 'Passing score must be between 0 and 100'],
      max: [100, 'Passing score must be between 0 and 100'],
      default: 80
    },
    timeLimit: {
      value: Number,
      unit: {
        type: String,
        enum: ['minutes', 'hours'],
        default: 'minutes'
      }
    },
    attempts: {
      type: Number,
      min: [1, 'Must allow at least 1 attempt'],
      default: 3
    }
  },
  certification: {
    isAvailable: {
      type: Boolean,
      default: false
    },
    validityPeriod: {
      value: Number,
      unit: {
        type: String,
        enum: ['months', 'years'],
        default: 'years'
      }
    },
    template: {
      type: String,
      trim: true
    }
  },
  status: {
    type: String,
    enum: ['Draft', 'Review', 'Approved', 'Published', 'Archived'],
    default: 'Draft'
  },
  effectiveDate: {
    type: Date
  },
  expiryDate: {
    type: Date
  },
  isActive: {
    type: Boolean,
    default: true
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

// Compound index for unique course code + version
courseSchema.index({ code: 1, version: 1 }, { unique: true });

// Other indexes for performance
courseSchema.index({ category: 1, trainingType: 1 });
courseSchema.index({ status: 1, isActive: 1 });
courseSchema.index({ effectiveDate: 1, expiryDate: 1 });

// Virtual for full course identifier
courseSchema.virtual('fullCode').get(function() {
  return `${this.code}-v${this.version}`;
});

// Virtual for total duration
courseSchema.virtual('totalDuration').get(function() {
  if (!this.content.modules || this.content.modules.length === 0) return 0;
  
  return this.content.modules.reduce((total, module) => {
    if (module.duration && module.duration.value) {
      // Convert everything to minutes for consistency
      const minutes = module.duration.unit === 'hours' 
        ? module.duration.value * 60 
        : module.duration.value;
      return total + minutes;
    }
    return total;
  }, 0);
});

module.exports = mongoose.model('Course', courseSchema);