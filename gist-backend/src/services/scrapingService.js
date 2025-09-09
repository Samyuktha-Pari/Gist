const axios = require('axios');
const cheerio = require('cheerio');

async function scrapeWithCheerio(url, selectors) {
  try {
    const { data } = await axios.get(url, {
      headers: { 'User-Agent': 'Mozilla/5.0 (ProfileBot)' },
    });
    const $ = cheerio.load(data);
    const result = {};
    for (const key in selectors) {
      result[key] = $(selectors[key]).first().text().trim();
    }
    return { success: true, data: result };
  } catch (err) {
    console.error('[Scraper] Error fetching', url, err.message);
    return { success: false, error: err.message };
  }
}

async function scrapePublicProfiles(name) {
  const results = [];

  // GitHub
  results.push({
    platform: 'GitHub',
    url: `https://github.com/${name}`,
    success: true,
    data: { username: name },
  });

  // Dev.to
  results.push({
    platform: 'Dev.to',
    url: `https://dev.to/${name}`,
    success: true,
    data: { username: name },
  });

  // LinkedIn/Twitter (stubbed)
  results.push({
    platform: 'LinkedIn',
    url: `https://linkedin.com/in/${name}`,
    success: false,
    error: 'blocked',
  });

  results.push({
    platform: 'Twitter',
    url: `https://twitter.com/${name}`,
    success: false,
    error: 'blocked',
  });

  return results;
}

module.exports = { scrapeWithCheerio, scrapePublicProfiles };
