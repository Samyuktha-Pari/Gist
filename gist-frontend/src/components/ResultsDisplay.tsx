import React from "react";
import {
  Card,
  CardContent,
  Avatar,
  Typography,
  Stack,
  Link,
  Divider,
  Chip,
} from "@mui/material";
import type { SearchResults, Profile } from "../state/types";
// ✅ Correct (in SearchForm.tsx, HomePage.tsx, ResultsDisplay.tsx, etc.)
import { searchResultsState, searchTermState } from "../state/atoms";


// Small card for each profile
const ProfileCard: React.FC<{ p: Profile }> = ({ p }) => (
  <Card sx={{ mb: 2, borderRadius: 3 }}>
    <CardContent>
      <Stack direction="row" spacing={2}>
        <Avatar src={p.avatar} alt={p.name} />
        <div>
          <Typography variant="h6">{p.name}</Typography>
          <Typography variant="body2" color="text.secondary">
            {p.bio || "—"}
          </Typography>
          <Typography variant="caption" color="text.secondary">
            {p.location || "Unknown"}
          </Typography>
          <Stack direction="row" spacing={1} sx={{ mt: 1 }}>
            <Chip size="small" label={p.platform} />
          </Stack>
          <div style={{ marginTop: 8 }}>
            <Link href={p.url} target="_blank" rel="noreferrer">
              View Source
            </Link>
          </div>
        </div>
      </Stack>
    </CardContent>
  </Card>
);

// 👇 define ResultsDisplay properly
const ResultsDisplay: React.FC<{
  results: SearchResults;
  isLoading: boolean;
  error: any;
}> = ({ results }) => (
  <div>
    <Typography variant="subtitle2" sx={{ mb: 1 }}>
      {results.summary.profiles_found} profile(s) • sources tried:{" "}
      {results.summary.total_sources_attempted}
    </Typography>
    <Divider sx={{ mb: 2 }} />
    {results.profiles.length > 0 ? (
      results.profiles.map((p) => <ProfileCard key={p.id} p={p} />)
    ) : (
      <Typography>No profiles found.</Typography>
    )}
  </div>
);

// 👇 export as default
export default ResultsDisplay;
