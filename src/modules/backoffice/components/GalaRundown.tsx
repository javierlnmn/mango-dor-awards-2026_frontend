import { type ReactNode } from 'react';
import { FiArrowDown, FiArrowUp } from 'react-icons/fi';

import { cn } from '@/lib/cn';
import ManagementPanelHeader from '@/modules/backoffice/components/ManagementPanelHeader';
import { type VotingCategory } from '@/modules/voting/api/VotingApi';
import { VOTING_STATUS_DISPLAY } from '@/modules/voting/config/votingStatusDisplay';

interface GalaRundownProps {
  categories: VotingCategory[];
  filters: ReactNode;
  isCategoryVisible: (category: VotingCategory) => boolean;
  selectedCategoryId: number | null;
  isReordering: boolean;
  onSelect: (categoryId: number | null) => void;
  onReorder: (categoryIds: number[]) => void;
}

const MOVE_BUTTON_CLASS_NAME =
  'flex h-9 w-9 items-center justify-center rounded-lg text-white/50 transition-colors hover:bg-white/5 hover:text-white disabled:opacity-20 disabled:hover:bg-transparent';

const GalaRundown = ({
  categories,
  filters,
  isCategoryVisible,
  selectedCategoryId,
  isReordering,
  onSelect,
  onReorder,
}: GalaRundownProps) => {
  const visibleCategories = categories.filter(isCategoryVisible);
  const isFiltering = visibleCategories.length < categories.length;

  const canSwap = (firstIndex: number, secondIndex: number) =>
    !isReordering &&
    !isFiltering &&
    categories[firstIndex]?.voting_status === 'locked' &&
    categories[secondIndex]?.voting_status === 'locked';

  const swap = (firstIndex: number, secondIndex: number) => {
    const categoryIds = categories.map(category => category.id);
    [categoryIds[firstIndex], categoryIds[secondIndex]] = [
      categoryIds[secondIndex],
      categoryIds[firstIndex],
    ];
    onReorder(categoryIds);
  };

  return (
    <section className="space-y-3">
      <ManagementPanelHeader
        title="Escaleta"
        createLabel="Nueva categoría"
        onCreate={() => onSelect(null)}
      />
      {filters}
      {visibleCategories.length === 0 && (
        <p className="px-3 py-3 text-sm text-white/40">
          Ninguna categoría coincide con la búsqueda.
        </p>
      )}

      <ol className="space-y-1">
        {categories.map((category, categoryIndex) =>
          !isCategoryVisible(category) ? null : (
          <li
            key={category.id}
            className={cn(
              'flex items-center gap-2 rounded-lg border-l-2 pr-2 transition-colors',
              category.id === selectedCategoryId
                ? 'border-l-cyan-300 bg-cyan-400/10'
                : 'border-l-transparent hover:bg-white/5'
            )}
          >
            <button
              type="button"
              onClick={() => onSelect(category.id)}
              className="flex min-w-0 flex-1 items-center gap-3 px-3 py-3 text-left"
            >
              <span className="font-brutal w-7 text-lg font-black text-white/30">
                {String(categoryIndex + 1).padStart(2, '0')}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm text-white">
                  {category.name}
                </span>
                <span className="font-mono-retro block text-[10px] uppercase tracking-[0.2em] text-white/40">
                  {category.code} · {category.nominees.length} nominados ·{' '}
                  {VOTING_STATUS_DISPLAY[category.voting_status].label}
                </span>
              </span>
            </button>
            <button
              type="button"
              aria-label={`Subir ${category.name}`}
              disabled={!canSwap(categoryIndex, categoryIndex - 1)}
              onClick={() => swap(categoryIndex, categoryIndex - 1)}
              className={MOVE_BUTTON_CLASS_NAME}
            >
              <FiArrowUp />
            </button>
            <button
              type="button"
              aria-label={`Bajar ${category.name}`}
              disabled={!canSwap(categoryIndex, categoryIndex + 1)}
              onClick={() => swap(categoryIndex, categoryIndex + 1)}
              className={MOVE_BUTTON_CLASS_NAME}
            >
              <FiArrowDown />
            </button>
          </li>
          )
        )}
      </ol>
    </section>
  );
};

export default GalaRundown;
