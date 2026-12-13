import { AnimatePresence, motion } from 'motion/react';

import { palette } from '@/lib/theme';
import { type CategoryBoard } from '@/modules/voting/api/VotingApi';

interface LiveTallyProps {
  board: CategoryBoard;
}

const getRankColor = (rankIndex: number, rankCount: number) => {
  const cyanShare = rankCount > 1 ? (rankIndex / (rankCount - 1)) * 100 : 0;
  return `color-mix(in oklab, ${palette.fuchsia}, ${palette.cyan} ${cyanShare}%)`;
};

const LiveTally = ({ board }: LiveTallyProps) => {
  const highestPoints = Math.max(
    ...board.tally.map(entry => entry.total_points),
    0
  );
  const isVotingOpen = board.voting_status === 'open';

  return (
    <section className="holo-border relative overflow-hidden rounded-xl bg-ink/75 p-5 backdrop-blur-2xl">
      <div className="flex items-end justify-between gap-4">
        <p className="font-mono-retro flex items-center gap-2 text-[10px] uppercase tracking-[0.25em] text-cyan-300/80">
          {isVotingOpen && (
            <span className="animate-blink h-1.5 w-1.5 rounded-full bg-fuchsia-400" />
          )}
          Señal en directo
        </p>
        <p className="text-right">
          <span className="font-brutal glow-cyan block text-3xl font-black leading-none text-cyan-100">
            {board.voter_count}
          </span>
          <span className="font-mono-retro text-[10px] uppercase tracking-[0.2em] text-white/40">
            {board.voter_count === 1 ? 'votante' : 'votantes'}
          </span>
        </p>
      </div>

      {highestPoints === 0 ? (
        <p className="mt-6 text-sm leading-relaxed text-white/50">
          Todavía no hay votos. La señal empezará a moverse en cuanto llegue el
          primero.
        </p>
      ) : (
        <ol className="mt-6 space-y-3">
          {board.tally.map((entry, rankIndex) => (
            <li
              key={rankIndex}
              className="grid grid-cols-[2rem_1fr_2.5rem] items-center gap-3"
            >
              <span className="font-mono-retro text-[11px] text-white/35">
                {String(rankIndex + 1).padStart(2, '0')}
              </span>
              <div className="relative h-4 overflow-hidden">
                <motion.div
                  initial={false}
                  animate={{ scaleX: entry.total_points / highestPoints }}
                  transition={{ type: 'spring', stiffness: 120, damping: 20 }}
                  style={{
                    backgroundColor: getRankColor(rankIndex, board.tally.length),
                  }}
                  className="absolute inset-0 origin-left"
                />
              </div>
              <span className="font-brutal text-right text-sm font-black text-white">
                {entry.total_points}
              </span>
            </li>
          ))}
        </ol>
      )}

      <p className="font-mono-retro mt-5 text-[10px] uppercase tracking-[0.2em] text-white/30">
        Los nombres se desvelan en la revelación
      </p>

      <AnimatePresence>
      {board.voting_status === 'closed' && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-ink/70 text-center backdrop-blur-[2px]"
        >
          <p className="font-display animate-flicker text-2xl uppercase text-cyan-100">
            Votación cerrada
          </p>
          <p className="font-mono-retro text-[10px] uppercase tracking-[0.25em] text-white/50">
            Esperando la revelación
          </p>
        </motion.div>
      )}
      </AnimatePresence>
    </section>
  );
};

export default LiveTally;
