import { useQuery } from '@tanstack/react-query';

import { LIVE_POLLING_INTERVAL_MS } from '@/modules/voting/config/polling';
import { votingApi } from '@/modules/voting/api/VotingApi';

export const useLiveVoting = () =>
  useQuery({
    queryKey: ['voting', 'live'],
    queryFn: () => votingApi.fetchLiveVoting(),
    refetchInterval: query =>
      query.state.data?.is_gala_finished ? false : LIVE_POLLING_INTERVAL_MS,
  });
