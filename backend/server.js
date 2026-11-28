
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const helmet = require('helmet');

require('dotenv').config();

const app = express();

const PORT = process.env.PORT || 5000;

// SECURITY HEADERS
app.use(helmet());

// CORS CONFIGURATION
const allowedOrigins = [
  'http://localhost:5173',
  'http://localhost:5174',
  process.env.FRONTEND_URL
].filter(Boolean);

app.use(cors({
  origin: function (origin, callback) {
    // Allow requests without origin (e.g. PowerShell)
    if (!origin || allowedOrigins.includes(origin)) {
      return callback(null, true);
    }

    return callback(new Error('Not allowed by CORS'));
  },
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

// REQUEST SIZE LIMIT
app.use(express.json({ limit: '1mb' }));

// AUTH ROUTES
const authRoutes = require('./routes/auth');
app.use('/api/auth', authRoutes);

// BUSINESS ROUTES
const businessRoutes = require('./routes/business');
app.use('/api/business', businessRoutes);

// INQUIRY ROUTES
const inquiryRoutes = require('./routes/inquiry');
app.use('/api/inquiry', inquiryRoutes);

// PRODUCT ROUTES
const productRoutes = require('./routes/product');
app.use('/api/product', productRoutes);

// ADMIN ROUTES
const adminRoutes = require('./routes/admin');
app.use('/api/admin', adminRoutes);

// HOME ROUTE
app.get('/', (req, res) => {
  res.json({
    message: 'Aatmanirbhar Nari Backend is Running!'
  });
});

// INVALID ROUTE HANDLER
app.use((req, res) => {
  res.status(404).json({
    message: 'API route not found'
  });
});

// ERROR HANDLER
app.use((error, req, res, next) => {
  console.error('Server Error:', error.message);

  if (error.message === 'Not allowed by CORS') {
    return res.status(403).json({
      message: 'Access denied by CORS policy'
    });
  }

  res.status(500).json({
    message: 'Internal server error'
  });
});

// DATABASE CONNECTION AND SERVER START
const startServer = async () => {
  try {
    if (!process.env.MONGO_URI || !process.env.JWT_SECRET) {
      throw new Error('Required environment variables are missing');
    }

    await mongoose.connect(process.env.MONGO_URI);

    console.log('MongoDB Connected Successfully!');

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });

  } catch (error) {
    console.error('Server startup failed:', error.message);
    process.exit(1);
  }
};

startServer();
