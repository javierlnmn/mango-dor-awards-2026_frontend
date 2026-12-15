import { AnimatePresence, motion } from 'motion/react';
import { FiHelpCircle, FiChevronLeft, FiChevronRight, FiLock } from 'react-icons/fi';

import { cn } from '@/lib/cn';
import { type VotingCategory } from '@/modules/voting/api/VotingApi';
import CategoryMonitor from '@/modules/voting/components/CategoryMonitor';
import { VOTING_STATUS_DISPLAY } from '@/modules/voting/config/votingStatusDisplay';

interface CategoryHeaderProps {
  category: VotingCategory;
  position: number;
  previousCategory: VotingCategory | null;
  nextCategory: VotingCategory | null;
  onNavigate: (categoryId: number) => void;
  onOpenGuide: () => void;
}

const NAVIGATION_BUTTON_CLASS_NAME =
  'flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-xl text-cyan-100 transition duration-200 hover:bg-white/5 hover:text-white active:scale-95 disabled:cursor-not-allowed disabled:text-white/25 disabled:active:scale-100';

const CategoryHeader = ({
  category,
  position,
  previousCategory,
  nextCategory,
  onNavigate,
  onOpenGuide,
}: CategoryHeaderProps) => {
  const statusDisplay = VOTING_STATUS_DISPLAY[category.voting_status];

  return (
    <header className="relative pb-5 pt-[max(1rem,env(safe-area-inset-top))]">
      <button
        type="button"
        aria-label="Cómo funciona la gala"
        onClick={onOpenGuide}
        className="absolute right-0 top-[max(1rem,env(safe-area-inset-top))] flex h-11 w-11 items-center justify-center rounded-lg text-xl text-cyan-200/70 transition-colors hover:bg-white/5 hover:text-cyan-100"
      >
        <FiHelpCircle />
      </button>
      {category.thumbnail && (
        <div className="mb-4">
          <CategoryMonitor
            category={category}
            thumbnailUrl={category.thumbnail}
          />
        </div>
      )}
      <div className="font-mono-retro flex min-h-11 flex-wrap items-center justify-center gap-x-3 gap-y-2 px-12 text-[10px] uppercase tracking-[0.25em] md:px-0">
            <span className="text-white/40">
              Categoría {String(position).padStart(2, '0')}
            </span>
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={category.voting_status}
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.85 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className={cn(
              'flex items-center gap-2 rounded-sm border px-2 py-1',
              statusDisplay.chipClassName
            )}
          >
            {category.voting_status === 'open' && (
              <span className="animate-blink h-1.5 w-1.5 rounded-full bg-fuchsia-400" />
            )}
            {statusDisplay.label}
          </motion.span>
        </AnimatePresence>
      </div>

      <div className="mt-3 grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3">
        <button
            type="button"
            aria-label="Categoría anterior"
            disabled={!previousCategory}
            onClick={() => previousCategory && onNavigate(previousCategory.id)}
            className={NAVIGATION_BUTTON_CLASS_NAME}
          >
          <FiChevronLeft />
        </button>
        <h1 className="font-display line-clamp-2 text-center text-3xl uppercase leading-none text-white md:text-6xl">
          {category.name}
        </h1>
        <button
            type="button"
            aria-label={
              nextCategory
                ? 'Categoría siguiente'
                : 'La siguiente categoría aún no se ha abierto'
            }
            disabled={!nextCategory}
            onClick={() => nextCategory && onNavigate(nextCategory.id)}
            className={NAVIGATION_BUTTON_CLASS_NAME}
          >
          {nextCategory ? <FiChevronRight /> : <FiLock className="text-base" />}
        </button>
      </div>
    </header>
  );
};

export default CategoryHeader;
