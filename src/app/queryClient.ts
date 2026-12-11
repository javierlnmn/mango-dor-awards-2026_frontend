import { QueryClient } from '@tanstack/react-query';

import { ApiError } from '@/lib/api/ApiClient';

const MAX_QUERY_RETRIES = 3;

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: (failureCount, error) => {
        const isClientError = error instanceof ApiError && error.status < 500;
        return !isClientError && failureCount < MAX_QUERY_RETRIES;
      },
    },
  },
});
