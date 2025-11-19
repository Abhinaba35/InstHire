const express = require('express');
const authenticate = require('../middlewares/authMiddleware');
const { createUser, findByEmail, serializeUser } = require('../data/users');
const { signToken } = require('../utils/token');
const {
  createOrUpdateCandidate,
  getCandidateByUserId,
  normalizeCandidate,
} = require('../data/candidates');
const Candidate = require('../models/Candidate');
const Offer = require('../models/Offer');

const router = express.Router();

const normalizeOffer = (offer) => {
  if (!offer) return null;
  const obj = offer.toObject ? offer.toObject() : offer;
  return {
    ...obj,
    id: obj._id?.toString(),
    candidateId: obj.candidateId?.toString(),
    employerId: obj.employerId?.toString(),
    workerId: obj.workerId?.toString(),
  };
};

router.post('/register', async (req, res) => {
  const { name, email, password, phone, roleTemplateId, location, experienceYears, salaryExpectation } =
    req.body || {};
  if (!name || !email || !password || !phone || !roleTemplateId) {
    return res
      .status(400)
      .json({ error: 'Name, email, password, phone, and desired role are required' });
  }
  const existing = await findByEmail(email);
  if (existing) {
    return res.status(409).json({ error: 'Account already exists for this email' });
  }
  const user = await createUser({
    name,
    email,
    password,
    phone,
    role: 'worker',
  });
  const candidate = await createOrUpdateCandidate({
    userId: user.id,
    name,
    roleTemplateId,
    location,
    education: 'Not shared',
    experienceYears,
    salaryExpectation,
    source: 'worker',
    phone,
    badges: ['Worker profile'],
    tags: ['Self signup'],
  });
  const token = signToken({ email: user.email, id: user.id, role: user.role });
  res.status(201).json({ user, candidate, token });
});

const ensureWorker = (req, res, next) => {
  if (req.user?.role !== 'worker') {
    return res.status(403).json({ error: 'Worker access required' });
  }
  return next();
};

router.use(authenticate);
router.use(ensureWorker);

router.get('/profile', async (req, res) => {
  const profile = await getCandidateByUserId(req.user.id);
  res.json({ profile });
});

router.patch('/availability', async (req, res) => {
  const { activeToday } = req.body || {};
  const candidate = await Candidate.findOneAndUpdate(
    { userId: req.user.id },
    {
      isActivelyLooking: Boolean(activeToday),
      lastStatusNote: activeToday ? 'Marked available today' : 'Not looking today',
      lastStatusAt: new Date(),
    },
    { new: true },
  );
  res.json({ profile: normalizeCandidate(candidate) });
});

router.get('/offers', async (req, res) => {
  const profile = await getCandidateByUserId(req.user.id);
  if (!profile) return res.json({ offers: [] });
  const offers = await Offer.find({ candidateId: profile.id }).sort({ createdAt: -1 });
  res.json({ offers: offers.map((offer) => normalizeOffer(offer)) });
});

router.patch('/offers/:offerId', async (req, res) => {
  const { status } = req.body || {};
  if (!['accepted', 'declined'].includes(status)) {
    return res.status(400).json({ error: 'Status must be accepted or declined' });
  }
  const profile = await getCandidateByUserId(req.user.id);
  if (!profile) {
    return res.status(404).json({ error: 'Profile not found' });
  }
  const offer = await Offer.findOneAndUpdate(
    { _id: req.params.offerId, candidateId: profile.id },
    { status },
    { new: true },
  );
  if (!offer) {
    return res.status(404).json({ error: 'Offer not found' });
  }
  if (status === 'accepted') {
    await Candidate.findByIdAndUpdate(profile.id, {
      status: 'hired',
      isActivelyLooking: false,
      lastStatusNote: 'Hired via InstHire',
      lastStatusAt: new Date(),
    });
  }
  const normalized = normalizeOffer(offer);
  const io = req.app.get('io');
  if (io) {
    io.to(`user:${offer.employerId.toString()}`).emit('offer:update', normalized);
  }
  res.json({ offer: normalized });
});

module.exports = router;

