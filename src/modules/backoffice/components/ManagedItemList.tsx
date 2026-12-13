import { cn } from '@/lib/cn';

export interface ManagedItem {
  id: number;
  title: string;
  subtitle: string;
}

interface ManagedItemListProps {
  items: ManagedItem[];
  selectedId: number | null;
  createLabel: string;
  onSelect: (itemId: number | null) => void;
}

const ManagedItemList = ({
  items,
  selectedId,
  createLabel,
  onSelect,
}: ManagedItemListProps) => (
  <div className="space-y-2">
    <button
      type="button"
      onClick={() => onSelect(null)}
      className={cn(
        'font-mono-retro h-11 w-full rounded-lg border border-dashed px-4 text-left text-[11px] uppercase tracking-[0.2em] transition-colors',
        selectedId === null
          ? 'border-cyan-300/70 text-cyan-100'
          : 'border-white/20 text-white/50 hover:text-white'
      )}
    >
      + {createLabel}
    </button>
    <ul className="space-y-1">
      {items.map(item => (
        <li key={item.id}>
          <button
            type="button"
            onClick={() => onSelect(item.id)}
            className={cn(
              'w-full rounded-lg border-l-2 px-4 py-3 text-left transition-colors',
              item.id === selectedId
                ? 'border-l-cyan-300 bg-cyan-400/10'
                : 'border-l-transparent hover:bg-white/5'
            )}
          >
            <span className="block truncate text-sm text-white">
              {item.title}
            </span>
            <span className="font-mono-retro block text-[10px] uppercase tracking-[0.2em] text-white/40">
              {item.subtitle}
            </span>
          </button>
        </li>
      ))}
    </ul>
  </div>
);

export default ManagedItemList;
