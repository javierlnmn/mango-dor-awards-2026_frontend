import { apiClient } from '@/lib/api/ApiClient';

export type VotingStatus = 'locked' | 'open' | 'closed' | 'revealed';
export type NomineeType = 'person' | 'moment' | 'image';
export type PointValue = 4 | 2 | 1;

export interface LiveVoting {
  voting_unlock_datetime: string | null;
  is_voting_unlocked: boolean;
  live_category_id: number | null;
  is_gala_finished: boolean;
  category_count: number;
}

export interface PersonDetails {
  age: number | null;
  gender: string;
  nationalities: string;
  education: string;
  experience: string;
  skills: string;
  languages: string;
  linkedin_profile: string;
}

export interface MomentDetails {
  happened_on: string | null;
  people: { id: number; name: string }[];
}

export interface ImageDetails {
  people: { id: number; name: string }[];
}

export interface Nominee {
  id: number;
  type: NomineeType;
  name: string;
  description: string | null;
  image: string | null;
  thumbnail: string | null;
  details: PersonDetails | MomentDetails | ImageDetails | null;
}

export interface VotingCategory {
  id: number;
  code: string;
  name: string;
  slug: string;
  description: string | null;
  image: string | null;
  thumbnail: string | null;
  nominee_type: NomineeType;
  voting_status: VotingStatus;
  display_order: number;
  nominees: Nominee[];
}

export interface BallotPick {
  nominee: number;
  points: PointValue;
}

export interface TallyEntry {
  nominee: number | null;
  total_points: number;
  total_votes: number;
}

export interface CategoryBoard {
  voting_status: VotingStatus;
  voter_count: number;
  tally: TallyEntry[];
  user_votes: BallotPick[];
}

const VOTING_STATUS_ACTION_PATHS: Partial<Record<VotingStatus, string>> = {
  locked: 'open',
  open: 'close',
  closed: 'reveal',
};

export class VotingApi {
  fetchLiveVoting() {
    return apiClient.get<LiveVoting>('/voting/live/');
  }

  fetchCategories() {
    return apiClient.get<VotingCategory[]>('/categories/categories/');
  }

  fetchBoard(categoryId: number) {
    return apiClient.get<CategoryBoard>(
      `/voting/categories/${categoryId}/board/`
    );
  }

  replaceBallot(categoryId: number, picks: BallotPick[]) {
    return apiClient.put<CategoryBoard>(
      `/voting/categories/${categoryId}/ballot/`,
      picks
    );
  }

  moveCategoryForward(category: VotingCategory) {
    const actionPath = VOTING_STATUS_ACTION_PATHS[category.voting_status];
    if (!actionPath) {
      throw new Error(`Category ${category.id} cannot move forward.`);
    }
    return apiClient.post<CategoryBoard>(
      `/voting/categories/${category.id}/${actionPath}/`
    );
  }
}

export const votingApi = new VotingApi();
