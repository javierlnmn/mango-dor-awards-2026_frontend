import { apiClient } from '@/lib/api/ApiClient';
import {
  type TallyEntry,
  type VotingCategory,
} from '@/modules/voting/api/VotingApi';

export interface CategoryResults extends VotingCategory {
  tally: TallyEntry[];
}

export class ResultsApi {
  fetchResults() {
    return apiClient.get<CategoryResults[]>('/voting/results/');
  }
}

export const resultsApi = new ResultsApi();
