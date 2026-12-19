const express = require('express');
const app = express();
const BACKEND_URL = process.env.BACKEND_URL || 'http://localhost:5000';

app.get('/', async (req, res) => {
  try {
    const r = await fetch(`${BACKEND_URL}/api`);
    const d = await r.json();
    res.send(`<h1>Express Frontend</h1><p>Backend says: ${d.message}</p>`);
  } catch (e) {
    res.status(500).send('Backend not reachable: ' + e.message);
  }
});

app.listen(3000, '0.0.0.0', () => console.log('Frontend on port 3000'));