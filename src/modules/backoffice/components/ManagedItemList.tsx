import { type ReactNode } from 'react';

import { cn } from '@/lib/cn';
import { useViewportFillHeight } from '@/lib/useViewportFillHeight';
import ManagementPanelHeader from '@/modules/backoffice/components/ManagementPanelHeader';
import { SkeletonList, SkeletonText } from '@/ui/Skeleton';

export interface ManagedItem {
  id: number;
  title: string;
  subtitle: string;
}

interface ManagedItemListProps {
  title: string;
  filters?: ReactNode;
  emptyMessage: string;
  isLoading: boolean;
  items: ManagedItem[];
  selectedId: number | null;
  createLabel: string;
  onSelect: (itemId: number | null) => void;
}

const MANAGED_ITEM_SKELETON = (
  <div className="rounded-lg border-l-2 border-l-white/5 px-3 py-3">
    <SkeletonText textClassName="text-sm" sampleText="Nombre del nominado" />
    <SkeletonText
      textClassName="font-mono-retro text-[10px] uppercase tracking-[0.2em]"
      sampleText="Persona"
    />
  </div>
);

const ManagedItemList = ({
  title,
  filters,
  emptyMessage,
  isLoading,
  items,
  selectedId,
  createLabel,
  onSelect,
}: ManagedItemListProps) => {
  const listBox = useViewportFillHeight<HTMLDivElement>();

  return (
  <section className="space-y-3">
    <ManagementPanelHeader
      title={title}
      createLabel={createLabel}
      onCreate={() => onSelect(null)}
    />
    {filters}
    <div
      ref={listBox.elementRef}
      style={{ maxHeight: listBox.maxHeight }}
      className="rounded-xl bg-black/25 p-2 shadow-[inset_0_2px_10px_rgba(0,0,0,0.55)] ring-1 ring-inset ring-white/5 lg:overflow-y-auto"
    >
    {isLoading && (
      <SkeletonList rowCount={6} row={MANAGED_ITEM_SKELETON} className="space-y-1" />
    )}
    {!isLoading && items.length === 0 && (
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
    </div>
  </section>
  );
};

export default ManagedItemList;
