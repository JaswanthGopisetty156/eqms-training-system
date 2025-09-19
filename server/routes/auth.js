const express = require('express');
const jwt = require('jsonwebtoken');
const Joi = require('joi');
const User = require('../models/User');
const { auth } = require('../middleware/auth');
const { mockData } = require('../data/mockData');

const router = express.Router();

// Validation schemas
const loginSchema = Joi.object({
  username: Joi.string().min(3).max(50).required(),
  password: Joi.string().min(6).required()
});

const registerSchema = Joi.object({
  username: Joi.string().min(3).max(50).required(),
  email: Joi.string().email().required(),
  password: Joi.string().min(6).required(),
  firstName: Joi.string().max(50).required(),
  lastName: Joi.string().max(50).required(),
  role: Joi.string().valid('Admin', 'Trainer', 'User').default('User'),
  department: Joi.string().max(100).optional(),
  employeeId: Joi.string().optional()
});

// Generate JWT token
const generateToken = (userId) => {
  return jwt.sign(
    { id: userId },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRE || '7d' }
  );
};

// @route   POST /api/auth/login
// @desc    Login user
// @access  Public
router.post('/login', async (req, res) => {
  try {
    // Validate input
    const { error } = loginSchema.validate(req.body);
    if (error) {
      return res.status(400).json({ 
        message: error.details[0].message 
      });
    }

    const { username, password } = req.body;

    // Check if MongoDB is connected
    if (!req.app.locals.mongoConnected) {
      // Use mock authentication
      const mockUsers = {
        'qms.admin': {
          id: '1',
          username: 'qms.admin',
          email: 'admin@eqms.com',
          firstName: 'Admin',
          lastName: 'User',
          fullName: 'Admin User',
          role: 'Admin',
          department: 'IT',
          employeeId: 'EMP001',
          password: 'eqms2025'
        },
        'qms.auditor': {
          id: '2',
          username: 'qms.auditor',
          email: 'auditor@eqms.com',
          firstName: 'Quality',
          lastName: 'Auditor',
          fullName: 'Quality Auditor',
          role: 'Trainer',
          department: 'Quality',
          employeeId: 'EMP002',
          password: 'protocol2025'
        },
        'qms.analyst': {
          id: '3',
          username: 'qms.analyst',
          email: 'analyst@eqms.com',
          firstName: 'Quality',
          lastName: 'Analyst',
          fullName: 'Quality Analyst',
          role: 'User',
          department: 'Quality',
          employeeId: 'EMP003',
          password: 'standard2025'
        }
      };

      const user = mockUsers[username.toLowerCase()];
      
      if (!user || user.password !== password) {
        return res.status(401).json({ 
          message: 'Invalid credentials' 
        });
      }

      // Generate mock token (simplified for demo)
      const token = `mock-token-${user.id}-${Date.now()}`;

      return res.json({
        message: 'Login successful',
        token,
        user: {
          id: user.id,
          username: user.username,
          email: user.email,
          firstName: user.firstName,
          lastName: user.lastName,
          fullName: user.fullName,
          role: user.role,
          department: user.department,
          employeeId: user.employeeId,
          lastLogin: new Date().toISOString()
        }
      });
    }

    // MongoDB authentication logic (original code)
    // Check if user exists
    const user = await User.findOne({ 
      $or: [
        { username: username },
        { email: username }
      ]
    });

    if (!user) {
      return res.status(401).json({ 
        message: 'Invalid credentials' 
      });
    }

    // Check if user is active
    if (!user.isActive) {
      return res.status(401).json({ 
        message: 'Account is inactive. Please contact administrator.' 
      });
    }

    // Check password
    const isPasswordValid = await user.comparePassword(password);
    if (!isPasswordValid) {
      return res.status(401).json({ 
        message: 'Invalid credentials' 
      });
    }

    // Update last login
    user.lastLogin = new Date();
    await user.save();

    // Generate token
    const token = generateToken(user._id);

    res.json({
      message: 'Login successful',
      token,
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        fullName: user.fullName,
        role: user.role,
        department: user.department,
        employeeId: user.employeeId,
        lastLogin: user.lastLogin
      }
    });

  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ 
      message: 'Internal server error during login' 
    });
  }
});

// @route   POST /api/auth/register
// @desc    Register new user (Admin only)
// @access  Private (Admin)
router.post('/register', auth, async (req, res) => {
  try {
    // Check if user is admin
    if (req.user.role !== 'Admin') {
      return res.status(403).json({ 
        message: 'Access denied. Only administrators can register new users.' 
      });
    }

    // Validate input
    const { error } = registerSchema.validate(req.body);
    if (error) {
      return res.status(400).json({ 
        message: error.details[0].message 
      });
    }

    const { username, email, password, firstName, lastName, role, department, employeeId } = req.body;

    // Check if user already exists
    const existingUser = await User.findOne({
      $or: [
        { username: username },
        { email: email },
        ...(employeeId ? [{ employeeId: employeeId }] : [])
      ]
    });

    if (existingUser) {
      let field = 'User';
      if (existingUser.username === username) field = 'Username';
      else if (existingUser.email === email) field = 'Email';
      else if (existingUser.employeeId === employeeId) field = 'Employee ID';
      
      return res.status(400).json({ 
        message: `${field} already exists` 
      });
    }

    // Create new user
    const user = new User({
      username,
      email,
      password,
      firstName,
      lastName,
      role: role || 'User',
      department,
      employeeId,
      createdBy: req.user._id
    });

    await user.save();

    res.status(201).json({
      message: 'User registered successfully',
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        fullName: user.fullName,
        role: user.role,
        department: user.department,
        employeeId: user.employeeId,
        isActive: user.isActive
      }
    });

  } catch (error) {
    console.error('Register error:', error);
    res.status(500).json({ 
      message: 'Internal server error during registration' 
    });
  }
});

// @route   GET /api/auth/me
// @desc    Get current user profile
// @access  Private
router.get('/me', auth, async (req, res) => {
  try {
    res.json({
      user: {
        id: req.user._id,
        username: req.user.username,
        email: req.user.email,
        firstName: req.user.firstName,
        lastName: req.user.lastName,
        fullName: req.user.fullName,
        role: req.user.role,
        department: req.user.department,
        employeeId: req.user.employeeId,
        isActive: req.user.isActive,
        lastLogin: req.user.lastLogin,
        createdAt: req.user.createdAt
      }
    });
  } catch (error) {
    console.error('Get profile error:', error);
    res.status(500).json({ 
      message: 'Internal server error while fetching profile' 
    });
  }
});

// @route   POST /api/auth/logout
// @desc    Logout user (client-side token removal)
// @access  Private
router.post('/logout', auth, (req, res) => {
  // Since we're using stateless JWT, logout is handled client-side
  // This endpoint can be used for logging purposes
  res.json({ 
    message: 'Logout successful. Please remove token from client storage.' 
  });
});

// @route   POST /api/auth/refresh
// @desc    Refresh JWT token
// @access  Private
router.post('/refresh', auth, async (req, res) => {
  try {
    const token = generateToken(req.user._id);
    
    res.json({
      message: 'Token refreshed successfully',
      token,
      expiresIn: process.env.JWT_EXPIRE || '7d'
    });
  } catch (error) {
    console.error('Token refresh error:', error);
    res.status(500).json({ 
      message: 'Internal server error during token refresh' 
    });
  }
});

module.exports = router;