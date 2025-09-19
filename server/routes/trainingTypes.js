const express = require('express');
const Joi = require('joi');
const TrainingType = require('../models/TrainingType');
const { auth, isAdmin } = require('../middleware/auth');

const router = express.Router();

// Validation schema
const trainingTypeSchema = Joi.object({
  code: Joi.string().max(10).required(),
  name: Joi.string().max(100).required(),
  description: Joi.string().max(500).optional().allow(''),
  deliveryMethod: Joi.string().valid('Instructor-led', 'Self-paced', 'Webinar', 'On-the-job', 'Blended', 'Virtual Classroom').required(),
  duration: Joi.object({
    value: Joi.number().min(0).optional(),
    unit: Joi.string().valid('minutes', 'hours', 'days', 'weeks').optional()
  }).optional(),
  maxParticipants: Joi.number().min(1).optional(),
  requiresAssessment: Joi.boolean().optional(),
  passingScore: Joi.number().min(0).max(100).optional(),
  certificateTemplate: Joi.string().optional().allow(''),
  isActive: Joi.boolean().optional(),
  sortOrder: Joi.number().integer().min(0).optional()
});

// @route   GET /api/training-types
// @desc    Get all training types
// @access  Private
router.get('/', auth, async (req, res) => {
  try {
    const { 
      page = 1, 
      limit = 10, 
      sortBy = 'sortOrder', 
      sortOrder = 'asc',
      isActive,
      deliveryMethod,
      search 
    } = req.query;

    // Build filter
    const filter = {};
    if (isActive !== undefined) {
      filter.isActive = isActive === 'true';
    }
    if (deliveryMethod) {
      filter.deliveryMethod = deliveryMethod;
    }
    if (search) {
      filter.$or = [
        { code: { $regex: search, $options: 'i' } },
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }

    // Build sort
    const sort = {};
    sort[sortBy] = sortOrder === 'desc' ? -1 : 1;

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const [trainingTypes, total] = await Promise.all([
      TrainingType.find(filter)
        .populate('createdBy', 'firstName lastName username')
        .populate('updatedBy', 'firstName lastName username')
        .populate('coursesCount')
        .sort(sort)
        .skip(skip)
        .limit(parseInt(limit)),
      TrainingType.countDocuments(filter)
    ]);

    res.json({
      trainingTypes,
      pagination: {
        currentPage: parseInt(page),
        totalPages: Math.ceil(total / parseInt(limit)),
        totalItems: total,
        itemsPerPage: parseInt(limit)
      }
    });

  } catch (error) {
    console.error('Get training types error:', error);
    res.status(500).json({ 
      message: 'Internal server error while fetching training types' 
    });
  }
});

// @route   GET /api/training-types/:id
// @desc    Get training type by ID
// @access  Private
router.get('/:id', auth, async (req, res) => {
  try {
    const trainingType = await TrainingType.findById(req.params.id)
      .populate('createdBy', 'firstName lastName username')
      .populate('updatedBy', 'firstName lastName username')
      .populate('coursesCount');

    if (!trainingType) {
      return res.status(404).json({ 
        message: 'Training type not found' 
      });
    }

    res.json({ trainingType });

  } catch (error) {
    console.error('Get training type error:', error);
    if (error.name === 'CastError') {
      return res.status(400).json({ 
        message: 'Invalid training type ID format' 
      });
    }
    res.status(500).json({ 
      message: 'Internal server error while fetching training type' 
    });
  }
});

// @route   POST /api/training-types
// @desc    Create new training type
// @access  Private (Admin only)
router.post('/', auth, isAdmin, async (req, res) => {
  try {
    // Validate input
    const { error } = trainingTypeSchema.validate(req.body);
    if (error) {
      return res.status(400).json({ 
        message: error.details[0].message 
      });
    }

    const { 
      code, 
      name, 
      description, 
      deliveryMethod, 
      duration, 
      maxParticipants, 
      requiresAssessment, 
      passingScore, 
      certificateTemplate, 
      isActive, 
      sortOrder 
    } = req.body;

    // Check if code already exists
    const existingType = await TrainingType.findOne({ 
      code: code.toUpperCase() 
    });

    if (existingType) {
      return res.status(400).json({ 
        message: 'Training type code already exists' 
      });
    }

    const trainingType = new TrainingType({
      code: code.toUpperCase(),
      name,
      description,
      deliveryMethod,
      duration,
      maxParticipants,
      requiresAssessment,
      passingScore,
      certificateTemplate,
      isActive,
      sortOrder,
      createdBy: req.user._id
    });

    await trainingType.save();

    const populatedType = await TrainingType.findById(trainingType._id)
      .populate('createdBy', 'firstName lastName username');

    res.status(201).json({
      message: 'Training type created successfully',
      trainingType: populatedType
    });

  } catch (error) {
    console.error('Create training type error:', error);
    res.status(500).json({ 
      message: 'Internal server error while creating training type' 
    });
  }
});

// @route   PUT /api/training-types/:id
// @desc    Update training type
// @access  Private (Admin only)
router.put('/:id', auth, isAdmin, async (req, res) => {
  try {
    // Validate input
    const { error } = trainingTypeSchema.validate(req.body);
    if (error) {
      return res.status(400).json({ 
        message: error.details[0].message 
      });
    }

    const { 
      code, 
      name, 
      description, 
      deliveryMethod, 
      duration, 
      maxParticipants, 
      requiresAssessment, 
      passingScore, 
      certificateTemplate, 
      isActive, 
      sortOrder 
    } = req.body;

    // Check if training type exists
    const trainingType = await TrainingType.findById(req.params.id);
    if (!trainingType) {
      return res.status(404).json({ 
        message: 'Training type not found' 
      });
    }

    // Check if code already exists (exclude current type)
    if (code && code.toUpperCase() !== trainingType.code) {
      const existingType = await TrainingType.findOne({ 
        code: code.toUpperCase(),
        _id: { $ne: req.params.id }
      });

      if (existingType) {
        return res.status(400).json({ 
          message: 'Training type code already exists' 
        });
      }
    }

    // Update training type
    const updatedType = await TrainingType.findByIdAndUpdate(
      req.params.id,
      {
        code: code ? code.toUpperCase() : trainingType.code,
        name: name || trainingType.name,
        description: description !== undefined ? description : trainingType.description,
        deliveryMethod: deliveryMethod || trainingType.deliveryMethod,
        duration: duration !== undefined ? duration : trainingType.duration,
        maxParticipants: maxParticipants !== undefined ? maxParticipants : trainingType.maxParticipants,
        requiresAssessment: requiresAssessment !== undefined ? requiresAssessment : trainingType.requiresAssessment,
        passingScore: passingScore !== undefined ? passingScore : trainingType.passingScore,
        certificateTemplate: certificateTemplate !== undefined ? certificateTemplate : trainingType.certificateTemplate,
        isActive: isActive !== undefined ? isActive : trainingType.isActive,
        sortOrder: sortOrder !== undefined ? sortOrder : trainingType.sortOrder,
        updatedBy: req.user._id
      },
      { new: true, runValidators: true }
    ).populate('createdBy', 'firstName lastName username')
     .populate('updatedBy', 'firstName lastName username');

    res.json({
      message: 'Training type updated successfully',
      trainingType: updatedType
    });

  } catch (error) {
    console.error('Update training type error:', error);
    if (error.name === 'CastError') {
      return res.status(400).json({ 
        message: 'Invalid training type ID format' 
      });
    }
    res.status(500).json({ 
      message: 'Internal server error while updating training type' 
    });
  }
});

// @route   DELETE /api/training-types/:id
// @desc    Delete training type (soft delete - set isActive to false)
// @access  Private (Admin only)
router.delete('/:id', auth, isAdmin, async (req, res) => {
  try {
    const trainingType = await TrainingType.findById(req.params.id);
    
    if (!trainingType) {
      return res.status(404).json({ 
        message: 'Training type not found' 
      });
    }

    // Soft delete - set isActive to false
    const updatedType = await TrainingType.findByIdAndUpdate(
      req.params.id,
      { 
        isActive: false,
        updatedBy: req.user._id
      },
      { new: true }
    );

    res.json({
      message: 'Training type deactivated successfully',
      trainingType: updatedType
    });

  } catch (error) {
    console.error('Delete training type error:', error);
    if (error.name === 'CastError') {
      return res.status(400).json({ 
        message: 'Invalid training type ID format' 
      });
    }
    res.status(500).json({ 
      message: 'Internal server error while deleting training type' 
    });
  }
});

// @route   GET /api/training-types/active/list
// @desc    Get all active training types for dropdowns
// @access  Private
router.get('/active/list', auth, async (req, res) => {
  try {
    const trainingTypes = await TrainingType.find({ isActive: true })
      .select('_id code name deliveryMethod duration maxParticipants')
      .sort('sortOrder name');

    res.json({ trainingTypes });

  } catch (error) {
    console.error('Get active training types error:', error);
    res.status(500).json({ 
      message: 'Internal server error while fetching active training types' 
    });
  }
});

module.exports = router;