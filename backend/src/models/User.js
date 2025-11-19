const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    company: { type: String },
    passwordHash: { type: String, required: true },
    role: { type: String, default: 'msme-owner' },
  },
  { timestamps: true },
);

module.exports = mongoose.model('User', userSchema);


