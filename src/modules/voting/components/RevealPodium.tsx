import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { FaTrophy } from 'react-icons/fa';
import { FiSkipForward } from 'react-icons/fi';

import { cn } from '@/lib/cn';
import {
  type CategoryBoard,
  type Nominee,
} from '@/modules/voting/api/VotingApi';
import NomineeAvatar from '@/modules/voting/components/NomineeAvatar';

interface RevealPodiumProps {
  board: CategoryBoard;
  nominees: Nominee[];
  canSkipAnimation: boolean;
}

interface RankedNominee {
  nominee: Nominee;
  totalPoints: number;
  place: number;
}

const PODIUM_SIZE = 3;
const PODIUM_DISPLAY_ORDER = [1, 0, 2];
const STEP_HEIGHT_CLASS_NAMES: Record<number, string> = {
  1: 'h-40 md:h-56',
  2: 'h-28 md:h-40',
  3: 'h-20 md:h-28',
};
const STEP_RISE_DURATION_SECONDS = 2;
const NAME_REVEAL_DURATION_SECONDS = 0.4;
const PAUSE_AFTER_NAME_SECONDS = 1;
const STEP_REVEAL_CYCLE_SECONDS =
  STEP_RISE_DURATION_SECONDS +
  NAME_REVEAL_DURATION_SECONDS +
  PAUSE_AFTER_NAME_SECONDS;
const STEP_REVEAL_ORDER: Record<number, number> = { 3: 0, 2: 1, 1: 2 };
const RUNNERS_UP_DELAY_SECONDS =
  STEP_REVEAL_ORDER[1] * STEP_REVEAL_CYCLE_SECONDS +
  STEP_RISE_DURATION_SECONDS +
  NAME_REVEAL_DURATION_SECONDS;
const RUNNER_UP_REVEAL_DURATION_SECONDS = 0.4;
const RUNNER_UP_STAGGER_SECONDS = 0.08;

const rankNominees = (board: CategoryBoard, nominees: Nominee[]) =>
  board.tally.flatMap(entry => {
    const nominee = nominees.find(candidate => candidate.id === entry.nominee);
    if (!nominee) return [];
    const place =
      1 +
      board.tally.filter(other => other.total_points > entry.total_points)
        .length;
    return [{ nominee, totalPoints: entry.total_points, place }];
  });

interface PodiumStepProps {
  rankedNominee: RankedNominee;
  isAnimationSkipped: boolean;
}

const PodiumStep = ({ rankedNominee, isAnimationSkipped }: PodiumStepProps) => {
  const isWinner = rankedNominee.place === 1;
  const riseDelay =
    (STEP_REVEAL_ORDER[rankedNominee.place] ?? 0) * STEP_REVEAL_CYCLE_SECONDS;

  return (
    <div className="flex min-w-0 flex-col items-center justify-end">
      <motion.div
        initial={isAnimationSkipped ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: NAME_REVEAL_DURATION_SECONDS,
          delay: riseDelay + STEP_RISE_DURATION_SECONDS,
          ease: 'easeOut',
        }}
        className="flex w-full flex-col items-center px-1 pb-3 text-center"
      >
        {isWinner && (
          <FaTrophy className="mb-3 text-3xl text-fuchsia-300 drop-shadow-[0_0_20px_rgba(232,121,249,0.8)] md:text-4xl" />
        )}
        <NomineeAvatar
          nominee={rankedNominee.nominee}
          className={isWinner ? 'h-16 w-16 md:h-20 md:w-20' : 'h-12 w-12 md:h-16 md:w-16'}
        />
        <p
          className={cn(
            'font-display mt-2 line-clamp-2 w-full uppercase leading-tight',
            isWinner
              ? 'holo-text text-lg md:text-3xl'
              : 'text-sm text-white md:text-xl'
          )}
        >
          {rankedNominee.nominee.name}
        </p>
      </motion.div>
      <motion.div
        initial={isAnimationSkipped ? false : { scaleY: 0 }}
        animate={{ scaleY: 1 }}
        transition={{
          duration: STEP_RISE_DURATION_SECONDS,
          delay: riseDelay,
          ease: [0.16, 1, 0.3, 1],
        }}
        className={cn(
          'flex w-full origin-bottom flex-col items-center justify-center gap-1',
          STEP_HEIGHT_CLASS_NAMES[rankedNominee.place],
          isWinner
            ? 'bg-gradient-to-b from-fuchsia-400/70 to-fuchsia-400/10'
            : 'bg-gradient-to-b from-cyan-300/35 to-cyan-300/5'
        )}
      >
        <span className="font-brutal text-3xl font-black leading-none text-white md:text-5xl">
          {rankedNominee.place}
        </span>
        <span className="font-mono-retro text-[10px] uppercase tracking-[0.2em] text-white/70">
          {rankedNominee.totalPoints} pts
        </span>
      </motion.div>
    </div>
  );
};

const RevealPodium = ({
  board,
  nominees,
  canSkipAnimation,
}: RevealPodiumProps) => {
  const [isAnimationSkipped, setIsAnimationSkipped] = useState(false);
  const ranking = rankNominees(board, nominees);
  const hasVotes = (ranking[0]?.totalPoints ?? 0) > 0;
  const podium = ranking.slice(0, PODIUM_SIZE);
  const runnersUp = ranking.slice(PODIUM_SIZE);
  const [isAnimationFinished, setIsAnimationFinished] = useState(false);
  const animationDurationMs =
    (RUNNERS_UP_DELAY_SECONDS +
      runnersUp.length * RUNNER_UP_STAGGER_SECONDS +
      RUNNER_UP_REVEAL_DURATION_SECONDS) *
    1000;

  useEffect(() => {
    const timeoutId = setTimeout(
      () => setIsAnimationFinished(true),
      animationDurationMs
    );
    return () => clearTimeout(timeoutId);
  }, [animationDurationMs]);

  if (!hasVotes) {
    return (
      <p className="font-display py-16 text-center text-3xl uppercase text-white/70">
        Nadie votó en esta categoría
      </p>
    );
  }

  return (
    <div key={String(isAnimationSkipped)} className="relative">
      {canSkipAnimation && !isAnimationSkipped && !isAnimationFinished && (
        <button
          type="button"
          onClick={() => setIsAnimationSkipped(true)}
          className="font-mono-retro absolute right-0 top-0 z-10 flex min-h-11 items-center gap-2 rounded-lg px-3 text-[11px] uppercase tracking-[0.2em] text-cyan-200/70 transition-colors hover:bg-white/5 hover:text-cyan-100"
        >
          <FiSkipForward />
          Saltar animación
        </button>
      )}
      <div className="grid grid-cols-3 items-end gap-2 border-b border-cyan-300/30 md:gap-4">
        {PODIUM_DISPLAY_ORDER.map(rankIndex =>
          podium[rankIndex] ? (
            <PodiumStep
              key={podium[rankIndex].nominee.id}
              rankedNominee={podium[rankIndex]}
              isAnimationSkipped={isAnimationSkipped}
            />
          ) : (
            <div key={rankIndex} />
          )
        )}
      </div>

      {runnersUp.length > 0 && (
        <ol className="mt-6 space-y-2">
          {runnersUp.map((rankedNominee, runnerUpIndex) => (
            <motion.li
              key={rankedNominee.nominee.id}
              initial={isAnimationSkipped ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: RUNNER_UP_REVEAL_DURATION_SECONDS,
                delay:
                  RUNNERS_UP_DELAY_SECONDS +
                  runnerUpIndex * RUNNER_UP_STAGGER_SECONDS,
                ease: 'easeOut',
              }}
              className="glass flex items-center gap-3 rounded-lg border-0 p-3"
            >
              <span className="font-mono-retro w-6 text-center text-[11px] text-white/35">
                {String(rankedNominee.place).padStart(2, '0')}
              </span>
              <NomineeAvatar nominee={rankedNominee.nominee} className="h-12 w-12" />
              <p className="font-display min-w-0 flex-1 truncate text-lg uppercase text-white">
                {rankedNominee.nominee.name}
              </p>
              <p className="flex w-14 flex-col items-center">
                <span className="font-brutal text-xl font-black leading-none text-white">
                  {rankedNominee.totalPoints}
                </span>
                <span className="font-mono-retro text-[9px] uppercase text-white/40">
                  pts
                </span>
              </p>
            </motion.li>
          ))}
        </ol>
      )}
    </div>
  );
};

export default RevealPodium;
