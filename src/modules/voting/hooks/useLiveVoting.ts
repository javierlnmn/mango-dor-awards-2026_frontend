import { useQuery } from '@tanstack/react-query';

import { votingApi } from '@/modules/voting/api/VotingApi';

export const useLiveVoting = () =>
  useQuery({
    queryKey: ['voting', 'live'],
    queryFn: () => votingApi.fetchLiveVoting(),
  });
