const jwt = require('jsonwebtoken');
const User = require('../models/User');
const { mockData } = require('../data/mockData');

// Middleware to verify JWT token
const auth = async (req, res, next) => {
  try {
    // For mock mode, skip authentication
    if (!req.app.locals.mongoConnected) {
      // Provide a mock user for testing
      req.user = {
        _id: '1',
        firstName: 'Mock',
        lastName: 'User',
        username: 'mockuser',
        email: 'mock@example.com',
        role: 'Admin',
        isActive: true
      };
      return next();
    }

    const authHeader = req.header('Authorization');
    
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ 
        message: 'Access denied. No valid token provided.' 
      });
    }

    const token = authHeader.substring(7); // Remove 'Bearer ' prefix
    
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    // Get user from database to ensure user still exists and is active
    const user = await User.findById(decoded.id).select('-password');
    
    if (!user) {
      return res.status(401).json({ 
        message: 'Access denied. User not found.' 
      });
    }

    if (!user.isActive) {
      return res.status(401).json({ 
        message: 'Access denied. User account is inactive.' 
      });
    }

    req.user = user;
    next();
  } catch (error) {
    console.error('Auth middleware error:', error);
    
    if (error.name === 'JsonWebTokenError') {
      return res.status(401).json({ 
        message: 'Access denied. Invalid token.' 
      });
    }
    
    if (error.name === 'TokenExpiredError') {
      return res.status(401).json({ 
        message: 'Access denied. Token expired.' 
      });
    }
    
    res.status(500).json({ 
      message: 'Internal server error during authentication.' 
    });
  }
};

// Middleware to check user roles
const authorize = (...roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ 
        message: 'Access denied. User not authenticated.' 
      });
    }

    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ 
        message: `Access denied. Required role: ${roles.join(' or ')}. Your role: ${req.user.role}` 
      });
    }

    next();
  };
};

// Middleware to check if user is admin
const isAdmin = authorize('Admin');

// Middleware to check if user is admin or trainer
const isAdminOrTrainer = authorize('Admin', 'Trainer');

module.exports = {
  auth,
  authorize,
  isAdmin,
  isAdminOrTrainer
};