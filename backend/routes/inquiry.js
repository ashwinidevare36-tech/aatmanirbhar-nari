
const express = require('express');
const mongoose = require('mongoose');

const Inquiry = require('../models/Inquiry');
const Business = require('../models/Business');

const {
  authMiddleware,
  customerOnly,
  entrepreneurOnly
} = require('../middleware/authMiddleware');

const router = express.Router();


// CUSTOMER: SUBMIT INQUIRY
router.post('/', authMiddleware, customerOnly, async (req, res) => {
  try {
    const {
      businessId,
      customerName,
      email,
      phone,
      message
    } = req.body;

    if (!businessId || !customerName || !email || !phone || !message) {
      return res.status(400).json({
        message: 'Please fill all required fields'
      });
    }

    if (!mongoose.Types.ObjectId.isValid(businessId)) {
      return res.status(400).json({
        message: 'Invalid business ID'
      });
    }

    const business = await Business.findOne({
      _id: businessId,
      approvalStatus: 'Approved'
    });

    if (!business) {
      return res.status(404).json({
        message: 'Approved business not found'
      });
    }

    const inquiry = await Inquiry.create({
      customer: req.user.id,
      business: business._id,
      customerName: customerName.trim(),
      email: email.trim().toLowerCase(),
      phone: phone.trim(),
      message: message.trim()
    });

    res.status(201).json({
      message: 'Inquiry submitted successfully',
      inquiry
    });

  } catch (error) {
    console.error('Submit inquiry error:', error.message);

    res.status(500).json({
      message: 'Unable to submit inquiry'
    });
  }
});


// CUSTOMER: VIEW MY INQUIRIES
router.get('/my-inquiries', authMiddleware, customerOnly, async (req, res) => {
  try {
    const inquiries = await Inquiry.find({
      customer: req.user.id
    })
      .populate('business', 'businessName category')
      .sort({ createdAt: -1 });

    res.json(inquiries);

  } catch (error) {
    console.error('My inquiries error:', error.message);

    res.status(500).json({
      message: 'Unable to fetch inquiries'
    });
  }
});


// ENTREPRENEUR: VIEW RECEIVED INQUIRIES
router.get('/received', authMiddleware, entrepreneurOnly, async (req, res) => {
  try {
    const businesses = await Business.find({
      owner: req.user.id
    }).select('_id');

    const businessIds = businesses.map(
      business => business._id
    );

    const inquiries = await Inquiry.find({
      business: { $in: businessIds }
    })
      .populate('business', 'businessName')
      .sort({ createdAt: -1 });

    res.json(inquiries);

  } catch (error) {
    console.error('Received inquiries error:', error.message);

    res.status(500).json({
      message: 'Unable to fetch received inquiries'
    });
  }
});


// ENTREPRENEUR: REPLY TO INQUIRY
router.patch('/:id/reply', authMiddleware, entrepreneurOnly, async (req, res) => {
  try {
    const { reply } = req.body;

    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        message: 'Invalid inquiry ID'
      });
    }

    if (typeof reply !== 'string' || !reply.trim()) {
      return res.status(400).json({
        message: 'Please enter a reply'
      });
    }

    const businesses = await Business.find({
      owner: req.user.id
    }).select('_id');

    const businessIds = businesses.map(
      business => business._id
    );

    const inquiry = await Inquiry.findOne({
      _id: req.params.id,
      business: { $in: businessIds }
    });

    if (!inquiry) {
      return res.status(404).json({
        message: 'Inquiry not found'
      });
    }

    inquiry.reply = reply.trim();
    inquiry.status = 'Responded';

    await inquiry.save();

    res.json({
      message: 'Reply sent successfully',
      inquiry
    });

  } catch (error) {
    console.error('Reply inquiry error:', error.message);

    res.status(500).json({
      message: 'Unable to send reply'
    });
  }
});

module.exports = router;
