const express = require('express');
const claimsRouter = require('./routes/claims');
const { log } = require('./lib/logger');

function createApp() {
  const app = express();
  app.use(express.json({ limit: '32kb' }));

  app.get('/health', (_req, res) => {
    res.json({ ok: true, service: 'claims-status-api' });
  });

  app.use('/api/v1/claims', claimsRouter);

  app.use((err, _req, res, _next) => {
    log('error', 'unhandled_error', { name: err?.name || 'Error' });
    res.status(500).json({ error: 'Internal error', code: 'INTERNAL' });
  });

  return app;
}

module.exports = { createApp };
