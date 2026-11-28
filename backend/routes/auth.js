
const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const rateLimit = require('express-rate-limit');
const User = require('../models/User');

const router = express.Router();

// LOGIN RATE LIMIT
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  message: {
    message: 'Too many login attempts. Please try again after 15 minutes.'
  },
  standardHeaders: true,
  legacyHeaders: false
});

// REGISTER RATE LIMIT
const registerLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  max: 10,
  message: {
    message: 'Too many registration attempts. Please try again later.'
  },
  standardHeaders: true,
  legacyHeaders: false
});


// REGISTER
router.post('/register', registerLimiter, async (req, res) => {
  try {
    const { fullName, email, phone, password, role } = req.body;

    if (!fullName || !email || !phone || !password || !role) {
      return res.status(400).json({
        message: 'Please fill all fields'
      });
    }

    if (
      typeof password !== 'string' ||
      password.length < 8
    ) {
      return res.status(400).json({
        message: 'Password must be at least 8 characters'
      });
    }

    if (!['entrepreneur', 'customer'].includes(role)) {
      return res.status(403).json({
        message: 'Invalid registration role'
      });
    }

    if (
      typeof email !== 'string' ||
      typeof fullName !== 'string' ||
      typeof phone !== 'string'
    ) {
      return res.status(400).json({
        message: 'Invalid input'
      });
    }

    const normalizedEmail = email.trim().toLowerCase();

    const existingUser = await User.findOne({
      email: normalizedEmail
    });

    if (existingUser) {
      return res.status(400).json({
        message: 'Email already registered'
      });
    }

    const newUser = new User({
      fullName: fullName.trim(),
      email: normalizedEmail,
      phone: phone.trim(),
      password,
      role
    });

    await newUser.save();

    res.status(201).json({
      message: 'Registration successful'
    });

  } catch (error) {
    console.error('Register Error:', error.message);

    res.status(500).json({
      message: 'Registration failed'
    });
  }
});


// LOGIN
router.post('/login', loginLimiter, async (req, res) => {
  try {
    const { email, password } = req.body;

    if (
      typeof email !== 'string' ||
      typeof password !== 'string' ||
      !email.trim() ||
      !password
    ) {
      return res.status(400).json({
        message: 'Email and password are required'
      });
    }

    const normalizedEmail = email.trim().toLowerCase();

    const user = await User.findOne({
      email: normalizedEmail
    });

    if (!user) {
      return res.status(400).json({
        message: 'Invalid email or password'
      });
    }

    const isMatch = await bcrypt.compare(
      password,
      user.password
    );

    if (!isMatch) {
      return res.status(400).json({
        message: 'Invalid email or password'
      });
    }

    if (!process.env.JWT_SECRET) {
      return res.status(500).json({
        message: 'Server configuration error'
      });
    }

    const token = jwt.sign(
      {
        id: user._id,
        role: user.role
      },
      process.env.JWT_SECRET,
      {
        expiresIn: '1d'
      }
    );

    res.json({
      message: 'Login successful',
      token,
      user: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
        role: user.role
      }
    });

  } catch (error) {
    console.error('Login Error:', error.message);

    res.status(500).json({
      message: 'Login failed'
    });
  }
});


// ONE-TIME ADMIN CREATION
router.post('/create-admin', async (req, res) => {
  try {
    const existingAdmin = await User.findOne({
      role: 'admin'
    });

    if (existingAdmin) {
      return res.status(403).json({
        message: 'Admin account already exists'
      });
    }

    const {
      fullName,
      email,
      phone,
      password,
      adminSecret
    } = req.body;

    if (
      !process.env.ADMIN_SECRET ||
      typeof adminSecret !== 'string' ||
      adminSecret !== process.env.ADMIN_SECRET
    ) {
      return res.status(403).json({
        message: 'Invalid admin secret'
      });
    }

    if (
      typeof fullName !== 'string' ||
      typeof email !== 'string' ||
      typeof phone !== 'string' ||
      typeof password !== 'string' ||
      !fullName.trim() ||
      !email.trim() ||
      !phone.trim() ||
      password.length < 8
    ) {
      return res.status(400).json({
        message: 'Please provide valid details and a password of at least 8 characters'
      });
    }

    const normalizedEmail = email.trim().toLowerCase();

    const existingUser = await User.findOne({
      email: normalizedEmail
    });

    if (existingUser) {
      return res.status(400).json({
        message: 'Email already registered'
      });
    }

    const admin = new User({
      fullName: fullName.trim(),
      email: normalizedEmail,
      phone: phone.trim(),
      password,
      role: 'admin'
    });

    await admin.save();

    res.status(201).json({
      message: 'Admin account created successfully'
    });

  } catch (error) {
    console.error('Create Admin Error:', error.message);

    res.status(500).json({
      message: 'Admin creation failed'
    });
  }
});

module.exports = router;
