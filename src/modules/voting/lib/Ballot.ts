import {
  type BallotPick,
  type PointValue,
} from '@/modules/voting/api/VotingApi';

export const POINT_VALUES: PointValue[] = [4, 2, 1];

export class Ballot {
  readonly picks: BallotPick[];

  constructor(picks: BallotPick[]) {
    this.picks = picks;
  }

  pointsFor(nomineeId: number) {
    return this.picks.find(pick => pick.nominee === nomineeId)?.points ?? null;
  }

  toggle(nomineeId: number, points: PointValue) {
    const otherPicks = this.picks.filter(
      pick => pick.nominee !== nomineeId && pick.points !== points
    );
    if (this.pointsFor(nomineeId) === points) {
      return new Ballot(this.picks.filter(pick => pick.nominee !== nomineeId));
    }
    return new Ballot([...otherPicks, { nominee: nomineeId, points }]);
  }
}
