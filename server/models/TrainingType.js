const mongoose = require('mongoose');

const trainingTypeSchema = new mongoose.Schema({
  code: {
    type: String,
    required: [true, 'Training type code is required'],
    unique: true,
    trim: true,
    uppercase: true,
    maxlength: [10, 'Training type code cannot exceed 10 characters']
  },
  name: {
    type: String,
    required: [true, 'Training type name is required'],
    trim: true,
    maxlength: [100, 'Training type name cannot exceed 100 characters']
  },
  description: {
    type: String,
    trim: true,
    maxlength: [500, 'Description cannot exceed 500 characters']
  },
  deliveryMethod: {
    type: String,
    required: [true, 'Delivery method is required'],
    enum: ['Instructor-led', 'Self-paced', 'Webinar', 'On-the-job', 'Blended', 'Virtual Classroom'],
    default: 'Instructor-led'
  },
  duration: {
    value: {
      type: Number,
      min: [0, 'Duration must be positive']
    },
    unit: {
      type: String,
      enum: ['minutes', 'hours', 'days', 'weeks'],
      default: 'hours'
    }
  },
  maxParticipants: {
    type: Number,
    min: [1, 'Maximum participants must be at least 1'],
    default: 25
  },
  requiresAssessment: {
    type: Boolean,
    default: false
  },
  passingScore: {
    type: Number,
    min: [0, 'Passing score must be between 0 and 100'],
    max: [100, 'Passing score must be between 0 and 100'],
    default: 80
  },
  certificateTemplate: {
    type: String,
    trim: true
  },
  isActive: {
    type: Boolean,
    default: true
  },
  sortOrder: {
    type: Number,
    default: 0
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

// Index for performance
trainingTypeSchema.index({ code: 1 });
trainingTypeSchema.index({ deliveryMethod: 1 });
trainingTypeSchema.index({ isActive: 1, sortOrder: 1 });

// Virtual for courses count
trainingTypeSchema.virtual('coursesCount', {
  ref: 'Course',
  localField: '_id',
  foreignField: 'trainingType',
  count: true
});

module.exports = mongoose.model('TrainingType', trainingTypeSchema);