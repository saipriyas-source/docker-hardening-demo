const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

// Health check endpoint - the kind K8s liveness/readiness probes hit
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok', uptime: process.uptime() });
});

// Simple data route
app.get('/api/releases', (req, res) => {
  res.status(200).json({
    releases: [
      { id: 1, name: 'v1.0.0', environment: 'dev' },
      { id: 2, name: 'v1.1.0', environment: 'staging' }
    ]
  });
});

app.get('/', (req, res) => {
  res.send('Docker hardening demo app is running.');
});

app.listen(PORT, () => {
  console.log(`App listening on port ${PORT}`);
});
