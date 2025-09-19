const express = require('express');
const Joi = require('joi');
const TrainingCategory = require('../models/TrainingCategory');
const { auth, isAdmin } = require('../middleware/auth');
const { mockData, mockHelpers } = require('../data/mockData');

const router = express.Router();

// Validation schema
const categorySchema = Joi.object({
  code: Joi.string().max(10).required(),
  name: Joi.string().max(100).required(),
  description: Joi.string().max(500).optional().allow(''),
  color: Joi.string().pattern(/^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/).optional(),
  isActive: Joi.boolean().optional(),
  sortOrder: Joi.number().integer().min(0).optional()
});

// @route   GET /api/training-categories
// @desc    Get all training categories
// @access  Private
router.get('/', auth, async (req, res) => {
  try {
    const { 
      page = 1, 
      limit = 10, 
      sortBy = 'sortOrder', 
      sortOrder = 'asc',
      isActive,
      search 
    } = req.query;

    // Check if MongoDB is connected
    if (!req.app.locals.mongoConnected) {
      // Use mock data
      let categories = [...mockData.trainingCategories];
      
      // Apply filters
      if (isActive !== undefined) {
        categories = categories.filter(cat => cat.isActive === (isActive === 'true'));
      }
      
      if (search) {
        categories = mockHelpers.search(categories, search, ['code', 'name', 'description']);
      }
      
      // Apply sorting
      categories = mockHelpers.sort(categories, sortBy, sortOrder);
      
      // Apply pagination
      const result = mockHelpers.paginate(categories, page, limit);
      
      await mockHelpers.delay(50); // Simulate network delay
      
      return res.json({
        categories: result.items,
        pagination: result.pagination
      });
    }

    // MongoDB logic (original code)
    // Build filter
    const filter = {};
    if (isActive !== undefined) {
      filter.isActive = isActive === 'true';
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

    const [categories, total] = await Promise.all([
      TrainingCategory.find(filter)
        .populate('createdBy', 'firstName lastName username')
        .populate('updatedBy', 'firstName lastName username')
        .populate('coursesCount')
        .sort(sort)
        .skip(skip)
        .limit(parseInt(limit)),
      TrainingCategory.countDocuments(filter)
    ]);

    res.json({
      categories,
      pagination: {
        currentPage: parseInt(page),
        totalPages: Math.ceil(total / parseInt(limit)),
        totalItems: total,
        itemsPerPage: parseInt(limit)
      }
    });

  } catch (error) {
    console.error('Get categories error:', error);
    res.status(500).json({ 
      message: 'Internal server error while fetching categories' 
    });
  }
});

// @route   GET /api/training-categories/:id
// @desc    Get training category by ID
// @access  Private
router.get('/:id', auth, async (req, res) => {
  try {
    const category = await TrainingCategory.findById(req.params.id)
      .populate('createdBy', 'firstName lastName username')
      .populate('updatedBy', 'firstName lastName username')
      .populate('coursesCount');

    if (!category) {
      return res.status(404).json({ 
        message: 'Training category not found' 
      });
    }

    res.json({ category });

  } catch (error) {
    console.error('Get category error:', error);
    if (error.name === 'CastError') {
      return res.status(400).json({ 
        message: 'Invalid category ID format' 
      });
    }
    res.status(500).json({ 
      message: 'Internal server error while fetching category' 
    });
  }
});

// @route   POST /api/training-categories
// @desc    Create new training category
// @access  Private (Admin only)
router.post('/', auth, isAdmin, async (req, res) => {
  try {
    // Validate input
    const { error } = categorySchema.validate(req.body);
    if (error) {
      return res.status(400).json({ 
        message: error.details[0].message 
      });
    }

    const { code, name, description, color, isActive, sortOrder } = req.body;

    // Check if code already exists
    const existingCategory = await TrainingCategory.findOne({ 
      code: code.toUpperCase() 
    });

    if (existingCategory) {
      return res.status(400).json({ 
        message: 'Training category code already exists' 
      });
    }

    const category = new TrainingCategory({
      code: code.toUpperCase(),
      name,
      description,
      color,
      isActive,
      sortOrder,
      createdBy: req.user._id
    });

    await category.save();

    const populatedCategory = await TrainingCategory.findById(category._id)
      .populate('createdBy', 'firstName lastName username');

    res.status(201).json({
      message: 'Training category created successfully',
      category: populatedCategory
    });

  } catch (error) {
    console.error('Create category error:', error);
    res.status(500).json({ 
      message: 'Internal server error while creating category' 
    });
  }
});

// @route   PUT /api/training-categories/:id
// @desc    Update training category
// @access  Private (Admin only)
router.put('/:id', auth, isAdmin, async (req, res) => {
  try {
    // Validate input
    const { error } = categorySchema.validate(req.body);
    if (error) {
      return res.status(400).json({ 
        message: error.details[0].message 
      });
    }

    const { code, name, description, color, isActive, sortOrder } = req.body;

    // Check if category exists
    const category = await TrainingCategory.findById(req.params.id);
    if (!category) {
      return res.status(404).json({ 
        message: 'Training category not found' 
      });
    }

    // Check if code already exists (exclude current category)
    if (code && code.toUpperCase() !== category.code) {
      const existingCategory = await TrainingCategory.findOne({ 
        code: code.toUpperCase(),
        _id: { $ne: req.params.id }
      });

      if (existingCategory) {
        return res.status(400).json({ 
          message: 'Training category code already exists' 
        });
      }
    }

    // Update category
    const updatedCategory = await TrainingCategory.findByIdAndUpdate(
      req.params.id,
      {
        code: code ? code.toUpperCase() : category.code,
        name: name || category.name,
        description: description !== undefined ? description : category.description,
        color: color || category.color,
        isActive: isActive !== undefined ? isActive : category.isActive,
        sortOrder: sortOrder !== undefined ? sortOrder : category.sortOrder,
        updatedBy: req.user._id
      },
      { new: true, runValidators: true }
    ).populate('createdBy', 'firstName lastName username')
     .populate('updatedBy', 'firstName lastName username');

    res.json({
      message: 'Training category updated successfully',
      category: updatedCategory
    });

  } catch (error) {
    console.error('Update category error:', error);
    if (error.name === 'CastError') {
      return res.status(400).json({ 
        message: 'Invalid category ID format' 
      });
    }
    res.status(500).json({ 
      message: 'Internal server error while updating category' 
    });
  }
});

// @route   DELETE /api/training-categories/:id
// @desc    Delete training category (soft delete - set isActive to false)
// @access  Private (Admin only)
router.delete('/:id', auth, isAdmin, async (req, res) => {
  try {
    const category = await TrainingCategory.findById(req.params.id);
    
    if (!category) {
      return res.status(404).json({ 
        message: 'Training category not found' 
      });
    }

    // Soft delete - set isActive to false
    const updatedCategory = await TrainingCategory.findByIdAndUpdate(
      req.params.id,
      { 
        isActive: false,
        updatedBy: req.user._id
      },
      { new: true }
    );

    res.json({
      message: 'Training category deactivated successfully',
      category: updatedCategory
    });

  } catch (error) {
    console.error('Delete category error:', error);
    if (error.name === 'CastError') {
      return res.status(400).json({ 
        message: 'Invalid category ID format' 
      });
    }
    res.status(500).json({ 
      message: 'Internal server error while deleting category' 
    });
  }
});

// @route   GET /api/training-categories/active/list
// @desc    Get all active training categories for dropdowns
// @access  Private
router.get('/active/list', auth, async (req, res) => {
  try {
    // Check if MongoDB is connected
    if (!req.app.locals.mongoConnected) {
      // Use mock data
      const categories = mockData.trainingCategories
        .filter(cat => cat.isActive)
        .map(cat => ({
          _id: cat._id,
          code: cat.code,
          name: cat.name,
          color: cat.color
        }))
        .sort((a, b) => a.name.localeCompare(b.name));
        
      await mockHelpers.delay(50); // Simulate network delay
      
      return res.json({ categories });
    }

    const categories = await TrainingCategory.find({ isActive: true })
      .select('_id code name color')
      .sort('sortOrder name');

    res.json({ categories });

  } catch (error) {
    console.error('Get active categories error:', error);
    res.status(500).json({ 
      message: 'Internal server error while fetching active categories' 
    });
  }
});

module.exports = router;