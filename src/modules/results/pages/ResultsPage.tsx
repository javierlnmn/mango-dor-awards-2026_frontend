import { AnimatePresence, motion } from 'motion/react';
import { FiAward, FiUsers } from 'react-icons/fi';
import { useSearchParams } from 'react-router-dom';

import { cn } from '@/lib/cn';
import CategoryResultsCard from '@/modules/results/components/CategoryResultsCard';
import NomineeDirectory from '@/modules/results/components/NomineeDirectory';
import ResultsGate from '@/modules/results/components/ResultsGate';
import SectionHeading from '@/ui/SectionHeading';

type ResultsTab = 'categories' | 'nominees';

const RESULTS_TABS = [
  { value: 'categories', label: 'Categorías', icon: FiAward },
  { value: 'nominees', label: 'Nominados', icon: FiUsers },
] as const;

const ResultsPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTab: ResultsTab =
    searchParams.get('tab') === 'nominees' ? 'nominees' : 'categories';
  const focusedNomineeParam = searchParams.get('nominee');
  const focusedNomineeId = focusedNomineeParam
    ? Number(focusedNomineeParam)
    : null;

  const selectTab = (tab: ResultsTab) =>
    setSearchParams(tab === 'categories' ? {} : { tab }, { replace: true });

  return (
    <div className="mx-auto max-w-6xl px-4 pb-16 md:px-12">
      <ResultsGate>
        {results => (
          <div className="pt-20 md:pt-12">
            <SectionHeading label="Palmarés · 2026" title="Resultados de la gala" />

            <div
              role="tablist"
              className="glass mt-8 inline-flex gap-1 rounded-xl border-0 p-1"
            >
              {RESULTS_TABS.map(tab => {
                const isActive = tab.value === activeTab;
                return (
                  <button
                    key={tab.value}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => selectTab(tab.value)}
                    className={cn(
                      'font-mono-retro flex min-h-11 items-center gap-2 rounded-lg px-4 text-xs uppercase tracking-widest transition-colors duration-300',
                      isActive
                        ? 'bg-cyan-400/10 text-cyan-200 shadow-[inset_0_0_0_1px_rgba(34,211,238,0.4)]'
                        : 'text-white/45 hover:text-white'
                    )}
                  >
                    <tab.icon />
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="mt-10"
              >
                {activeTab === 'categories' ? (
                  <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                    {results.categories.map(category => (
                      <CategoryResultsCard key={category.id} category={category} />
                    ))}
                  </div>
                ) : (
                  <NomineeDirectory
                    results={results}
                    focusedNomineeId={focusedNomineeId}
                  />
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        )}
      </ResultsGate>
    </div>
  );
};

export default ResultsPage;
