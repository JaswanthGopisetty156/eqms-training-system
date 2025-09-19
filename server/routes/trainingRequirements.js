const express = require('express');
const Joi = require('joi');
const TrainingRequirement = require('../models/TrainingRequirement');
const { auth, isAdmin } = require('../middleware/auth');

const router = express.Router();

// Validation schema
const requirementSchema = Joi.object({
  title: Joi.string().max(200).required(),
  description: Joi.string().max(1000).required(),
  requirementType: Joi.string().valid('Regulatory', 'Compliance', 'Quality', 'Safety', 'Operational', 'Professional Development').required(),
  source: Joi.string().valid('FDA', 'EMA', 'ICH', 'ISO', 'GMP', 'GCP', 'GLP', 'OSHA', 'Company Policy', 'Industry Standard', 'Other').required(),
  sourceReference: Joi.string().max(100).optional(),
  applicableDepartments: Joi.array().items(Joi.string().max(100)).optional(),
  applicableRoles: Joi.array().items(Joi.string().max(100)).optional(),
  linkedDocuments: Joi.array().items(
    Joi.object({
      documentType: Joi.string().valid('SOP', 'Policy', 'Work Instruction', 'Form', 'Template', 'Guideline', 'Other').required(),
      documentId: Joi.string().required(),
      documentTitle: Joi.string().max(200).required(),
      version: Joi.string().optional(),
      url: Joi.string().optional(),
      isRequired: Joi.boolean().optional(),
      notes: Joi.string().max(500).optional()
    })
  ).optional(),
  relatedCourses: Joi.array().items(
    Joi.object({
      course: Joi.string().required(),
      relationship: Joi.string().valid('Supports', 'Addresses', 'Complements', 'Required for').optional(),
      coverage: Joi.string().valid('Full', 'Partial', 'Introduction').optional(),
      notes: Joi.string().max(500).optional()
    })
  ).optional(),
  frequency: Joi.string().valid('Once', 'Annual', 'Biennial', 'Triennial', 'Quarterly', 'Monthly', 'As-needed').optional(),
  priority: Joi.string().valid('Critical', 'High', 'Medium', 'Low').optional(),
  complianceDeadline: Joi.date().optional(),
  reviewCycle: Joi.object({
    value: Joi.number().min(1).optional(),
    unit: Joi.string().valid('months', 'years').optional()
  }).optional(),
  status: Joi.string().valid('Active', 'Draft', 'Under Review', 'Suspended', 'Obsolete').optional(),
  implementationDate: Joi.date().optional(),
  effectiveDate: Joi.date().optional(),
  expiryDate: Joi.date().optional(),
  isActive: Joi.boolean().optional(),
  tags: Joi.array().items(Joi.string().max(50)).optional()
});

// @route   GET /api/training-requirements
// @desc    Get all training requirements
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
      requirementType,
      source,
      priority,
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
    if (requirementType) {
      filter.requirementType = requirementType;
    }
    if (source) {
      filter.source = source;
    }
    if (priority) {
      filter.priority = priority;
    }
    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { sourceReference: { $regex: search, $options: 'i' } },
        { tags: { $in: [new RegExp(search, 'i')] } }
      ];
    }

    // Build sort
    const sort = {};
    sort[sortBy] = sortOrder === 'desc' ? -1 : 1;

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const [requirements, total] = await Promise.all([
      TrainingRequirement.find(filter)
        .populate('relatedCourses.course', 'code title version')
        .populate('createdBy', 'firstName lastName username')
        .populate('updatedBy', 'firstName lastName username')
        .populate('approvedBy', 'firstName lastName username')
        .populate('reviewedBy', 'firstName lastName username')
        .sort(sort)
        .skip(skip)
        .limit(parseInt(limit)),
      TrainingRequirement.countDocuments(filter)
    ]);

    res.json({
      requirements,
      pagination: {
        currentPage: parseInt(page),
        totalPages: Math.ceil(total / parseInt(limit)),
        totalItems: total,
        itemsPerPage: parseInt(limit)
      }
    });

  } catch (error) {
    console.error('Get training requirements error:', error);
    res.status(500).json({ 
      message: 'Internal server error while fetching training requirements' 
    });
  }
});

// @route   GET /api/training-requirements/:id
// @desc    Get training requirement by ID
// @access  Private
router.get('/:id', auth, async (req, res) => {
  try {
    const requirement = await TrainingRequirement.findById(req.params.id)
      .populate('relatedCourses.course', 'code title version description')
      .populate('createdBy', 'firstName lastName username')
      .populate('updatedBy', 'firstName lastName username')
      .populate('approvedBy', 'firstName lastName username')
      .populate('reviewedBy', 'firstName lastName username');

    if (!requirement) {
      return res.status(404).json({ 
        message: 'Training requirement not found' 
      });
    }

    res.json({ requirement });

  } catch (error) {
    console.error('Get training requirement error:', error);
    if (error.name === 'CastError') {
      return res.status(400).json({ 
        message: 'Invalid training requirement ID format' 
      });
    }
    res.status(500).json({ 
      message: 'Internal server error while fetching training requirement' 
    });
  }
});

// @route   POST /api/training-requirements
// @desc    Create new training requirement
// @access  Private (Admin only)
router.post('/', auth, isAdmin, async (req, res) => {
  try {
    // Validate input
    const { error } = requirementSchema.validate(req.body);
    if (error) {
      return res.status(400).json({ 
        message: error.details[0].message 
      });
    }

    const requirement = new TrainingRequirement({
      ...req.body,
      createdBy: req.user._id
    });

    await requirement.save();

    const populatedRequirement = await TrainingRequirement.findById(requirement._id)
      .populate('relatedCourses.course', 'code title version')
      .populate('createdBy', 'firstName lastName username');

    res.status(201).json({
      message: 'Training requirement created successfully',
      requirement: populatedRequirement
    });

  } catch (error) {
    console.error('Create training requirement error:', error);
    res.status(500).json({ 
      message: 'Internal server error while creating training requirement' 
    });
  }
});

// @route   PUT /api/training-requirements/:id
// @desc    Update training requirement
// @access  Private (Admin only)
router.put('/:id', auth, isAdmin, async (req, res) => {
  try {
    // Validate input
    const { error } = requirementSchema.validate(req.body);
    if (error) {
      return res.status(400).json({ 
        message: error.details[0].message 
      });
    }

    // Check if requirement exists
    const requirement = await TrainingRequirement.findById(req.params.id);
    if (!requirement) {
      return res.status(404).json({ 
        message: 'Training requirement not found' 
      });
    }

    // Update requirement
    const updatedRequirement = await TrainingRequirement.findByIdAndUpdate(
      req.params.id,
      {
        ...req.body,
        updatedBy: req.user._id
      },
      { new: true, runValidators: true }
    ).populate('relatedCourses.course', 'code title version')
     .populate('createdBy', 'firstName lastName username')
     .populate('updatedBy', 'firstName lastName username');

    res.json({
      message: 'Training requirement updated successfully',
      requirement: updatedRequirement
    });

  } catch (error) {
    console.error('Update training requirement error:', error);
    if (error.name === 'CastError') {
      return res.status(400).json({ 
        message: 'Invalid training requirement ID format' 
      });
    }
    res.status(500).json({ 
      message: 'Internal server error while updating training requirement' 
    });
  }
});

// @route   DELETE /api/training-requirements/:id
// @desc    Delete training requirement (soft delete)
// @access  Private (Admin only)
router.delete('/:id', auth, isAdmin, async (req, res) => {
  try {
    const requirement = await TrainingRequirement.findById(req.params.id);
    
    if (!requirement) {
      return res.status(404).json({ 
        message: 'Training requirement not found' 
      });
    }

    // Soft delete - set isActive to false
    const updatedRequirement = await TrainingRequirement.findByIdAndUpdate(
      req.params.id,
      { 
        isActive: false,
        updatedBy: req.user._id
      },
      { new: true }
    );

    res.json({
      message: 'Training requirement deactivated successfully',
      requirement: updatedRequirement
    });

  } catch (error) {
    console.error('Delete training requirement error:', error);
    if (error.name === 'CastError') {
      return res.status(400).json({ 
        message: 'Invalid training requirement ID format' 
      });
    }
    res.status(500).json({ 
      message: 'Internal server error while deleting training requirement' 
    });
  }
});

// @route   GET /api/training-requirements/compliance/dashboard
// @desc    Get compliance dashboard data
// @access  Private
router.get('/compliance/dashboard', auth, async (req, res) => {
  try {
    const now = new Date();
    
    const [
      totalRequirements,
      activeRequirements,
      criticalRequirements,
      overdueRequirements,
      dueSoonRequirements
    ] = await Promise.all([
      TrainingRequirement.countDocuments({}),
      TrainingRequirement.countDocuments({ isActive: true, status: 'Active' }),
      TrainingRequirement.countDocuments({ 
        isActive: true, 
        status: 'Active', 
        priority: 'Critical' 
      }),
      TrainingRequirement.countDocuments({ 
        isActive: true, 
        status: 'Active',
        complianceDeadline: { $lt: now }
      }),
      TrainingRequirement.countDocuments({ 
        isActive: true, 
        status: 'Active',
        complianceDeadline: { 
          $gte: now,
          $lte: new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000) // Next 30 days
        }
      })
    ]);

    const complianceStats = {
      total: totalRequirements,
      active: activeRequirements,
      critical: criticalRequirements,
      overdue: overdueRequirements,
      dueSoon: dueSoonRequirements,
      compliance: activeRequirements > 0 
        ? ((activeRequirements - overdueRequirements) / activeRequirements * 100).toFixed(1)
        : 100
    };

    res.json({ complianceStats });

  } catch (error) {
    console.error('Get compliance dashboard error:', error);
    res.status(500).json({ 
      message: 'Internal server error while fetching compliance dashboard' 
    });
  }
});

// @route   GET /api/training-requirements/by-department/:department
// @desc    Get training requirements for specific department
// @access  Private
router.get('/by-department/:department', auth, async (req, res) => {
  try {
    const { department } = req.params;

    const requirements = await TrainingRequirement.find({ 
      applicableDepartments: { $in: [department] },
      isActive: true,
      status: 'Active'
    })
      .populate('relatedCourses.course', 'code title version')
      .sort('priority complianceDeadline');

    res.json({ requirements });

  } catch (error) {
    console.error('Get requirements by department error:', error);
    res.status(500).json({ 
      message: 'Internal server error while fetching department requirements' 
    });
  }
});

module.exports = router;