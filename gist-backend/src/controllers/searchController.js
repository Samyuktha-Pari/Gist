const scrapingService = require('../services/scrapingService');
const disambiguationService = require('../services/disambiguationService');

const searchProfiles = async (req, res) => {
  try {
    const input =
      typeof req.query.name === 'string' && req.query.name.trim()
        ? req.query.name
        : typeof req.query.query === 'string'
        ? req.query.query
        : '';

    if (!input) {
      return res.status(400).json({
        success: false,
        error: 'Name parameter is required (?name= or ?query=)',
      });
    }

    const sanitized = input.trim().replace(/[<>\"'%;()&+]/g, '');
    if (!sanitized) {
      return res.status(400).json({
        success: false,
        error: 'Name contains only invalid characters',
      });
    }

    const start = Date.now();

    // Scraping
    const rawResults = await scrapingService.scrapePublicProfiles(sanitized);

    // Disambiguation
    const disambiguated = disambiguationService.groupProfiles(rawResults);

    const elapsed = Date.now() - start;

    res.json({
      success: true,
      data: {
        query: sanitized,
        ...disambiguated,
        performance: {
          processing_time_ms: elapsed,
          request_timestamp: new Date().toISOString(),
        },
        raw_results: rawResults,
      },
    });
  } catch (err) {
    console.error('[Controller] Error:', err);
    res.status(500).json({
      success: false,
      error: 'Internal error during search',
    });
  }
};

const healthCheck = async (req, res) => {
  try {
    const result = await scrapingService.scrapeWithCheerio(
      'https://httpbin.org/html',
      { title: 'title' }
    );
    res.status(200).json({
      success: result.success,
      service: 'search-controller',
      status: result.success ? 'healthy' : 'degraded',
      timestamp: new Date().toISOString(),
    });
  } catch {
    res.status(503).json({
      success: false,
      status: 'unhealthy',
      service: 'search-controller',
    });
  }
};

const getServiceInfo = (req, res) => {
  res.json({
    success: true,
    data: {
      name: 'Gist Profile Search Service',
      version: '1.0.0',
      capabilities: {
        platforms: ['GitHub', 'Dev.to'],
        methods: ['Cheerio', 'Puppeteer'],
      },
    },
  });
};

const getDisambiguationStats = (req, res) => {
  res.json({
    success: true,
    data: {
      service: 'disambiguation-service',
      version: '1.0.0',
      configuration: {
        name_similarity_threshold: 0.8,
        min_confidence_threshold: 0.7,
      },
    },
  });
};

module.exports = {
  searchProfiles,
  healthCheck,
  getServiceInfo,
  getDisambiguationStats,
};
