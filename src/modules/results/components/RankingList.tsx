import { motion } from 'motion/react';
import { FaMedal, FaTrophy } from 'react-icons/fa';
import { FiChevronRight } from 'react-icons/fi';
import { Link } from 'react-router-dom';

import { cn } from '@/lib/cn';
import NomineeAvatar from '@/modules/voting/components/NomineeAvatar';
import { type RankedNominee } from '@/modules/voting/lib/rankNominees';

interface RankingListProps {
  ranking: RankedNominee[];
}

const PODIUM_PLACE_STYLES: Record<number, { rowClassName: string; iconClassName: string }> = {
  1: {
    rowClassName:
      'border-l-fuchsia-400 bg-fuchsia-400/10 shadow-[0_0_40px_-12px_rgba(232,121,249,0.7)]',
    iconClassName: 'text-fuchsia-300 drop-shadow-[0_0_12px_rgba(232,121,249,0.8)]',
  },
  2: {
    rowClassName: 'border-l-cyan-300 bg-cyan-300/5',
    iconClassName: 'text-cyan-200',
  },
  3: {
    rowClassName: 'border-l-violet-400 bg-violet-400/5',
    iconClassName: 'text-violet-300',
  },
};

const formatVotes = (totalVotes: number) =>
  `${totalVotes} ${totalVotes === 1 ? 'voto' : 'votos'}`;

const RankingList = ({ ranking }: RankingListProps) => (
  <ol className="space-y-3">
    {ranking.map((rankedNominee, rankIndex) => {
      const podiumPlaceStyle =
        rankedNominee.totalPoints > 0
          ? PODIUM_PLACE_STYLES[rankedNominee.place]
          : undefined;
      const PlaceIcon = rankedNominee.place === 1 ? FaTrophy : FaMedal;

      return (
        <motion.li
          key={rankedNominee.nominee.id}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: rankIndex * 0.06, ease: 'easeOut' }}
          className={cn(
            'glass flex items-center gap-3 rounded-xl border-0 border-l-2 md:gap-4',
            podiumPlaceStyle
              ? cn('p-4 md:p-5', podiumPlaceStyle.rowClassName)
              : 'border-l-transparent p-3'
          )}
        >
          <span className="flex w-8 shrink-0 flex-col items-center md:w-10">
            {podiumPlaceStyle ? (
              <PlaceIcon
                className={cn('text-2xl md:text-3xl', podiumPlaceStyle.iconClassName)}
              />
            ) : (
              <span className="font-mono-retro text-[11px] text-white/35">
                {String(rankedNominee.place).padStart(2, '0')}
              </span>
            )}
          </span>
          <NomineeAvatar
            nominee={rankedNominee.nominee}
            className={podiumPlaceStyle ? 'h-16 w-16 md:h-20 md:w-20' : 'h-12 w-12'}
          />
          <Link
            to={`/results?tab=nominees&nominee=${rankedNominee.nominee.id}`}
            aria-label={`Ver detalles de ${rankedNominee.nominee.name}`}
            className="group flex min-w-0 flex-1 items-center gap-2"
          >
          <div className="min-w-0 flex-1">
            {podiumPlaceStyle && (
              <p className="font-mono-retro text-[10px] uppercase tracking-[0.25em] text-white/50">
                {rankedNominee.place}º puesto
              </p>
            )}
            <p
              className={cn(
                'font-display truncate uppercase leading-tight',
                rankedNominee.place === 1 && podiumPlaceStyle
                  ? 'holo-text text-2xl md:text-4xl'
                  : podiumPlaceStyle
                    ? 'text-xl text-white md:text-2xl'
                    : 'text-lg text-white/80'
              )}
            >
              {rankedNominee.nominee.name}
            </p>
          </div>
          <FiChevronRight className="shrink-0 text-white/30 transition duration-200 group-hover:translate-x-1 group-hover:text-cyan-200" />
          </Link>
          <div className="flex shrink-0 flex-col items-end">
            <span
              className={cn(
                'font-brutal font-black leading-none text-white',
                podiumPlaceStyle ? 'text-3xl md:text-4xl' : 'text-xl'
              )}
            >
              {rankedNominee.totalPoints}
              <span className="font-mono-retro ml-1 text-[10px] font-normal uppercase text-white/40">
                pts
              </span>
            </span>
            <span className="font-mono-retro mt-1 text-[10px] uppercase tracking-[0.15em] text-white/40">
              {formatVotes(rankedNominee.totalVotes)}
            </span>
          </div>
        </motion.li>
      );
    })}
  </ol>
);

export default RankingList;
