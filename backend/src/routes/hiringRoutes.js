const express = require('express');
const roleTemplates = require('../data/roleTemplates');
const { listCandidates, markStatus, createOrUpdateCandidate, getCandidateById } = require('../data/candidates');
const { getMatches, buildFeedBuckets } = require('../services/matchmaker');
const parseVoiceCommand = require('../utils/voiceParser');
const { buildOfferMessage, buildJobDescription } = require('../utils/offerBuilder');
const Offer = require('../models/Offer');
const Message = require('../models/Message');
const Candidate = require('../models/Candidate');

const router = express.Router();

router.get('/templates', (_req, res) => {
  res.json(roleTemplates);
});

router.post('/matches', async (req, res) => {
  const { templateId, location = '', filters = {}, limit } = req.body || {};
  if (!templateId) {
    return res.status(400).json({ error: 'templateId is required' });
  }
  try {
    const allCandidates = await listCandidates();
    const matches = getMatches(allCandidates, { templateId, location, filters, limit });
    res.json({ matches });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/feed', async (req, res) => {
  const templateId = req.query.templateId || roleTemplates[0].id;
  const template = roleTemplates.find((tpl) => tpl.id === templateId);
  if (!template) {
    return res.status(404).json({ error: 'Template not found' });
  }
  const location = req.query.location || '';
  try {
    const allCandidates = await listCandidates();
    const feed = buildFeedBuckets(allCandidates, { templateId, location });
    res.json({ template, feed });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/voice', async (req, res) => {
  const { command, fallbackTemplateId } = req.body || {};
  if (!command) {
    return res.status(400).json({ error: 'voice command missing' });
  }
  try {
    const parsed = parseVoiceCommand(command);
    const templateId = parsed.templateId || fallbackTemplateId || roleTemplates[0].id;
    const allCandidates = await listCandidates();
    const matches = getMatches(allCandidates, {
      templateId,
      location: parsed.location,
      filters: parsed.filters,
    });
    res.json({ matches, parsed: { ...parsed, templateId } });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/call/:candidateId/status', async (req, res) => {
  const { status, note } = req.body || {};
  if (!status) {
    return res.status(400).json({ error: 'status is required' });
  }
  try {
    const candidate = await markStatus(req.params.candidateId, status, note);
    if (!candidate) {
      return res.status(404).json({ error: 'Candidate not found' });
    }
    res.json({ candidate });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/hire/:candidateId', async (req, res) => {
  const { templateId } = req.body || {};
  try {
    const candidate = await markStatus(req.params.candidateId, 'hired', 'Confirmed via dashboard');
    if (!candidate) {
      return res.status(404).json({ error: 'Candidate not found' });
    }
    const template = roleTemplates.find((tpl) => tpl.id === (templateId || candidate.roleTemplateId));
    if (!template) {
      return res.status(404).json({ error: 'Template not found' });
    }
    const offerMessage = buildOfferMessage(candidate, template);
    const jobDescription = buildJobDescription(template);
    const offerDoc = await Offer.create({
      candidateId: candidate.id,
      employerId: req.user.id,
      workerId: candidate.userId,
      templateId: template.id,
      offerMessage,
      jobDescription,
      salary: candidate.salaryExpectation || template.salaryRange.max,
    });

    const io = req.app.get('io');
    if (candidate.userId && io) {
      io.to(`user:${candidate.userId}`).emit('offer:new', {
        ...offerDoc.toObject(),
        id: offerDoc._id.toString(),
      });
      const initialMessage = await Message.create({
        candidateId: candidate.id,
        senderId: req.user.id,
        receiverId: candidate.userId,
        body: `Hi ${candidate.name}, I just sent you an offer for ${template.name}. Let's confirm details here.`,
      });
      io.to(`user:${candidate.userId}`).emit('message:new', {
        ...initialMessage.toObject(),
        id: initialMessage._id.toString(),
      });
    }

    res.json({
      candidate,
      offerMessage,
      jobDescription,
      offer: { ...offerDoc.toObject(), id: offerDoc._id.toString() },
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/spot', async (req, res) => {
  const { name, roleTemplateId, location, education, experienceYears, salaryExpectation } =
    req.body || {};
  if (!name || !roleTemplateId) {
    return res.status(400).json({ error: 'name and roleTemplateId are mandatory' });
  }
  const template = roleTemplates.find((tpl) => tpl.id === roleTemplateId);
  if (!template) {
    return res.status(404).json({ error: 'Template not found' });
  }
  try {
    const candidate = await createOrUpdateCandidate({
      name,
      roleTemplateId,
      location: location || 'Unknown',
      education: education || 'Not shared',
      experienceYears: experienceYears || 0,
      salaryExpectation: salaryExpectation || template.salaryRange.min,
    });
    res.status(201).json({ candidate });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/mass-hire', async (req, res) => {
  const { templateId, count = 5, location = '' } = req.body || {};
  if (!templateId) {
    return res.status(400).json({ error: 'templateId is required' });
  }
  try {
    const allCandidates = await listCandidates();
    const suggestions = getMatches(allCandidates, { templateId, limit: count, location });
    res.json({ suggestions });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/candidates/:id', async (req, res) => {
  try {
    const candidate = await getCandidateById(req.params.id);
    if (!candidate) {
      return res.status(404).json({ error: 'Candidate not found' });
    }
    res.json(candidate);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/offers', async (req, res) => {
  try {
    const offers = await Offer.find({ employerId: req.user.id })
      .sort({ createdAt: -1 })
      .populate('candidateId');
    const normalized = offers.map((offer) => ({
      id: offer._id.toString(),
      status: offer.status,
      salary: offer.salary,
      offerMessage: offer.offerMessage,
      jobDescription: offer.jobDescription,
      candidate: offer.candidateId
        ? {
            id: offer.candidateId._id.toString(),
            name: offer.candidateId.name,
            location: offer.candidateId.location,
            roleTemplateId: offer.candidateId.roleTemplateId,
            experienceYears: offer.candidateId.experienceYears,
            phone: offer.candidateId.phone,
            userId: offer.candidateId.userId?.toString(),
          }
        : null,
      createdAt: offer.createdAt,
    }));
    res.json({ offers: normalized });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;

