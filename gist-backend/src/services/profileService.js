const { scrapePublicProfiles } = require('./scrapingService');
const disambiguationService = require('./disambiguationService');

/**
 * Searches for a person's profile by scraping public data sources.
 * @param {string} query The search query (e.g., person's name).
 * @returns {Promise<Object>} An object containing raw scraped data and grouped profiles.
 */
async function searchProfiles(query) {
  try {
    const rawScrapedData = await scrapePublicProfiles(query);
    const groupedProfiles = disambiguationService.groupProfiles(rawScrapedData);
    
    return {
      rawScrapedData,
      groupedProfiles
    };

  } catch (error) {
    console.error(`[ProfileService] Error during scraping for query "${query}":`, error);
    throw error; 
  }
}

module.exports = {
  searchProfiles,
};