import { useQuery } from '@tanstack/react-query';

import { votingApi } from '@/modules/voting/api/VotingApi';

export const useVotingCategories = (liveCategoryId: number | null) =>
  useQuery({
    queryKey: ['voting', 'categories', liveCategoryId],
    queryFn: () => votingApi.fetchCategories(),
    placeholderData: previousCategories => previousCategories,
  });
