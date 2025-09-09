export type Profile = {
  id: string;
  name: string;
  bio: string | null;
  location: string | null;
  platform: string;
  url: string;
  avatar?: string;
};

export type SearchResults = {
  query: string;
  profiles: Profile[];
  summary: {
    total_sources_attempted: number;
    successful_scrapes: number;
    failed_scrapes: number;
    profiles_found: number;
    scraping_completed_at: string;
  };
  performance?: {
    processing_time_ms: number;
    request_timestamp: string;
  };
  disambiguation?: {
    total_input_profiles: number;
    total_output_groups: number;
    merged_profiles: number;
    processing_time_ms: number;
  };
  raw_results: any[];
};
