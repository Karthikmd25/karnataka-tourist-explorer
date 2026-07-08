const mongoose = require('mongoose');

const contactSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
      maxlength: [100, 'Name cannot exceed 100 characters']
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      trim: true,
      lowercase: true,
      match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Please provide a valid email address']
    },
    message: {
      type: String,
      required: [true, 'Message is required'],
      trim: true,
      maxlength: [1000, 'Message cannot exceed 1000 characters']
    },
    ip: {
      type: String,
      default: ''
    }
  },
  { timestamps: true }
);

// Helper to get a friendly formatted creation date
contactSchema.methods.getFormattedDate = function () {
  return this.createdAt.toLocaleString();
};

// Static helper to count all contact documents
contactSchema.statics.getCount = async function () {
  return this.countDocuments();
};

module.exports = mongoose.model('Contact', contactSchema);
