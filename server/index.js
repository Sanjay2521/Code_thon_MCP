const express = require('express');
const cors = require('cors');
const rateLimit = require('express-rate-limit');
require('dotenv').config();
const { initDB } = require('./config/database');

const authRoutes = require('./routes/auth');
const skillRoutes = require('./routes/skills');
const assessmentRoutes = require('./routes/assessments');
const llmRoutes = require('./routes/llm');
const proxyRoutes = require('./routes/proxy');

const app = express();
const PORT = process.env.PORT || 5001;

// Disable rate limiting for development
// const limiter = rateLimit({
//   windowMs: 15 * 60 * 1000,
//   max: 1000
// });
// app.use(limiter);
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/skills', skillRoutes);
app.use('/api/assessments', assessmentRoutes);
app.use('/api/llm', llmRoutes);
app.use('/api/proxy', proxyRoutes);

app.get('/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Global error handler
app.use((error, req, res, next) => {
  console.error('Global error:', error);
  res.status(500).json({ error: 'Internal server error' });
});

app.listen(PORT, async () => {
  console.log(`Server running on port ${PORT}`);
  try {
    await initDB();
    console.log('Database initialized');
  } catch (error) {
    console.error('Database initialization failed:', error.message);
  }
});

// Handle uncaught exceptions
process.on('uncaughtException', (error) => {
  console.error('Uncaught Exception:', error);
});

process.on('unhandledRejection', (reason, promise) => {
  console.error('Unhandled Rejection at:', promise, 'reason:', reason);
});