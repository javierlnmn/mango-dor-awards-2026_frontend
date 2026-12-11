import { FiRadio } from 'react-icons/fi';

import { type VotingCategory } from '@/modules/voting/api/VotingApi';
import { VOTING_STATUS_DISPLAY } from '@/modules/voting/config/votingStatusDisplay';

interface AdminControlBarProps {
  liveCategory: VotingCategory | null;
  upcomingCategory: VotingCategory | null;
  isMovingCategory: boolean;
  onMoveCategoryForward: (category: VotingCategory) => void;
}

const AdminControlBar = ({
  liveCategory,
  upcomingCategory,
  isMovingCategory,
  onMoveCategoryForward,
}: AdminControlBarProps) => {
  const isLiveCategoryRunning =
    liveCategory && liveCategory.voting_status !== 'revealed';
  const targetCategory = isLiveCategoryRunning ? liveCategory : upcomingCategory;
  const actionLabel = targetCategory
    ? VOTING_STATUS_DISPLAY[targetCategory.voting_status].adminActionLabel
    : null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-30 px-4 pb-[max(1rem,env(safe-area-inset-bottom))] md:left-64 md:px-12">
      <div className="glass mx-auto flex max-w-5xl items-center gap-3 rounded-xl border border-fuchsia-400/30 p-3 shadow-[0_0_40px_-16px_rgba(232,121,249,0.7)]">
        <FiRadio className="shrink-0 text-xl text-fuchsia-300" />
        <div className="min-w-0 flex-1">
          <p className="font-mono-retro text-[10px] uppercase tracking-[0.25em] text-fuchsia-200/70">
            Control de realización
          </p>
          <p className="truncate text-sm text-white/80">
            {targetCategory ? targetCategory.name : 'Todas las categorías emitidas'}
          </p>
        </div>
        {targetCategory && actionLabel && (
          <button
            type="button"
            disabled={isMovingCategory}
            onClick={() => onMoveCategoryForward(targetCategory)}
            className="font-mono-retro h-11 shrink-0 rounded-lg bg-fuchsia-400 px-4 text-[11px] font-bold uppercase tracking-[0.15em] text-ink transition duration-200 hover:bg-fuchsia-300 active:scale-95 disabled:opacity-50"
          >
            {actionLabel}
          </button>
        )}
      </div>
    </div>
  );
};

export default AdminControlBar;
