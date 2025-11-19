const express = require('express');
const cors = require('cors');
const http = require('http');
const { Server } = require('socket.io');
const config = require('./config/env');
const connectDB = require('./config/db');
const authRoutes = require('./routes/authRoutes');
const hiringRoutes = require('./routes/hiringRoutes');
const workerRoutes = require('./routes/workerRoutes');
const messageRoutes = require('./routes/messageRoutes');
const chatRoutes = require('./routes/chatRoutes');
const authenticate = require('./middlewares/authMiddleware');
const { ensureSeedCandidates } = require('./data/candidates');

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: config.clientOrigins,
    methods: ['GET', 'POST', 'PATCH'],
  },
});

app.set('io', io);

io.on('connection', (socket) => {
  const { userId } = socket.handshake.auth || {};
  if (userId) {
    socket.join(`user:${userId}`);
  }
  socket.on('join-room', (room) => socket.join(room));
});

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
app.use('/api/worker', workerRoutes);
app.use('/api/messages', messageRoutes);
app.use('/api/chatbot', authenticate, chatRoutes);
app.use('/api', authenticate, hiringRoutes);

app.use((_req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

const start = async () => {
  await connectDB();
  await ensureSeedCandidates();
  server.listen(config.port, () => {
 
    console.log(`Backend run on http://localhost:${config.port}`);
  });
};

start();

