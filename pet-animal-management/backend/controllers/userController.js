const User = require('../models/User');
const jwt = require('jsonwebtoken');

// Generate JWT token
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: '30d',
  });
};

// @desc    Register a new user
// @route   POST /api/users/register
// @access  Public
const registerUser = async (req, res) => {
  try {
    const { name, email_id, password, user_type } = req.body;

    // Validation
    if (!name || !email_id || !password || !user_type) {
      return res.status(400).json({ message: 'Please provide all required fields' });
    }

    // Check if user exists
    const userExists = await User.findByEmail(email_id);
    if (userExists) {
      return res.status(400).json({ message: 'User already exists' });
    }

    // Create user
    const user = await User.create({
      name,
      email_id,
      password,
      user_type,
    });

    if (user) {
      res.status(201).json({
        id: user.id,
        name: user.name,
        email: user.email_id,
        user_type: user.user_type,
        token: generateToken(user.id),
      });
    } else {
      res.status(400).json({ message: 'Invalid user data' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Authenticate user & get token
// @route   POST /api/users/login
// @access  Public
const loginUser = async (req, res) => {
  try {
    const { email_id, password } = req.body;

    // Validation
    if (!email_id || !password) {
      return res.status(400).json({ message: 'Please provide email and password' });
    }

    // Check for user email
    const user = await User.findByEmail(email_id);

    if (!user) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    // Check password
    const isMatch = await User.verifyPassword(password, user.password);

    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    res.json({
      id: user.id,
      name: user.name,
      email: user.email_id,
      user_type: user.user_type,
      token: generateToken(user.id),
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get user profile
// @route   GET /api/users/profile
// @access  Private
const getUserProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);

    if (user) {
      res.json({
        id: user.id,
        name: user.name,
        email: user.email_id,
        user_type: user.user_type,
      });
    } else {
      res.status(404).json({ message: 'User not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update user profile
// @route   PUT /api/users/profile
// @access  Private
const updateUserProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    const updatedData = {
      name: req.body.name || user.name,
      email_id: req.body.email_id || user.email_id,
      user_type: req.body.user_type || user.user_type,
    };

    const updated = await User.update(req.user.id, updatedData);

    if (updated) {
      const updatedUser = await User.findById(req.user.id);
      res.json({
        id: updatedUser.id,
        name: updatedUser.name,
        email: updatedUser.email_id,
        user_type: updatedUser.user_type,
        token: generateToken(updatedUser.id),
      });
    } else {
      res.status(400).json({ message: 'User update failed' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  registerUser,
  loginUser,
  getUserProfile,
  updateUserProfile,
};