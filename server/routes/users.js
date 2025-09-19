const express = require('express');
const Joi = require('joi');
const User = require('../models/User');
const { auth, isAdmin } = require('../middleware/auth');

const router = express.Router();

// Validation schema for user updates
const updateUserSchema = Joi.object({
  firstName: Joi.string().max(50).optional(),
  lastName: Joi.string().max(50).optional(),
  email: Joi.string().email().optional(),
  department: Joi.string().max(100).optional(),
  employeeId: Joi.string().optional(),
  role: Joi.string().valid('Admin', 'Trainer', 'User').optional(),
  isActive: Joi.boolean().optional()
});

const changePasswordSchema = Joi.object({
  currentPassword: Joi.string().min(6).required(),
  newPassword: Joi.string().min(6).required(),
  confirmPassword: Joi.string().valid(Joi.ref('newPassword')).required()
});

// @route   GET /api/users
// @desc    Get all users
// @access  Private (Admin only)
router.get('/', auth, isAdmin, async (req, res) => {
  try {
    const { 
      page = 1, 
      limit = 10, 
      sortBy = 'createdAt', 
      sortOrder = 'desc',
      isActive,
      role,
      department,
      search 
    } = req.query;

    // Build filter
    const filter = {};
    if (isActive !== undefined) {
      filter.isActive = isActive === 'true';
    }
    if (role) {
      filter.role = role;
    }
    if (department) {
      filter.department = department;
    }
    if (search) {
      filter.$or = [
        { username: { $regex: search, $options: 'i' } },
        { firstName: { $regex: search, $options: 'i' } },
        { lastName: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
        { employeeId: { $regex: search, $options: 'i' } }
      ];
    }

    // Build sort
    const sort = {};
    sort[sortBy] = sortOrder === 'desc' ? -1 : 1;

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const [users, total] = await Promise.all([
      User.find(filter)
        .populate('createdBy', 'firstName lastName username')
        .populate('updatedBy', 'firstName lastName username')
        .sort(sort)
        .skip(skip)
        .limit(parseInt(limit)),
      User.countDocuments(filter)
    ]);

    res.json({
      users,
      pagination: {
        currentPage: parseInt(page),
        totalPages: Math.ceil(total / parseInt(limit)),
        totalItems: total,
        itemsPerPage: parseInt(limit)
      }
    });

  } catch (error) {
    console.error('Get users error:', error);
    res.status(500).json({ 
      message: 'Internal server error while fetching users' 
    });
  }
});

// @route   GET /api/users/:id
// @desc    Get user by ID
// @access  Private (Admin or own profile)
router.get('/:id', auth, async (req, res) => {
  try {
    // Check if user is admin or accessing own profile
    if (req.user.role !== 'Admin' && req.user._id.toString() !== req.params.id) {
      return res.status(403).json({ 
        message: 'Access denied. You can only view your own profile.' 
      });
    }

    const user = await User.findById(req.params.id)
      .populate('createdBy', 'firstName lastName username')
      .populate('updatedBy', 'firstName lastName username');

    if (!user) {
      return res.status(404).json({ 
        message: 'User not found' 
      });
    }

    res.json({ user });

  } catch (error) {
    console.error('Get user error:', error);
    if (error.name === 'CastError') {
      return res.status(400).json({ 
        message: 'Invalid user ID format' 
      });
    }
    res.status(500).json({ 
      message: 'Internal server error while fetching user' 
    });
  }
});

// @route   PUT /api/users/:id
// @desc    Update user
// @access  Private (Admin or own profile - limited fields)
router.put('/:id', auth, async (req, res) => {
  try {
    // Check if user is admin or accessing own profile
    const isOwnProfile = req.user._id.toString() === req.params.id;
    const isAdmin = req.user.role === 'Admin';

    if (!isAdmin && !isOwnProfile) {
      return res.status(403).json({ 
        message: 'Access denied. You can only update your own profile.' 
      });
    }

    // Validate input
    const { error } = updateUserSchema.validate(req.body);
    if (error) {
      return res.status(400).json({ 
        message: error.details[0].message 
      });
    }

    // Check if user exists
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ 
        message: 'User not found' 
      });
    }

    // Restrict fields for non-admin users
    let updateFields = req.body;
    if (!isAdmin) {
      // Non-admin users can only update their own profile fields
      updateFields = {
        firstName: req.body.firstName,
        lastName: req.body.lastName,
        email: req.body.email,
        department: req.body.department
      };
      // Remove undefined fields
      Object.keys(updateFields).forEach(key => 
        updateFields[key] === undefined && delete updateFields[key]
      );
    }

    // Check if email already exists (exclude current user)
    if (updateFields.email && updateFields.email !== user.email) {
      const existingUser = await User.findOne({ 
        email: updateFields.email,
        _id: { $ne: req.params.id }
      });

      if (existingUser) {
        return res.status(400).json({ 
          message: 'Email already exists' 
        });
      }
    }

    // Check if employeeId already exists (exclude current user)
    if (updateFields.employeeId && updateFields.employeeId !== user.employeeId) {
      const existingUser = await User.findOne({ 
        employeeId: updateFields.employeeId,
        _id: { $ne: req.params.id }
      });

      if (existingUser) {
        return res.status(400).json({ 
          message: 'Employee ID already exists' 
        });
      }
    }

    // Update user
    const updatedUser = await User.findByIdAndUpdate(
      req.params.id,
      {
        ...updateFields,
        updatedBy: req.user._id
      },
      { new: true, runValidators: true }
    ).populate('createdBy', 'firstName lastName username')
     .populate('updatedBy', 'firstName lastName username');

    res.json({
      message: 'User updated successfully',
      user: updatedUser
    });

  } catch (error) {
    console.error('Update user error:', error);
    if (error.name === 'CastError') {
      return res.status(400).json({ 
        message: 'Invalid user ID format' 
      });
    }
    res.status(500).json({ 
      message: 'Internal server error while updating user' 
    });
  }
});

// @route   DELETE /api/users/:id
// @desc    Delete user (soft delete - set isActive to false)
// @access  Private (Admin only)
router.delete('/:id', auth, isAdmin, async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    
    if (!user) {
      return res.status(404).json({ 
        message: 'User not found' 
      });
    }

    // Prevent admin from deactivating themselves
    if (req.user._id.toString() === req.params.id) {
      return res.status(400).json({ 
        message: 'You cannot deactivate your own account' 
      });
    }

    // Soft delete - set isActive to false
    const updatedUser = await User.findByIdAndUpdate(
      req.params.id,
      { 
        isActive: false,
        updatedBy: req.user._id
      },
      { new: true }
    );

    res.json({
      message: 'User deactivated successfully',
      user: updatedUser
    });

  } catch (error) {
    console.error('Delete user error:', error);
    if (error.name === 'CastError') {
      return res.status(400).json({ 
        message: 'Invalid user ID format' 
      });
    }
    res.status(500).json({ 
      message: 'Internal server error while deleting user' 
    });
  }
});

// @route   PUT /api/users/:id/change-password
// @desc    Change user password
// @access  Private (own password only, unless admin)
router.put('/:id/change-password', auth, async (req, res) => {
  try {
    // Check if user is admin or changing own password
    const isOwnProfile = req.user._id.toString() === req.params.id;
    const isAdmin = req.user.role === 'Admin';

    if (!isAdmin && !isOwnProfile) {
      return res.status(403).json({ 
        message: 'Access denied. You can only change your own password.' 
      });
    }

    // Validate input
    const { error } = changePasswordSchema.validate(req.body);
    if (error) {
      return res.status(400).json({ 
        message: error.details[0].message 
      });
    }

    const { currentPassword, newPassword } = req.body;

    // Get user with password
    const user = await User.findById(req.params.id).select('+password');
    if (!user) {
      return res.status(404).json({ 
        message: 'User not found' 
      });
    }

    // For non-admin users, verify current password
    if (!isAdmin || isOwnProfile) {
      const isCurrentPasswordValid = await user.comparePassword(currentPassword);
      if (!isCurrentPasswordValid) {
        return res.status(400).json({ 
          message: 'Current password is incorrect' 
        });
      }
    }

    // Update password
    user.password = newPassword;
    user.updatedBy = req.user._id;
    await user.save();

    res.json({
      message: 'Password changed successfully'
    });

  } catch (error) {
    console.error('Change password error:', error);
    if (error.name === 'CastError') {
      return res.status(400).json({ 
        message: 'Invalid user ID format' 
      });
    }
    res.status(500).json({ 
      message: 'Internal server error while changing password' 
    });
  }
});

// @route   GET /api/users/stats/summary
// @desc    Get user statistics summary
// @access  Private (Admin only)
router.get('/stats/summary', auth, isAdmin, async (req, res) => {
  try {
    const [
      totalUsers,
      activeUsers,
      adminUsers,
      trainerUsers,
      regularUsers,
      recentUsers
    ] = await Promise.all([
      User.countDocuments({}),
      User.countDocuments({ isActive: true }),
      User.countDocuments({ role: 'Admin', isActive: true }),
      User.countDocuments({ role: 'Trainer', isActive: true }),
      User.countDocuments({ role: 'User', isActive: true }),
      User.countDocuments({ 
        createdAt: { 
          $gte: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000) // Last 30 days
        }
      })
    ]);

    const userStats = {
      total: totalUsers,
      active: activeUsers,
      inactive: totalUsers - activeUsers,
      byRole: {
        admin: adminUsers,
        trainer: trainerUsers,
        user: regularUsers
      },
      recentRegistrations: recentUsers
    };

    res.json({ userStats });

  } catch (error) {
    console.error('Get user stats error:', error);
    res.status(500).json({ 
      message: 'Internal server error while fetching user statistics' 
    });
  }
});

module.exports = router;