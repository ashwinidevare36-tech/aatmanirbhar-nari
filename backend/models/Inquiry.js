
const mongoose = require('mongoose');

const inquirySchema = new mongoose.Schema({

  customer: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },

  business: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Business',
    required: true
  },

  customerName: {
    type: String,
    required: true,
    trim: true
  },

  email: {
    type: String,
    required: true,
    trim: true
  },

  phone: {
    type: String,
    required: true
  },

  message: {
    type: String,
    required: true,
    trim: true
  },

  status: {
    type: String,
    enum: ['Pending', 'Responded', 'Closed'],
    default: 'Pending'
  },

  reply: {
    type: String,
    default: ''
  }

}, { timestamps: true });

module.exports = mongoose.model('Inquiry', inquirySchema);
