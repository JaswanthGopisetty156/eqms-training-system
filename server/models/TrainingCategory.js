const mongoose = require('mongoose');

const trainingCategorySchema = new mongoose.Schema({
  code: {
    type: String,
    required: [true, 'Category code is required'],
    unique: true,
    trim: true,
    uppercase: true,
    maxlength: [10, 'Category code cannot exceed 10 characters']
  },
  name: {
    type: String,
    required: [true, 'Category name is required'],
    trim: true,
    maxlength: [100, 'Category name cannot exceed 100 characters']
  },
  description: {
    type: String,
    trim: true,
    maxlength: [500, 'Description cannot exceed 500 characters']
  },
  color: {
    type: String,
    default: '#3B82F6', // Blue color as default
    match: [/^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/, 'Please enter a valid hex color']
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
trainingCategorySchema.index({ code: 1 });
trainingCategorySchema.index({ isActive: 1, sortOrder: 1 });

// Virtual for courses count
trainingCategorySchema.virtual('coursesCount', {
  ref: 'Course',
  localField: '_id',
  foreignField: 'category',
  count: true
});

module.exports = mongoose.model('TrainingCategory', trainingCategorySchema);