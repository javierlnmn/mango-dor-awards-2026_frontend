import { type ReactNode } from 'react';

import { cn } from '@/lib/cn';
import ManagementPanelHeader from '@/modules/backoffice/components/ManagementPanelHeader';

export interface ManagedItem {
  id: number;
  title: string;
  subtitle: string;
}

interface ManagedItemListProps {
  title: string;
  filters?: ReactNode;
  emptyMessage: string;
  items: ManagedItem[];
  selectedId: number | null;
  createLabel: string;
  onSelect: (itemId: number | null) => void;
}

const ManagedItemList = ({
  title,
  filters,
  emptyMessage,
  items,
  selectedId,
  createLabel,
  onSelect,
}: ManagedItemListProps) => (
  <section className="space-y-3">
    <ManagementPanelHeader
      title={title}
      createLabel={createLabel}
      onCreate={() => onSelect(null)}
    />
    {filters}
    {items.length === 0 && (
      <p className="px-3 py-3 text-sm text-white/40">{emptyMessage}</p>
    )}
    <ul className="space-y-1">
      {items.map(item => (
        <li key={item.id}>
          <button
            type="button"
            onClick={() => onSelect(item.id)}
            className={cn(
              'w-full rounded-lg border-l-2 px-3 py-3 text-left transition-colors',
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
  </section>
);

export default ManagedItemList;
