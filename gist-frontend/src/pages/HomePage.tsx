import React from "react";
import { Container, Box } from "@mui/material";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import SearchForm from "../components/SearchForm";
import ResultsDisplay from "../components/ResultsDisplay";
import { useRecoilValue } from "recoil";
// ✅ Correct (in SearchForm.tsx, HomePage.tsx, ResultsDisplay.tsx, etc.)
import { searchResultsState, searchTermState } from "../state/atoms";


const queryClient = new QueryClient();

const HomePage: React.FC = () => {
  const results = useRecoilValue(searchResultsState);

  return (
    <QueryClientProvider client={queryClient}>
      <Container maxWidth="md" sx={{ py: 4 }}>
        <SearchForm />
        <Box mt={4}>
          {results && <ResultsDisplay results={results} isLoading={false} error={null} />}
        </Box>
      </Container>
    </QueryClientProvider>
  );
};

export default HomePage;
