const express = require('express');
const Joi = require('joi');
const RoleTraining = require('../models/RoleTraining');
const { auth, isAdmin } = require('../middleware/auth');

const router = express.Router();

// Validation schema
const roleTrainingSchema = Joi.object({
  roleName: Joi.string().max(100).required(),
  roleCode: Joi.string().max(20).required(),
  department: Joi.string().max(100).required(),
  level: Joi.string().valid('Entry', 'Junior', 'Senior', 'Lead', 'Manager', 'Director', 'Executive').required(),
  requiredTrainings: Joi.array().items(
    Joi.object({
      course: Joi.string().required(),
      category: Joi.string().required(),
      priority: Joi.string().valid('Critical', 'High', 'Medium', 'Low').optional(),
      frequency: Joi.string().valid('Once', 'Annual', 'Biennial', 'Triennial', 'As-needed').optional(),
      dueWithinDays: Joi.number().min(1).optional(),
      isRequired: Joi.boolean().optional(),
      effectiveDate: Joi.date().optional(),
      expiryDate: Joi.date().optional(),
      notes: Joi.string().max(500).optional()
    })
  ).optional(),
  optionalTrainings: Joi.array().items(
    Joi.object({
      course: Joi.string().optional(),
      category: Joi.string().optional(),
      recommendedLevel: Joi.string().valid('Beginner', 'Intermediate', 'Advanced').optional(),
      benefits: Joi.string().max(500).optional()
    })
  ).optional(),
  competencies: Joi.array().items(
    Joi.object({
      name: Joi.string().max(100).required(),
      description: Joi.string().max(500).optional(),
      level: Joi.string().valid('Basic', 'Intermediate', 'Advanced', 'Expert').required(),
      assessmentMethod: Joi.string().valid('Training', 'Assessment', 'Observation', 'Portfolio', 'Interview').optional()
    })
  ).optional(),
  isActive: Joi.boolean().optional(),
  effectiveDate: Joi.date().optional(),
  reviewDate: Joi.date().optional()
});

// @route   GET /api/role-trainings
// @desc    Get all role training mappings
// @access  Private
router.get('/', auth, async (req, res) => {
  try {
    const { 
      page = 1, 
      limit = 10, 
      sortBy = 'department', 
      sortOrder = 'asc',
      isActive,
      department,
      level,
      search 
    } = req.query;

    // Build filter
    const filter = {};
    if (isActive !== undefined) {
      filter.isActive = isActive === 'true';
    }
    if (department) {
      filter.department = department;
    }
    if (level) {
      filter.level = level;
    }
    if (search) {
      filter.$or = [
        { roleName: { $regex: search, $options: 'i' } },
        { roleCode: { $regex: search, $options: 'i' } },
        { department: { $regex: search, $options: 'i' } }
      ];
    }

    // Build sort
    const sort = {};
    sort[sortBy] = sortOrder === 'desc' ? -1 : 1;

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const [roleTrainings, total] = await Promise.all([
      RoleTraining.find(filter)
        .populate('requiredTrainings.course', 'code title version')
        .populate('requiredTrainings.category', 'code name color')
        .populate('optionalTrainings.course', 'code title version')
        .populate('optionalTrainings.category', 'code name color')
        .populate('createdBy', 'firstName lastName username')
        .populate('updatedBy', 'firstName lastName username')
        .populate('approvedBy', 'firstName lastName username')
        .sort(sort)
        .skip(skip)
        .limit(parseInt(limit)),
      RoleTraining.countDocuments(filter)
    ]);

    res.json({
      roleTrainings,
      pagination: {
        currentPage: parseInt(page),
        totalPages: Math.ceil(total / parseInt(limit)),
        totalItems: total,
        itemsPerPage: parseInt(limit)
      }
    });

  } catch (error) {
    console.error('Get role trainings error:', error);
    res.status(500).json({ 
      message: 'Internal server error while fetching role trainings' 
    });
  }
});

// @route   GET /api/role-trainings/:id
// @desc    Get role training by ID
// @access  Private
router.get('/:id', auth, async (req, res) => {
  try {
    const roleTraining = await RoleTraining.findById(req.params.id)
      .populate('requiredTrainings.course', 'code title version description')
      .populate('requiredTrainings.category', 'code name color description')
      .populate('optionalTrainings.course', 'code title version description')
      .populate('optionalTrainings.category', 'code name color description')
      .populate('createdBy', 'firstName lastName username')
      .populate('updatedBy', 'firstName lastName username')
      .populate('approvedBy', 'firstName lastName username');

    if (!roleTraining) {
      return res.status(404).json({ 
        message: 'Role training mapping not found' 
      });
    }

    res.json({ roleTraining });

  } catch (error) {
    console.error('Get role training error:', error);
    if (error.name === 'CastError') {
      return res.status(400).json({ 
        message: 'Invalid role training ID format' 
      });
    }
    res.status(500).json({ 
      message: 'Internal server error while fetching role training' 
    });
  }
});

// @route   POST /api/role-trainings
// @desc    Create new role training mapping
// @access  Private (Admin only)
router.post('/', auth, isAdmin, async (req, res) => {
  try {
    // Validate input
    const { error } = roleTrainingSchema.validate(req.body);
    if (error) {
      return res.status(400).json({ 
        message: error.details[0].message 
      });
    }

    const { roleCode, department } = req.body;

    // Check if role code + department already exists
    const existingMapping = await RoleTraining.findOne({ 
      roleCode: roleCode.toUpperCase(),
      department: department
    });

    if (existingMapping) {
      return res.status(400).json({ 
        message: 'Role training mapping for this role and department already exists' 
      });
    }

    const roleTraining = new RoleTraining({
      ...req.body,
      roleCode: roleCode.toUpperCase(),
      createdBy: req.user._id
    });

    await roleTraining.save();

    const populatedMapping = await RoleTraining.findById(roleTraining._id)
      .populate('requiredTrainings.course', 'code title version')
      .populate('requiredTrainings.category', 'code name color')
      .populate('createdBy', 'firstName lastName username');

    res.status(201).json({
      message: 'Role training mapping created successfully',
      roleTraining: populatedMapping
    });

  } catch (error) {
    console.error('Create role training error:', error);
    res.status(500).json({ 
      message: 'Internal server error while creating role training mapping' 
    });
  }
});

// @route   PUT /api/role-trainings/:id
// @desc    Update role training mapping
// @access  Private (Admin only)
router.put('/:id', auth, isAdmin, async (req, res) => {
  try {
    // Validate input
    const { error } = roleTrainingSchema.validate(req.body);
    if (error) {
      return res.status(400).json({ 
        message: error.details[0].message 
      });
    }

    const { roleCode, department } = req.body;

    // Check if role training exists
    const roleTraining = await RoleTraining.findById(req.params.id);
    if (!roleTraining) {
      return res.status(404).json({ 
        message: 'Role training mapping not found' 
      });
    }

    // Check if role code + department already exists (exclude current mapping)
    if ((roleCode && roleCode.toUpperCase() !== roleTraining.roleCode) || 
        (department && department !== roleTraining.department)) {
      const existingMapping = await RoleTraining.findOne({ 
        roleCode: roleCode ? roleCode.toUpperCase() : roleTraining.roleCode,
        department: department || roleTraining.department,
        _id: { $ne: req.params.id }
      });

      if (existingMapping) {
        return res.status(400).json({ 
          message: 'Role training mapping for this role and department already exists' 
        });
      }
    }

    // Update role training
    const updatedMapping = await RoleTraining.findByIdAndUpdate(
      req.params.id,
      {
        ...req.body,
        roleCode: roleCode ? roleCode.toUpperCase() : roleTraining.roleCode,
        updatedBy: req.user._id
      },
      { new: true, runValidators: true }
    ).populate('requiredTrainings.course', 'code title version')
     .populate('requiredTrainings.category', 'code name color')
     .populate('createdBy', 'firstName lastName username')
     .populate('updatedBy', 'firstName lastName username');

    res.json({
      message: 'Role training mapping updated successfully',
      roleTraining: updatedMapping
    });

  } catch (error) {
    console.error('Update role training error:', error);
    if (error.name === 'CastError') {
      return res.status(400).json({ 
        message: 'Invalid role training ID format' 
      });
    }
    res.status(500).json({ 
      message: 'Internal server error while updating role training mapping' 
    });
  }
});

// @route   DELETE /api/role-trainings/:id
// @desc    Delete role training mapping (soft delete)
// @access  Private (Admin only)
router.delete('/:id', auth, isAdmin, async (req, res) => {
  try {
    const roleTraining = await RoleTraining.findById(req.params.id);
    
    if (!roleTraining) {
      return res.status(404).json({ 
        message: 'Role training mapping not found' 
      });
    }

    // Soft delete - set isActive to false
    const updatedMapping = await RoleTraining.findByIdAndUpdate(
      req.params.id,
      { 
        isActive: false,
        updatedBy: req.user._id
      },
      { new: true }
    );

    res.json({
      message: 'Role training mapping deactivated successfully',
      roleTraining: updatedMapping
    });

  } catch (error) {
    console.error('Delete role training error:', error);
    if (error.name === 'CastError') {
      return res.status(400).json({ 
        message: 'Invalid role training ID format' 
      });
    }
    res.status(500).json({ 
      message: 'Internal server error while deleting role training mapping' 
    });
  }
});

// @route   GET /api/role-trainings/departments/list
// @desc    Get unique departments for dropdown
// @access  Private
router.get('/departments/list', auth, async (req, res) => {
  try {
    const departments = await RoleTraining.distinct('department', { isActive: true });
    
    res.json({ departments: departments.sort() });

  } catch (error) {
    console.error('Get departments error:', error);
    res.status(500).json({ 
      message: 'Internal server error while fetching departments' 
    });
  }
});

// @route   GET /api/role-trainings/by-role/:roleCode/:department
// @desc    Get training requirements for specific role and department
// @access  Private
router.get('/by-role/:roleCode/:department', auth, async (req, res) => {
  try {
    const { roleCode, department } = req.params;

    const roleTraining = await RoleTraining.findOne({ 
      roleCode: roleCode.toUpperCase(),
      department: department,
      isActive: true
    })
      .populate('requiredTrainings.course', 'code title version description')
      .populate('requiredTrainings.category', 'code name color')
      .populate('optionalTrainings.course', 'code title version description')
      .populate('optionalTrainings.category', 'code name color');

    if (!roleTraining) {
      return res.status(404).json({ 
        message: 'No training requirements found for this role and department' 
      });
    }

    res.json({ roleTraining });

  } catch (error) {
    console.error('Get role training by role error:', error);
    res.status(500).json({ 
      message: 'Internal server error while fetching role training requirements' 
    });
  }
});

module.exports = router;