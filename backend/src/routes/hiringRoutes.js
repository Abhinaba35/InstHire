const express = require('express');
const roleTemplates = require('../data/roleTemplates');
const { listCandidates, markStatus, createCandidate, getCandidateById } = require('../data/candidates');
const { getMatches, buildFeedBuckets } = require('../services/matchmaker');
const parseVoiceCommand = require('../utils/voiceParser');
const { buildOfferMessage, buildJobDescription } = require('../utils/offerBuilder');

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
    res.json({ candidate, offerMessage, jobDescription });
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
    const candidate = await createCandidate({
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

module.exports = router;

