const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Protect routes middleware
const protect = async (req, res, next) => {
  let token;

  // Check if token exists in headers
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    try {
      // Get token from header
      token = req.headers.authorization.split(' ')[1];

      // Verify token
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // Get user from the token
      req.user = await User.findById(decoded.id);

      if (!req.user) {
        throw new Error('User not found');
      }

      next();
    } catch (error) {
      console.error(error);
      res.status(401).json({ message: 'Not authorized, token failed' });
    }
  }

  if (!token) {
    res.status(401).json({ message: 'Not authorized, no token' });
  }
};

// Admin middleware
const admin = (req, res, next) => {
  if (req.user && req.user.user_type === 'ngo') {
    next();
  } else {
    res.status(403).json({ message: 'Not authorized as an NGO' });
  }
};

// User middleware
const regularUser = (req, res, next) => {
  if (req.user && req.user.user_type === 'user') {
    next();
  } else {
    res.status(403).json({ message: 'Not authorized as a regular user' });
  }
};

module.exports = { protect, admin, regularUser };