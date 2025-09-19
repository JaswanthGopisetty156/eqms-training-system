const express = require('express');
const Joi = require('joi');
const Course = require('../models/Course');
const { auth, isAdmin, isAdminOrTrainer } = require('../middleware/auth');

const router = express.Router();

// Validation schemas
const courseSchema = Joi.object({
  code: Joi.string().max(20).required(),
  title: Joi.string().max(200).required(),
  description: Joi.string().max(2000).required(),
  version: Joi.string().required(),
  category: Joi.string().required(),
  trainingType: Joi.string().required(),
  objectives: Joi.array().items(Joi.string().max(500)).optional(),
  prerequisites: Joi.array().items(
    Joi.object({
      course: Joi.string().optional(),
      description: Joi.string().max(200).optional()
    })
  ).optional(),
  content: Joi.object({
    modules: Joi.array().items(
      Joi.object({
        title: Joi.string().max(200).required(),
        description: Joi.string().max(1000).optional(),
        duration: Joi.object({
          value: Joi.number().min(0).optional(),
          unit: Joi.string().valid('minutes', 'hours').optional()
        }).optional(),
        resources: Joi.array().items(
          Joi.object({
            type: Joi.string().valid('document', 'video', 'presentation', 'link', 'other').required(),
            title: Joi.string().required(),
            url: Joi.string().optional(),
            documentId: Joi.string().optional()
          })
        ).optional()
      })
    ).optional()
  }).optional(),
  assessment: Joi.object({
    isRequired: Joi.boolean().optional(),
    type: Joi.string().valid('quiz', 'assignment', 'practical', 'exam').optional(),
    passingScore: Joi.number().min(0).max(100).optional(),
    timeLimit: Joi.object({
      value: Joi.number().min(0).optional(),
      unit: Joi.string().valid('minutes', 'hours').optional()
    }).optional(),
    attempts: Joi.number().min(1).optional()
  }).optional(),
  certification: Joi.object({
    isAvailable: Joi.boolean().optional(),
    validityPeriod: Joi.object({
      value: Joi.number().min(0).optional(),
      unit: Joi.string().valid('months', 'years').optional()
    }).optional(),
    template: Joi.string().optional()
  }).optional(),
  status: Joi.string().valid('Draft', 'Review', 'Approved', 'Published', 'Archived').optional(),
  effectiveDate: Joi.date().optional(),
  expiryDate: Joi.date().optional(),
  isActive: Joi.boolean().optional()
});

// @route   GET /api/courses
// @desc    Get all courses
// @access  Private
router.get('/', auth, async (req, res) => {
  try {
    const { 
      page = 1, 
      limit = 10, 
      sortBy = 'createdAt', 
      sortOrder = 'desc',
      isActive,
      status,
      category,
      trainingType,
      search 
    } = req.query;

    // Build filter
    const filter = {};
    if (isActive !== undefined) {
      filter.isActive = isActive === 'true';
    }
    if (status) {
      filter.status = status;
    }
    if (category) {
      filter.category = category;
    }
    if (trainingType) {
      filter.trainingType = trainingType;
    }
    if (search) {
      filter.$or = [
        { code: { $regex: search, $options: 'i' } },
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }

    // Build sort
    const sort = {};
    sort[sortBy] = sortOrder === 'desc' ? -1 : 1;

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const [courses, total] = await Promise.all([
      Course.find(filter)
        .populate('category', 'code name color')
        .populate('trainingType', 'code name deliveryMethod')
        .populate('createdBy', 'firstName lastName username')
        .populate('updatedBy', 'firstName lastName username')
        .populate('approvedBy', 'firstName lastName username')
        .sort(sort)
        .skip(skip)
        .limit(parseInt(limit)),
      Course.countDocuments(filter)
    ]);

    res.json({
      courses,
      pagination: {
        currentPage: parseInt(page),
        totalPages: Math.ceil(total / parseInt(limit)),
        totalItems: total,
        itemsPerPage: parseInt(limit)
      }
    });

  } catch (error) {
    console.error('Get courses error:', error);
    res.status(500).json({ 
      message: 'Internal server error while fetching courses' 
    });
  }
});

// @route   GET /api/courses/:id
// @desc    Get course by ID
// @access  Private
router.get('/:id', auth, async (req, res) => {
  try {
    const course = await Course.findById(req.params.id)
      .populate('category', 'code name color description')
      .populate('trainingType', 'code name deliveryMethod duration maxParticipants')
      .populate('prerequisites.course', 'code title version')
      .populate('createdBy', 'firstName lastName username')
      .populate('updatedBy', 'firstName lastName username')
      .populate('approvedBy', 'firstName lastName username');

    if (!course) {
      return res.status(404).json({ 
        message: 'Course not found' 
      });
    }

    res.json({ course });

  } catch (error) {
    console.error('Get course error:', error);
    if (error.name === 'CastError') {
      return res.status(400).json({ 
        message: 'Invalid course ID format' 
      });
    }
    res.status(500).json({ 
      message: 'Internal server error while fetching course' 
    });
  }
});

// @route   POST /api/courses
// @desc    Create new course
// @access  Private (Admin or Trainer)
router.post('/', auth, isAdminOrTrainer, async (req, res) => {
  try {
    // Validate input
    const { error } = courseSchema.validate(req.body);
    if (error) {
      return res.status(400).json({ 
        message: error.details[0].message 
      });
    }

    const { code, version } = req.body;

    // Check if course code + version already exists
    const existingCourse = await Course.findOne({ 
      code: code.toUpperCase(),
      version: version
    });

    if (existingCourse) {
      return res.status(400).json({ 
        message: 'Course with this code and version already exists' 
      });
    }

    const course = new Course({
      ...req.body,
      code: code.toUpperCase(),
      createdBy: req.user._id
    });

    await course.save();

    const populatedCourse = await Course.findById(course._id)
      .populate('category', 'code name color')
      .populate('trainingType', 'code name deliveryMethod')
      .populate('createdBy', 'firstName lastName username');

    res.status(201).json({
      message: 'Course created successfully',
      course: populatedCourse
    });

  } catch (error) {
    console.error('Create course error:', error);
    res.status(500).json({ 
      message: 'Internal server error while creating course' 
    });
  }
});

// @route   PUT /api/courses/:id
// @desc    Update course
// @access  Private (Admin or Trainer)
router.put('/:id', auth, isAdminOrTrainer, async (req, res) => {
  try {
    // Validate input
    const { error } = courseSchema.validate(req.body);
    if (error) {
      return res.status(400).json({ 
        message: error.details[0].message 
      });
    }

    const { code, version } = req.body;

    // Check if course exists
    const course = await Course.findById(req.params.id);
    if (!course) {
      return res.status(404).json({ 
        message: 'Course not found' 
      });
    }

    // Check if course code + version already exists (exclude current course)
    if ((code && code.toUpperCase() !== course.code) || (version && version !== course.version)) {
      const existingCourse = await Course.findOne({ 
        code: code ? code.toUpperCase() : course.code,
        version: version || course.version,
        _id: { $ne: req.params.id }
      });

      if (existingCourse) {
        return res.status(400).json({ 
          message: 'Course with this code and version already exists' 
        });
      }
    }

    // Update course
    const updatedCourse = await Course.findByIdAndUpdate(
      req.params.id,
      {
        ...req.body,
        code: code ? code.toUpperCase() : course.code,
        updatedBy: req.user._id
      },
      { new: true, runValidators: true }
    ).populate('category', 'code name color')
     .populate('trainingType', 'code name deliveryMethod')
     .populate('createdBy', 'firstName lastName username')
     .populate('updatedBy', 'firstName lastName username');

    res.json({
      message: 'Course updated successfully',
      course: updatedCourse
    });

  } catch (error) {
    console.error('Update course error:', error);
    if (error.name === 'CastError') {
      return res.status(400).json({ 
        message: 'Invalid course ID format' 
      });
    }
    res.status(500).json({ 
      message: 'Internal server error while updating course' 
    });
  }
});

// @route   DELETE /api/courses/:id
// @desc    Delete course (soft delete - set isActive to false)
// @access  Private (Admin only)
router.delete('/:id', auth, isAdmin, async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);
    
    if (!course) {
      return res.status(404).json({ 
        message: 'Course not found' 
      });
    }

    // Soft delete - set isActive to false
    const updatedCourse = await Course.findByIdAndUpdate(
      req.params.id,
      { 
        isActive: false,
        updatedBy: req.user._id
      },
      { new: true }
    );

    res.json({
      message: 'Course deactivated successfully',
      course: updatedCourse
    });

  } catch (error) {
    console.error('Delete course error:', error);
    if (error.name === 'CastError') {
      return res.status(400).json({ 
        message: 'Invalid course ID format' 
      });
    }
    res.status(500).json({ 
      message: 'Internal server error while deleting course' 
    });
  }
});

// @route   PUT /api/courses/:id/approve
// @desc    Approve course
// @access  Private (Admin only)
router.put('/:id/approve', auth, isAdmin, async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);
    
    if (!course) {
      return res.status(404).json({ 
        message: 'Course not found' 
      });
    }

    const updatedCourse = await Course.findByIdAndUpdate(
      req.params.id,
      { 
        status: 'Approved',
        approvedBy: req.user._id,
        approvedDate: new Date(),
        updatedBy: req.user._id
      },
      { new: true }
    ).populate('approvedBy', 'firstName lastName username');

    res.json({
      message: 'Course approved successfully',
      course: updatedCourse
    });

  } catch (error) {
    console.error('Approve course error:', error);
    res.status(500).json({ 
      message: 'Internal server error while approving course' 
    });
  }
});

// @route   GET /api/courses/active/list
// @desc    Get all active courses for dropdowns
// @access  Private
router.get('/active/list', auth, async (req, res) => {
  try {
    const courses = await Course.find({ 
      isActive: true,
      status: { $in: ['Approved', 'Published'] }
    })
      .select('_id code title version fullCode category trainingType')
      .populate('category', 'name color')
      .populate('trainingType', 'name deliveryMethod')
      .sort('code title');

    res.json({ courses });

  } catch (error) {
    console.error('Get active courses error:', error);
    res.status(500).json({ 
      message: 'Internal server error while fetching active courses' 
    });
  }
});

module.exports = router;