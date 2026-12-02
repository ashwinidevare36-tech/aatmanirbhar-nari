
const express = require('express');
const mongoose = require('mongoose');
const Business = require('../models/Business');

const {
  authMiddleware,
  adminOnly,
  entrepreneurOnly
} = require('../middleware/authMiddleware');

const router = express.Router();


// =====================================
// SAVE BUSINESS PROFILE
// ENTREPRENEUR ONLY
// =====================================
router.post('/', authMiddleware, entrepreneurOnly, async (req, res) => {
  try {
    const {
      businessName,
      ownerName,
      category,
      phone,
      address,
      description,
      services,
      availability
    } = req.body;

    if (!businessName || !ownerName || !category || !phone || !address) {
      return res.status(400).json({
        message: 'Please fill all required fields'
      });
    }

    const business = await Business.findOneAndUpdate(
      { owner: req.user.id },
      {
        businessName,
        ownerName,
        category,
        phone,
        address,
        description,
        services,
        availability
      },
      {
        new: true,
        upsert: true,
        runValidators: true,
        setDefaultsOnInsert: true
      }
    );

    res.status(200).json({
      message: 'Business profile saved successfully',
      business
    });

  } catch (error) {
    console.error('Save Business Error:', error);

    res.status(500).json({
      message: 'Unable to save business profile'
    });
  }
});


// =====================================
// GET MY BUSINESS PROFILE
// LOGIN REQUIRED
// =====================================
router.get('/my-business', authMiddleware, async (req, res) => {
  try {
    const business = await Business.find({
      owner: req.user.id
    });

    res.json(business);

  } catch (error) {
    console.error('My Business Error:', error);

    res.status(500).json({
      message: 'Unable to fetch business profile'
    });
  }
});


// =====================================
// GET ALL APPROVED BUSINESSES
// PUBLIC ROUTE
// =====================================
router.get('/approved', async (req, res) => {
  try {
    const businesses = await Business.find({
      approvalStatus: 'Approved'
    })
      .populate('owner', 'fullName')
      .sort({ createdAt: -1 });

    res.json(businesses);

  } catch (error) {
    console.error('Approved Businesses Error:', error);

    res.status(500).json({
      message: 'Unable to fetch approved businesses'
    });
  }
});


// =====================================
// ADMIN: GET ALL BUSINESSES
// ADMIN ONLY
// =====================================
router.get('/admin/all', authMiddleware, adminOnly, async (req, res) => {
  try {
    const businesses = await Business.find()
      .populate('owner', 'fullName email phone')
      .sort({ createdAt: -1 });

    res.json(businesses);

  } catch (error) {
    console.error('Admin Businesses Error:', error);

    res.status(500).json({
      message: 'Unable to fetch businesses'
    });
  }
});


// =====================================
// ADMIN: APPROVE / REJECT / RESET STATUS
// ADMIN ONLY
// =====================================
router.patch(
  '/admin/:id/status',
  authMiddleware,
  adminOnly,
  async (req, res) => {
    try {
      const businessId = req.params.id;

      // Accept both frontend and backend field names
      const status = req.body.approvalStatus || req.body.status;

      if (!mongoose.Types.ObjectId.isValid(businessId)) {
        return res.status(400).json({
          message: 'Invalid business ID'
        });
      }

      if (!['Pending', 'Approved', 'Rejected'].includes(status)) {
        return res.status(400).json({
          message: 'Invalid approval status'
        });
      }

      const business = await Business.findByIdAndUpdate(
        businessId,
        {
          $set: {
            approvalStatus: status
          }
        },
        {
          new: true,
          runValidators: true
        }
      );

      if (!business) {
        return res.status(404).json({
          message: 'Business not found'
        });
      }

      console.log(
        `Business ${business.businessName} status updated to ${status}`
      );

      return res.status(200).json({
        success: true,
        message: `Business ${status} successfully`,
        business
      });

    } catch (error) {
      console.error('Update Business Status Error:', error);

      return res.status(500).json({
        success: false,
        message: 'Unable to update business status'
      });
    }
  }
);

module.exports = router;
