const express = require('express');
const cors = require('cors');
const config = require('./config/env');
const connectDB = require('./config/db');
const authRoutes = require('./routes/authRoutes');
const hiringRoutes = require('./routes/hiringRoutes');
const authenticate = require('./middlewares/authMiddleware');
const { ensureSeedCandidates } = require('./data/candidates');

const app = express();

app.use(
  cors({
    origin: config.clientOrigins,
  }),
);
app.use(express.json());

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', uptime: process.uptime() });
});

app.use('/api/auth', authRoutes);
app.use('/api', authenticate, hiringRoutes);

app.use((_req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

const start = async () => {
  await connectDB();
  await ensureSeedCandidates();
  app.listen(config.port, () => {
    // eslint-disable-next-line no-console
    console.log(`Backend ready on http://localhost:${config.port}`);
  });
};

start();

