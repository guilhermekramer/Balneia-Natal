import express from 'express';
import cors from 'cors';
import fetch from 'node-fetch';

const app = express();
const PORT = process.env.PORT || 3001;

// IDEMA API base URL
const IDEMA_API_BASE = 'https://app.idema.rn.gov.br/balneabilidade';

// Enable CORS for all routes
app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json());

app.get('/api/balneabilidade/:dataInicial/:dataFinal', async (req, res) => {
  const { dataInicial, dataFinal } = req.params;
  const targetUrl = `${IDEMA_API_BASE}/${dataInicial}/${dataFinal}`;

  console.log(`Fetching data from IDEMA API: ${targetUrl}`);

  try {
    const response = await fetch(targetUrl, {
      method: 'GET',
      headers: {
        'Accept': 'application/json',
        'User-Agent': 'BeachMonitor/1.0'
      }
    });

    if (!response.ok) {
      console.error(`IDEMA API error: ${response.status} ${response.statusText}`);
      return res.status(response.status).json({
        error: 'Failed to fetch data from IDEMA API',
        status: response.status
      });
    }

    const text = await response.text();
    const data = JSON.parse(text);

    res.setHeader('Access-Control-Allow-Origin', '*');
    res.json(data);
  } catch (error) {
    console.error('error getting data:', error.message);
    res.status(500).json({
      error: 'Internal server error',
      message: error.message
    });
  }
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Endpoint not found' });
});

// Start server
app.listen(PORT, () => {
  console.log(`Backend server running on http://localhost:${PORT}`);
  console.log(`Health check: http://localhost:${PORT}/health`);
  console.log(`API endpoint: http://localhost:${PORT}/api/balneabilidade/:dataInicial/:dataFinal`);
});
