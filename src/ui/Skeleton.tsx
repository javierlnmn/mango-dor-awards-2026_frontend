import { type ReactNode } from 'react';

import { cn } from '@/lib/cn';

interface SkeletonBarProps {
  className: string;
}

export const SkeletonBar = ({ className }: SkeletonBarProps) => (
  <span className={cn('skeleton-sweep block rounded', className)} />
);

interface SkeletonTextProps {
  textClassName: string;
  sampleText: string;
}

export const SkeletonText = ({ textClassName, sampleText }: SkeletonTextProps) => (
  <span aria-hidden="true" className={cn('block select-none', textClassName)}>
    <span className="skeleton-sweep rounded text-transparent [box-decoration-break:clone]">
      {sampleText}
    </span>
  </span>
);

interface SkeletonListProps {
  rowCount: number;
  row: ReactNode;
  className?: string;
}

export const SkeletonList = ({ rowCount, row, className }: SkeletonListProps) => (
  <ul aria-busy="true" aria-label="Cargando" className={className}>
    {Array.from({ length: rowCount }, (_, rowIndex) => (
      <li key={rowIndex}>{row}</li>
    ))}
  </ul>
);
