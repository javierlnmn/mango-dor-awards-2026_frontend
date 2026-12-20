import { FiArrowLeft, FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import { Link, useParams } from 'react-router-dom';

import RankingList from '@/modules/results/components/RankingList';
import ResultsGate from '@/modules/results/components/ResultsGate';
import CategoryMonitor from '@/modules/voting/components/CategoryMonitor';
import StandbyScreen from '@/modules/voting/components/StandbyScreen';
import { rankNominees } from '@/modules/voting/lib/rankNominees';

const CATEGORY_LINK_CLASS_NAME =
  'font-mono-retro flex min-h-11 min-w-0 items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-white/50 transition-colors hover:text-cyan-100';

const CategoryResultsPage = () => {
  const { categorySlug } = useParams();

  return (
    <div className="mx-auto max-w-4xl px-4 pb-16 md:px-12">
      <ResultsGate>
        {results => {
          const categoryIndex = results.findIndex(
            category => category.slug === categorySlug
          );
          if (categoryIndex === -1) {
            return (
              <StandbyScreen
                signalLabel="Sin señal"
                title="Categoría no encontrada"
                description="Esta categoría no existe. Vuelve a los resultados para ver todas."
              />
            );
          }
          const category = results[categoryIndex];
          const previousCategory = results[categoryIndex - 1];
          const nextCategory = results[categoryIndex + 1];

          return (
            <div key={category.id} className="pt-20 md:pt-12">
              <Link to="/results" className={CATEGORY_LINK_CLASS_NAME}>
                <FiArrowLeft />
                Todas las categorías
              </Link>

              <header className="mt-6 flex flex-col items-center gap-4 text-center">
                {category.thumbnail && (
                  <CategoryMonitor
                    category={category}
                    thumbnailUrl={category.thumbnail}
                  />
                )}
                <p className="font-mono-retro text-[11px] uppercase tracking-[0.3em] text-cyan-300/70">
                  Categoría {String(categoryIndex + 1).padStart(2, '0')} ·{' '}
                  {category.code}
                </p>
                <h1 className="font-display text-glitch text-4xl uppercase leading-none text-white md:text-6xl">
                  {category.name}
                </h1>
                {category.description && (
                  <p className="max-w-[60ch] text-base leading-relaxed text-white/60">
                    {category.description}
                  </p>
                )}
              </header>

              <div className="mt-10">
                <RankingList
                  ranking={rankNominees(category.tally, category.nominees)}
                />
              </div>

              <nav className="mt-10 flex justify-between gap-4 border-t border-white/10 pt-6">
                {previousCategory ? (
                  <Link
                    to={`/results/${previousCategory.slug}`}
                    className={CATEGORY_LINK_CLASS_NAME}
                  >
                    <FiChevronLeft className="shrink-0" />
                    <span className="truncate">{previousCategory.name}</span>
                  </Link>
                ) : (
                  <span />
                )}
                {nextCategory && (
                  <Link
                    to={`/results/${nextCategory.slug}`}
                    className={CATEGORY_LINK_CLASS_NAME}
                  >
                    <span className="truncate">{nextCategory.name}</span>
                    <FiChevronRight className="shrink-0" />
                  </Link>
                )}
              </nav>
            </div>
          );
        }}
      </ResultsGate>
    </div>
  );
};

export default CategoryResultsPage;
