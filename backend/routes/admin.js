
const express = require('express');
const mongoose = require('mongoose');
const User = require('../models/User');

const {
  authMiddleware,
  adminOnly
} = require('../middleware/authMiddleware');

const router = express.Router();

// GET ALL USERS - ADMIN ONLY
router.get('/users', authMiddleware, adminOnly, async (req, res) => {
  try {
    const users = await User.find()
      .select('-password')
      .sort({ createdAt: -1 });

    res.json(users);

  } catch (error) {
    console.error('Get Users Error:', error.message);

    res.status(500).json({
      message: 'Unable to fetch users'
    });
  }
});


// DELETE USER - ADMIN ONLY
router.delete('/users/:id', authMiddleware, adminOnly, async (req, res) => {
  try {
    const userId = req.params.id;

    // Validate MongoDB ID
    if (!mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(400).json({
        message: 'Invalid user ID'
      });
    }

    // Admin cannot delete own account
    if (userId === req.user.id) {
      return res.status(400).json({
        message: 'Admin cannot delete their own account'
      });
    }

    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({
        message: 'User not found'
      });
    }

    // Protect other admin accounts
    if (user.role === 'admin') {
      return res.status(403).json({
        message: 'Cannot delete another admin account'
      });
    }

    await User.findByIdAndDelete(userId);

    res.json({
      message: 'User deleted successfully'
    });

  } catch (error) {
    console.error('Delete User Error:', error.message);

    res.status(500).json({
      message: 'Unable to delete user'
    });
  }
});

module.exports = router;
