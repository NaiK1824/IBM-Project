require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const rateLimit = require('express-rate-limit');

const workersRouter = require('./routes/workers');
const schemesRouter = require('./routes/schemes');
const wagesRouter = require('./routes/wages');
const grievancesRouter = require('./routes/grievances');
const dashboardRouter = require('./routes/dashboard');

const app = express();
const PORT = process.env.PORT || 5000;

// ─── Security & Middleware ───────────────────────────────────────────────────
app.use(helmet({ contentSecurityPolicy: false }));
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true
}));
app.use(morgan('dev'));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Rate limiting
const limiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 200 });
app.use('/api/', limiter);

// ─── Routes ──────────────────────────────────────────────────────────────────
app.use('/api/workers', workersRouter);
app.use('/api/schemes', schemesRouter);
app.use('/api/wages', wagesRouter);
app.use('/api/grievances', grievancesRouter);
app.use('/api/dashboard', dashboardRouter);

// ─── Health check ────────────────────────────────────────────────────────────
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    app: 'Migrant Mitra AI',
    version: '1.0.0',
    timestamp: new Date().toISOString(),
    aiMode: process.env.USE_MOCK_AI !== 'false' ? 'mock' : 'ibm-watsonx',
    environment: process.env.NODE_ENV || 'development'
  });
});

// ─── 404 ─────────────────────────────────────────────────────────────────────
app.use((req, res) => {
  res.status(404).json({ success: false, message: `Route ${req.path} not found` });
});

// ─── Error handler ───────────────────────────────────────────────────────────
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ success: false, message: 'Internal server error', error: err.message });
});

app.listen(PORT, () => {
  console.log(`\n🌟 Migrant Mitra AI Server running on port ${PORT}`);
  console.log(`📊 Dashboard API: http://localhost:${PORT}/api/dashboard/summary`);
  console.log(`🤖 AI Mode: ${process.env.USE_MOCK_AI !== 'false' ? 'Mock AI (demo)' : 'IBM watsonx.ai'}`);
  console.log(`\nAvailable endpoints:`);
  console.log(`  GET  /api/health`);
  console.log(`  GET  /api/workers`);
  console.log(`  POST /api/workers`);
  console.log(`  GET  /api/schemes`);
  console.log(`  POST /api/schemes/check-eligibility`);
  console.log(`  GET  /api/wages`);
  console.log(`  POST /api/wages/analyze`);
  console.log(`  GET  /api/grievances`);
  console.log(`  POST /api/grievances`);
  console.log(`  GET  /api/dashboard/summary`);
  console.log(`  POST /api/dashboard/ask\n`);
});

module.exports = app;
