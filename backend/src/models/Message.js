const mongoose = require('mongoose');

const messageSchema = new mongoose.Schema(
  {
    candidateId: { type: mongoose.Schema.Types.ObjectId, ref: 'Candidate', required: true },
    senderId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    receiverId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    body: { type: String, required: true },
    readAt: { type: Date },
  },
  { timestamps: true },
);

module.exports = mongoose.model('Message', messageSchema);

