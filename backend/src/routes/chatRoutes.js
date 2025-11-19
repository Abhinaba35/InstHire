require("dotenv").config();


const express = require('express');
const { GoogleGenerativeAI } = require('@google/generative-ai');

const router = express.Router();

const client =
  process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY !== 'your-gemini-key'
    ? new GoogleGenerativeAI(process.env.GEMINI_API_KEY)
    : null;

const FALLBACK_RESPONSE =
  'Copilot is warming up. Please try again in a moment or configure GEMINI_API_KEY.';

const buildPrompt = (persona, prompt, userName) => {
  const roleCopy =
    persona === 'worker'
      ? 'You assist seekers with availability decisions, offer clarifications, and interview prep.'
      : 'You assist providers with candidate insights, offer language, and hiring triage.';
  return `${roleCopy} User: ${userName || 'InstHire user'}. Question: ${prompt}`;
};

router.post('/', async (req, res) => {
  const { prompt, persona = 'provider' } = req.body || {};
  if (!prompt) {
    return res.status(400).json({ error: 'Prompt is required' });
  }

  if (!client) {
    return res.json({ message: FALLBACK_RESPONSE });
  }

  try {
    const model = client.getGenerativeModel({ model: 'gemini-2.0-flash' });
    const result = await model.generateContent({
      contents: [
        {
          role: 'user',
          parts: [{ text: buildPrompt(persona, prompt, req.user?.name) }],
        },
      ],
    });
    const message = result.response?.text() || FALLBACK_RESPONSE;
    res.json({ message });
  } catch (error) {
    res.status(500).json({ error: error.message, message: FALLBACK_RESPONSE });
  }
});

module.exports = router;

