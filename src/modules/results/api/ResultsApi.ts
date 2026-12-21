import { apiClient } from '@/lib/api/ApiClient';
import {
  type Nominee,
  type VotingCategory,
} from '@/modules/voting/api/VotingApi';

export interface CategorySummary {
  id: number;
  name: string;
  slug: string;
}

export type NomineeSummary = Pick<
  Nominee,
  'id' | 'type' | 'name' | 'image' | 'thumbnail'
>;

export interface RankingEntry {
  nominee: NomineeSummary;
  place: number;
  total_points: number;
  total_votes: number;
}

export interface CategoryResults extends Omit<VotingCategory, 'nominees'> {
  ranking: RankingEntry[];
}

export interface PodiumFinish {
  category: CategorySummary;
  place: number;
  via: Pick<Nominee, 'id' | 'type' | 'name'> | null;
}

export interface NomineeResults extends Nominee {
  categories: CategorySummary[];
  podium_finishes: PodiumFinish[];
}

export interface GalaResults {
  categories: CategoryResults[];
  nominees: NomineeResults[];
}

export class ResultsApi {
  fetchResults() {
    return apiClient.get<GalaResults>('/voting/results/');
  }
}

export const resultsApi = new ResultsApi();
