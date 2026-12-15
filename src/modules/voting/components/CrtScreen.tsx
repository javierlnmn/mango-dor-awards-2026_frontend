import { type ReactNode } from 'react';

import { cn } from '@/lib/cn';

interface CrtScreenProps {
  imageUrl: string;
  className?: string;
  children?: ReactNode;
}

const CrtScreen = ({ imageUrl, className, children }: CrtScreenProps) => (
  <div
    className={cn(
      'relative aspect-[4/3] overflow-hidden rounded-[1.1rem] border border-cyan-300/30 bg-ink shadow-[0_0_24px_-6px_rgba(34,211,238,0.6)]',
      className
    )}
  >
    <img src={imageUrl} alt="" className="h-full w-full object-cover" />
    <div className="crt-scanlines pointer-events-none absolute inset-0 opacity-60" />
    <div className="crt-vignette pointer-events-none absolute inset-0" />
    <div className="pointer-events-none absolute inset-0 rounded-[inherit] shadow-[inset_0_0_18px_rgba(0,0,0,0.8)]" />
    {children}
  </div>
);

export default CrtScreen;
