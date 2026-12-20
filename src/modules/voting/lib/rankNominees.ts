import { type Nominee, type TallyEntry } from '@/modules/voting/api/VotingApi';

export interface RankedNominee {
  nominee: Nominee;
  totalPoints: number;
  totalVotes: number;
  place: number;
}

export const rankNominees = (
  tally: TallyEntry[],
  nominees: Nominee[]
): RankedNominee[] =>
  tally.flatMap(entry => {
    const nominee = nominees.find(candidate => candidate.id === entry.nominee);
    if (!nominee) return [];
    const place =
      1 + tally.filter(other => other.total_points > entry.total_points).length;
    return [
      {
        nominee,
        totalPoints: entry.total_points,
        totalVotes: entry.total_votes,
        place,
      },
    ];
  });
