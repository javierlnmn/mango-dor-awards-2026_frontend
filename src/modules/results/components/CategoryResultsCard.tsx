import { FaTrophy } from 'react-icons/fa';
import { FiArrowRight } from 'react-icons/fi';
import { Link } from 'react-router-dom';

import { type CategoryResults } from '@/modules/results/api/ResultsApi';
import CrtScreen from '@/modules/voting/components/CrtScreen';
import { rankNominees } from '@/modules/voting/lib/rankNominees';

interface CategoryResultsCardProps {
  category: CategoryResults;
}

const CategoryResultsCard = ({ category }: CategoryResultsCardProps) => {
  const winners = rankNominees(category.tally, category.nominees).filter(
    rankedNominee => rankedNominee.place === 1 && rankedNominee.totalPoints > 0
  );

  return (
    <Link
      to={`/results/${category.slug}`}
      className="glass holo-border group flex h-full flex-col rounded-xl p-4 transition duration-300 hover:-translate-y-1"
    >
      {category.thumbnail ? (
        <CrtScreen imageUrl={category.thumbnail} className="w-full" />
      ) : (
        <div className="relative flex aspect-[4/3] items-center justify-center overflow-hidden rounded-[1.1rem] border border-cyan-300/30 bg-[radial-gradient(circle_at_30%_20%,rgba(139,92,246,0.35),rgba(5,2,12,0.9)_70%)]">
          <span className="text-stroke-cyan font-brutal text-6xl font-black uppercase">
            {category.code}
          </span>
          <div className="crt-scanlines pointer-events-none absolute inset-0 opacity-40" />
        </div>
      )}

      <p className="font-mono-retro mt-4 text-[10px] uppercase tracking-[0.3em] text-cyan-300/70">
        {category.code} · {category.nominees.length} nominados
      </p>
      <h3 className="font-display mt-1 text-2xl uppercase leading-tight text-white">
        {category.name}
      </h3>

      <div className="mt-auto flex items-end justify-between gap-3 pt-5">
        {winners.length > 0 ? (
          <p className="flex min-w-0 items-center gap-2 text-sm text-fuchsia-200">
            <FaTrophy className="shrink-0 text-fuchsia-300" />
            <span className="truncate">
              {winners.map(winner => winner.nominee.name).join(' · ')}
            </span>
          </p>
        ) : (
          <p className="text-sm text-white/40">Sin votos</p>
        )}
        <FiArrowRight className="shrink-0 text-cyan-200 transition-transform duration-300 group-hover:translate-x-1" />
      </div>
    </Link>
  );
};

export default CategoryResultsCard;
