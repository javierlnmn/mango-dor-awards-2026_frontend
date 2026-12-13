import { cn } from '@/lib/cn';
import { type Nominee } from '@/modules/voting/api/VotingApi';

interface NomineeChecklistProps {
  nominees: Nominee[];
  selectedIds: number[];
  isDisabled?: boolean;
  onChange: (selectedIds: number[]) => void;
}

const NomineeChecklist = ({
  nominees,
  selectedIds,
  isDisabled = false,
  onChange,
}: NomineeChecklistProps) => {
  const toggleNominee = (nomineeId: number) =>
    onChange(
      selectedIds.includes(nomineeId)
        ? selectedIds.filter(selectedId => selectedId !== nomineeId)
        : [...selectedIds, nomineeId]
    );

  if (nominees.length === 0) {
    return (
      <p className="text-sm text-white/40">No hay nominados de este tipo.</p>
    );
  }

  return (
    <div className="flex flex-wrap gap-2">
      {nominees.map(nominee => {
        const isSelected = selectedIds.includes(nominee.id);
        return (
          <button
            key={nominee.id}
            type="button"
            aria-pressed={isSelected}
            disabled={isDisabled}
            onClick={() => toggleNominee(nominee.id)}
            className={cn(
              'rounded-lg px-3 py-2 text-sm transition-colors disabled:opacity-50',
              isSelected
                ? 'bg-cyan-300 text-ink'
                : 'bg-white/5 text-white/70 hover:bg-cyan-400/15'
            )}
          >
            {nominee.name}
          </button>
        );
      })}
    </div>
  );
};

export default NomineeChecklist;
