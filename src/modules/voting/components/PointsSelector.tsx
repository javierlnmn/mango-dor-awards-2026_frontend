import { cn } from '@/lib/cn';
import { type PointValue } from '@/modules/voting/api/VotingApi';
import { POINT_VALUES } from '@/modules/voting/lib/Ballot';

interface PointsSelectorProps {
  nomineeName: string;
  givenPoints: PointValue | null;
  pointsGivenToOthers: PointValue[];
  isDisabled: boolean;
  onTogglePoints: (points: PointValue) => void;
}

const PointsSelector = ({
  nomineeName,
  givenPoints,
  pointsGivenToOthers,
  isDisabled,
  onTogglePoints,
}: PointsSelectorProps) => (
  <div className="mt-4 grid grid-cols-3 gap-2">
    {POINT_VALUES.map(points => {
      const isGivenHere = givenPoints === points;
      const isGivenToOther = pointsGivenToOthers.includes(points);
      return (
        <button
          key={points}
          type="button"
          aria-pressed={isGivenHere}
          aria-label={`Dar ${points} puntos a ${nomineeName}`}
          disabled={isDisabled}
          onClick={() => onTogglePoints(points)}
          className={cn(
            'flex h-12 items-baseline justify-center gap-1 rounded-lg transition duration-200 active:scale-95 disabled:cursor-not-allowed disabled:active:scale-100',
            isGivenHere && 'bg-cyan-300 text-ink',
            !isGivenHere &&
              isGivenToOther &&
              'bg-white/5 text-white/30 hover:text-fuchsia-200',
            !isGivenHere &&
              !isGivenToOther &&
              'bg-white/5 text-cyan-100 hover:bg-cyan-400/15',
            isDisabled && !isGivenHere && 'opacity-40'
          )}
        >
          <span className="font-brutal self-center text-xl font-black leading-none">
            {points}
          </span>
          <span className="font-mono-retro self-center text-[10px] uppercase tracking-widest">
            pts
          </span>
        </button>
      );
    })}
  </div>
);

export default PointsSelector;
