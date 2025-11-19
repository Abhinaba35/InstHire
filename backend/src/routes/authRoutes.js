const express = require('express');
const { createUser, verifyUser, findByEmail } = require('../data/users');
const { signToken } = require('../utils/token');
const authenticate = require('../middlewares/authMiddleware');

const router = express.Router();

router.post('/register', async (req, res) => {
  const { name, email, password, company } = req.body || {};
  if (!name || !email || !password) {
    return res.status(400).json({ error: 'Name, email, and password are required' });
  }
  const existing = await findByEmail(email);
  if (existing) {
    return res.status(409).json({ error: 'Account already exists for this email' });
  }
  const user = await createUser({ name, email, password, company });
  const token = signToken({ email: user.email, id: user.id });
  res.status(201).json({ user, token });
});

router.post('/login', async (req, res) => {
  const { email, password } = req.body || {};
  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required' });
  }
  const user = await verifyUser(email, password);
  if (!user) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }
  const token = signToken({ email: user.email, id: user.id });
  res.json({ user, token });
});

router.get('/me', authenticate, (req, res) => {
  res.json({ user: req.user });
});

module.exports = router;

