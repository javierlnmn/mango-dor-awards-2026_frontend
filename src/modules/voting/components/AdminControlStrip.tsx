import { cn } from '@/lib/cn';
import {
  type VotingCategory,
  type VotingStatus,
} from '@/modules/voting/api/VotingApi';
import { VOTING_STATUS_DISPLAY } from '@/modules/voting/config/votingStatusDisplay';

interface AdminControlStripProps {
  liveCategory: VotingCategory | null;
  upcomingCategory: VotingCategory | null;
  isMovingCategory: boolean;
  onMoveCategoryForward: (category: VotingCategory) => void;
}

const TIMELINE_STEPS: { status: VotingStatus; label: string }[] = [
  { status: 'open', label: 'Abierta' },
  { status: 'closed', label: 'Cerrada' },
  { status: 'revealed', label: 'Revelada' },
];

const AdminControlStrip = ({
  liveCategory,
  upcomingCategory,
  isMovingCategory,
  onMoveCategoryForward,
}: AdminControlStripProps) => {
  const isLiveCategoryRunning =
    liveCategory !== null && liveCategory.voting_status !== 'revealed';
  const targetCategory = isLiveCategoryRunning ? liveCategory : upcomingCategory;
  const actionLabel = isLiveCategoryRunning
    ? VOTING_STATUS_DISPLAY[liveCategory.voting_status].adminActionLabel
    : liveCategory
      ? `Abrir siguiente: ${upcomingCategory?.name}`
      : `Abrir primera: ${upcomingCategory?.name}`;
  const currentStepIndex = TIMELINE_STEPS.findIndex(
    step => step.status === liveCategory?.voting_status
  );

  return (
    <div className="glass mx-auto mt-4 flex max-w-3xl flex-col items-center gap-3 rounded-xl border border-fuchsia-400/30 p-3 sm:flex-row sm:justify-between">
      {liveCategory ? (
        <ol className="font-mono-retro flex items-center gap-2 text-[10px] uppercase tracking-[0.2em]">
          {TIMELINE_STEPS.map((step, stepIndex) => (
            <li key={step.status} className="flex items-center gap-2">
              {stepIndex > 0 && (
                <span
                  className={cn(
                    'h-px w-4',
                    stepIndex <= currentStepIndex ? 'bg-fuchsia-300' : 'bg-white/20'
                  )}
                />
              )}
              <span
                className={cn(
                  'flex items-center gap-1.5',
                  stepIndex <= currentStepIndex ? 'text-fuchsia-200' : 'text-white/35'
                )}
              >
                <span
                  className={cn(
                    'h-1.5 w-1.5 rounded-full',
                    stepIndex === currentStepIndex && 'animate-blink',
                    stepIndex <= currentStepIndex ? 'bg-fuchsia-400' : 'bg-white/25'
                  )}
                />
                {step.label}
              </span>
            </li>
          ))}
        </ol>
      ) : (
        <p className="font-mono-retro text-[10px] uppercase tracking-[0.2em] text-fuchsia-200/70">
          Control de realización
        </p>
      )}

      {targetCategory ? (
        <button
          type="button"
          disabled={isMovingCategory}
          onClick={() => onMoveCategoryForward(targetCategory)}
          className="font-mono-retro h-11 max-w-full truncate rounded-lg bg-fuchsia-400 px-4 text-[11px] font-bold uppercase tracking-[0.15em] text-ink transition duration-200 hover:bg-fuchsia-300 active:scale-95 disabled:opacity-50"
        >
          {actionLabel}
        </button>
      ) : (
        <p className="font-mono-retro text-[11px] uppercase tracking-[0.2em] text-white/50">
          Gala terminada
        </p>
      )}
    </div>
  );
};

export default AdminControlStrip;
