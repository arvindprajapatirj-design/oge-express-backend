// src/server.js — OG Express API Server
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const compression = require('compression');
const rateLimit = require('express-rate-limit');

const authRoutes     = require('./routes/auth');
const trackRoutes    = require('./routes/track');
const quoteRoutes    = require('./routes/quote');
const pickupRoutes   = require('./routes/pickup');
const branchRoutes   = require('./routes/branch');
const merchantRoutes = require('./routes/merchant');

const app  = express();
const PORT = process.env.PORT || 3000;

// ── Security & performance middleware ──────────────────────────────────────
app.use(helmet());
app.use(compression());
app.use(morgan('combined'));
app.use(cors({
  origin: process.env.ALLOWED_ORIGINS?.split(',') || '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// ── Rate limiting ──────────────────────────────────────────────────────────
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100,
  message: { error: 'Too many requests, please try again later.' },
});
app.use('/api/', limiter);

// ── Routes ─────────────────────────────────────────────────────────────────
app.use('/api/auth',     authRoutes);
app.use('/api/track',    trackRoutes);
app.use('/api/quote',    quoteRoutes);
app.use('/api/pickup',   pickupRoutes);
app.use('/api/branches', branchRoutes);
app.use('/api/merchant', merchantRoutes);

// ── Health check ───────────────────────────────────────────────────────────
app.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    service: 'OG Express API',
    version: '1.0.0',
    timestamp: new Date().toISOString(),
  });
});

// ── 404 handler ────────────────────────────────────────────────────────────
app.use((req, res) => {
  res.status(404).json({ error: 'Endpoint not found' });
});

// ── Error handler ──────────────────────────────────────────────────────────
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.status || 500).json({
    error: err.message || 'Internal server error',
  });
});

app.listen(PORT, () => {
  console.log(`✅  OG Express API running on port ${PORT}`);
  console.log(`📍  Health check: http://localhost:${PORT}/health`);
});

module.exports = app;
