
const jwt = require('jsonwebtoken');

// VERIFY LOGIN TOKEN
const authMiddleware = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({
        message: 'Login required'
      });
    }

    const token = authHeader.split(' ')[1];

    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET
    );

    req.user = decoded;

    next();

  } catch (error) {
    return res.status(401).json({
      message: 'Invalid or expired token'
    });
  }
};

// ADMIN ACCESS ONLY
const adminOnly = (req, res, next) => {
  if (!req.user || req.user.role !== 'admin') {
    return res.status(403).json({
      message: 'Admin access only'
    });
  }

  next();
};

// ENTREPRENEUR ACCESS ONLY
const entrepreneurOnly = (req, res, next) => {
  if (!req.user || req.user.role !== 'entrepreneur') {
    return res.status(403).json({
      message: 'Entrepreneur access only'
    });
  }

  next();
};

// CUSTOMER ACCESS ONLY
const customerOnly = (req, res, next) => {
  if (!req.user || req.user.role !== 'customer') {
    return res.status(403).json({
      message: 'Customer access only'
    });
  }

  next();
};

module.exports = {
  authMiddleware,
  adminOnly,
  entrepreneurOnly,
  customerOnly
};
