import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import {
  type BallotPick,
  type CategoryBoard,
  type VotingStatus,
  votingApi,
} from '@/modules/voting/api/VotingApi';
import { LIVE_POLLING_INTERVAL_MS } from '@/modules/voting/config/polling';

const CHANGING_VOTING_STATUSES: VotingStatus[] = ['open', 'closed'];

const getBoardQueryKey = (categoryId: number | null) => [
  'voting',
  'board',
  categoryId,
];

export const useCategoryBoard = (categoryId: number | null) => {
  const queryClient = useQueryClient();
  const boardQueryKey = getBoardQueryKey(categoryId);

  const boardQuery = useQuery({
    queryKey: boardQueryKey,
    queryFn: () => votingApi.fetchBoard(categoryId as number),
    enabled: categoryId !== null,
    refetchInterval: query =>
      query.state.data &&
      CHANGING_VOTING_STATUSES.includes(query.state.data.voting_status)
        ? LIVE_POLLING_INTERVAL_MS
        : false,
  });

  const ballotMutation = useMutation({
    mutationFn: (picks: BallotPick[]) =>
      votingApi.replaceBallot(categoryId as number, picks),
    onMutate: async picks => {
      await queryClient.cancelQueries({ queryKey: boardQueryKey });
      const previousBoard =
        queryClient.getQueryData<CategoryBoard>(boardQueryKey);
      if (previousBoard) {
        queryClient.setQueryData(boardQueryKey, {
          ...previousBoard,
          user_votes: picks,
        });
      }
      return { previousBoard };
    },
    onError: (_error, _picks, context) =>
      queryClient.setQueryData(boardQueryKey, context?.previousBoard),
    onSuccess: board => queryClient.setQueryData(boardQueryKey, board),
  });

  return { boardQuery, ballotMutation };
};
