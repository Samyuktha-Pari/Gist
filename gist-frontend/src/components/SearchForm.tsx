import React from "react";
import {
  Box,
  TextField,
  Button,
  Paper,
  Typography,
  CircularProgress,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import { useRecoilState, useSetRecoilState } from "recoil";
import { useQuery } from "@tanstack/react-query";
import { searchResultsState, searchTermState } from "../state/atoms";
import type { SearchResults } from "../state/types";


const SearchForm: React.FC = () => {
  const [searchTerm, setSearchTerm] = useRecoilState(searchTermState);
  const setSearchResults = useSetRecoilState(searchResultsState);

  const fetchSearchResults = async (term: string): Promise<SearchResults> => {
    const res = await fetch(`/api/search?name=${encodeURIComponent(term)}`);
    const data = await res.json();
    if (!res.ok) throw new Error(data?.error || "Search failed");
    return data.data as SearchResults;
  };

  const { data, isFetching, isError, error, refetch } = useQuery<
    SearchResults,
    Error
  >({
    queryKey: ["searchProfiles", searchTerm],
    queryFn: () => fetchSearchResults(searchTerm),
    enabled: false,
  });

  React.useEffect(() => {
    if (data) setSearchResults(data);
  }, [data, setSearchResults]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchTerm.trim()) refetch();
  };

  return (
    <Paper elevation={3} sx={{ p: 3, borderRadius: 3 }}>
      <Typography variant="h4" align="center" gutterBottom>
        Gist – Profile Search
      </Typography>
      <Box
        component="form"
        onSubmit={handleSubmit}
        sx={{ display: "flex", gap: 2 }}
      >
        <TextField
          fullWidth
          placeholder="Search username..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <Button
          type="submit"
          variant="contained"
          startIcon={
            isFetching ? (
              <CircularProgress size={20} color="inherit" />
            ) : (
              <SearchIcon />
            )
          }
          disabled={!searchTerm.trim() || isFetching}
        >
          {isFetching ? "Searching..." : "Search"}
        </Button>
      </Box>
      {isError && (
        <Typography color="error" align="center" sx={{ mt: 2 }}>
          {error?.message}
        </Typography>
      )}
    </Paper>
  );
};

export default SearchForm;
