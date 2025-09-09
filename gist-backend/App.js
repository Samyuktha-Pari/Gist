const express = require('express');
const cors = require('cors');
const morgan = require('morgan');

const {
  searchProfiles,
  healthCheck,
  getServiceInfo,
  getDisambiguationStats,
} = require('./src/controllers/searchController');


const app = express();

app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

// Routes
app.get('/api/search', searchProfiles);
app.get('/api/health', healthCheck);
app.get('/api/info', getServiceInfo);
app.get('/api/disambiguation', getDisambiguationStats);

app.get('/', (req, res) => {
  res.json({
    ok: true,
    service: 'Gist Profile Search Service',
    routes: ['/api/search?name=octocat', '/api/health', '/api/info'],
  });
});

// Error handler
app.use((err, req, res, next) => {
  console.error('Unhandled error:', err);
  res.status(500).json({ success: false, error: 'Internal server error' });
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () =>
  console.log(`API running → http://localhost:${PORT}`)
);
