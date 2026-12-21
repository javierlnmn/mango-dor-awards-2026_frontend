import { type ReactNode } from 'react';

import { cn } from '@/lib/cn';
import { useMediaQuery } from '@/lib/useMediaQuery';

const TWO_COLUMNS_MEDIA_QUERY = '(min-width: 1280px)';

interface MasonryColumnsProps {
  items: ReactNode[];
  className?: string;
}

const MasonryColumns = ({ items, className }: MasonryColumnsProps) => {
  const isShowingTwoColumns = useMediaQuery(TWO_COLUMNS_MEDIA_QUERY);
  const columnCount = isShowingTwoColumns ? 2 : 1;
  const columns = Array.from({ length: columnCount }, (_, columnIndex) =>
    items.filter((_, itemIndex) => itemIndex % columnCount === columnIndex)
  );

  return (
    <div className={cn('flex items-start gap-4', className)}>
      {columns.map((columnItems, columnIndex) => (
        <div key={columnIndex} className="flex min-w-0 flex-1 flex-col gap-4">
          {columnItems}
        </div>
      ))}
    </div>
  );
};

export default MasonryColumns;
