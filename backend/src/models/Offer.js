const mongoose = require('mongoose');

const offerSchema = new mongoose.Schema(
  {
    candidateId: { type: mongoose.Schema.Types.ObjectId, ref: 'Candidate', required: true },
    employerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    workerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    templateId: { type: String, required: true },
    offerMessage: { type: String, required: true },
    jobDescription: { type: String, required: true },
    salary: { type: Number },
    status: {
      type: String,
      enum: ['pending', 'accepted', 'declined'],
      default: 'pending',
    },
  },
  { timestamps: true },
);

module.exports = mongoose.model('Offer', offerSchema);

