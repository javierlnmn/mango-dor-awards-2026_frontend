import { apiClient } from '@/lib/api/ApiClient';

export interface LiveVoting {
  voting_unlock_datetime: string | null;
  is_voting_unlocked: boolean;
  live_category_id: number | null;
}

export class VotingApi {
  fetchLiveVoting() {
    return apiClient.get<LiveVoting>('/voting/live/');
  }
}

export const votingApi = new VotingApi();
