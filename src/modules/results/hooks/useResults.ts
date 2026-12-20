import { useQuery } from '@tanstack/react-query';

import { resultsApi } from '@/modules/results/api/ResultsApi';

export const useResults = (isGalaFinished: boolean) =>
  useQuery({
    queryKey: ['results'],
    queryFn: () => resultsApi.fetchResults(),
    enabled: isGalaFinished,
  });
