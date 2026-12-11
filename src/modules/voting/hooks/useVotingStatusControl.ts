import { useMutation, useQueryClient } from '@tanstack/react-query';

import {
  type VotingCategory,
  votingApi,
} from '@/modules/voting/api/VotingApi';

export const useVotingStatusControl = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (category: VotingCategory) =>
      votingApi.moveCategoryForward(category),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['voting'] }),
  });
};
