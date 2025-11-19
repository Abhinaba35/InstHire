const mongoose = require('mongoose');

const candidateSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    name: { type: String, required: true },
    roleTemplateId: { type: String, required: true },
    experienceYears: { type: Number, default: 0 },
    location: { type: String, default: 'Unknown' },
    education: { type: String, default: 'Not shared' },
    salaryExpectation: { type: Number, default: 0 },
    lastActiveMinutes: { type: Number, default: 0 },
    readyFrom: { type: String, default: 'Immediate' },
    languages: [{ type: String }],
    badges: [{ type: String }],
    phone: { type: String },
    tags: [{ type: String }],
    isActivelyLooking: { type: Boolean, default: true },
    status: {
      type: String,
      enum: ['available', 'new', 'hired', 'not_available', 'salary_mismatch', 'no_answer', 'next_round'],
      default: 'available',
    },
    lastStatusNote: { type: String, default: '' },
    lastStatusAt: { type: Date, default: () => new Date() },
  },
  { timestamps: true },
);

module.exports = mongoose.model('Candidate', candidateSchema);


