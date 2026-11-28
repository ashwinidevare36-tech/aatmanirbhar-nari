const mongoose = require('mongoose');

const businessSchema = new mongoose.Schema({
  owner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },

  businessName: {
    type: String,
    required: true,
    trim: true
  },

  ownerName: {
    type: String,
    required: true
  },

  category: {
    type: String,
    required: true
  },

  phone: {
    type: String,
    required: true
  },

  address: {
    type: String,
    required: true
  },

  description: {
    type: String
  },

  services: {
    type: String
  },

  availability: {
    type: String
  },

  approvalStatus: {
    type: String,
    enum: ['Pending', 'Approved', 'Rejected'],
    default: 'Pending'
  }

}, { timestamps: true });

module.exports = mongoose.model('Business', businessSchema);
