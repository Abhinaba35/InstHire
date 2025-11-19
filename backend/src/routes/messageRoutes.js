const express = require('express');
const authenticate = require('../middlewares/authMiddleware');
const Candidate = require('../models/Candidate');
const Message = require('../models/Message');

const router = express.Router({ mergeParams: true });

const normalizeMessage = (doc) => {
  if (!doc) return null;
  const obj = doc.toObject ? doc.toObject() : doc;
  return { ...obj, id: obj._id?.toString() };
};

const canAccessConversation = (user, candidate) => {
  if (!candidate) return false;
  if (user.role === 'msme-owner') return true;
  if (user.role === 'worker' && candidate.userId?.toString() === user.id) return true;
  return false;
};

router.use(authenticate);

router.get('/:candidateId', async (req, res) => {
  const candidate = await Candidate.findById(req.params.candidateId);
  if (!canAccessConversation(req.user, candidate)) {
    return res.status(403).json({ error: 'Not authorized for this conversation' });
  }
  const messages = await Message.find({ candidateId: candidate.id })
    .sort({ createdAt: 1 })
    .lean();
  res.json({ messages: messages.map(normalizeMessage) });
});

router.post('/:candidateId', async (req, res) => {
  const { body, receiverId } = req.body || {};
  if (!body) return res.status(400).json({ error: 'Message body required' });
  const candidate = await Candidate.findById(req.params.candidateId);
  if (!canAccessConversation(req.user, candidate)) {
    return res.status(403).json({ error: 'Not authorized for this conversation' });
  }
  let targetReceiverId = receiverId;
  if (!targetReceiverId && req.user.role === 'msme-owner') {
    targetReceiverId = candidate.userId?.toString();
  }
  if (!targetReceiverId) {
    return res.status(400).json({ error: 'receiverId required' });
  }
  const message = await Message.create({
    candidateId: candidate.id,
    senderId: req.user.id,
    receiverId: targetReceiverId,
    body,
  });
  const normalized = normalizeMessage(message);
  const io = req.app.get('io');
  if (io) {
    io.to(`user:${targetReceiverId}`).emit('message:new', normalized);
  }
  res.status(201).json({ message: normalized });
});

module.exports = router;

