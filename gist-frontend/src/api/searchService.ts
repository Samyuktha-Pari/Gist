// src/api/searchService.ts
import axios from "axios";
import type { SearchResults, Profile } from "../state/types";

export const searchProfiles = async (name: string): Promise<SearchResults> => {
  try {
    const response = await axios.get(
      `http://localhost:3001/api/search?name=${encodeURIComponent(name)}`
    );

    const profiles: Profile[] = response.data.data.profiles ?? [];

    return {
      query: name,
      profiles,
      summary: {
        total_sources_attempted: response.data.data.total_sources_attempted ?? 0,
        successful_scrapes: response.data.data.successful_scrapes ?? 0,
        failed_scrapes: response.data.data.failed_scrapes ?? 0,
        profiles_found: profiles.length,
        scraping_completed_at: new Date().toISOString(),
      },
      performance: {
        processing_time_ms: response.data.durationMs ?? 0,
        request_timestamp: new Date().toISOString(),
      },
      raw_results: response.data.data.raw_results ?? profiles,
    };
  } catch (error) {
    if (axios.isAxiosError(error) && error.response) {
      throw new Error(
        error.response.data.message || "Failed to fetch search results."
      );
    }
    throw new Error(
      "Failed to fetch search results. Please check your network connection."
    );
  }
};
