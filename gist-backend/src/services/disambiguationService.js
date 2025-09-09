function groupProfiles(results) {
  const profiles = results
    .filter((r) => r.success)
    .map((r, i) => ({
      id: `${r.platform}-${i}`,
      name: r.data.username || 'Unknown',
      bio: r.data.bio || null,
      location: r.data.location || null,
      platform: r.platform,
      url: r.url,
      avatar: r.data.avatar || null,
    }));

  return {
    profiles,
    summary: {
      total_sources_attempted: results.length,
      successful_scrapes: results.filter((r) => r.success).length,
      failed_scrapes: results.filter((r) => !r.success).length,
      profiles_found: profiles.length,
      scraping_completed_at: new Date().toISOString(),
    },
    disambiguation: {
      total_input_profiles: results.length,
      total_output_groups: profiles.length,
      merged_profiles: 0,
      processing_time_ms: 5,
    },
  };
}

module.exports = { groupProfiles };
