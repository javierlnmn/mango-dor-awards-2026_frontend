import { type MouseEvent, useRef } from 'react';
import { type IconType } from 'react-icons';
import { Link } from 'react-router-dom';

import { cn } from '@/lib/cn';

interface ChannelCardProps {
  index: number;
  icon: IconType;
  title: string;
  description: React.ReactNode;
  to: string;
  className?: string;
  hoverDirection?: 'up' | 'left' | 'right';
  raiseOnHover?: boolean;
}

const HOVER_TRANSLATE_CLASSES = {
  up: 'hover:-translate-y-1',
  left: 'hover:-translate-x-2',
  right: 'hover:translate-x-2',
};

const ChannelCard = ({
  index,
  icon: Icon,
  title,
  description,
  to,
  className,
  hoverDirection = 'up',
  raiseOnHover = true,
}: ChannelCardProps) => {
  const cardRef = useRef<HTMLAnchorElement>(null);

  const moveSpotlightToCursor = (event: MouseEvent<HTMLAnchorElement>) => {
    const card = cardRef.current;
    if (!card) return;
    const cardBounds = card.getBoundingClientRect();
    card.style.setProperty(
      '--spotlight-x',
      `${event.clientX - cardBounds.left}px`
    );
    card.style.setProperty(
      '--spotlight-y',
      `${event.clientY - cardBounds.top}px`
    );
  };

  return (
    <Link
      ref={cardRef}
      to={to}
      onMouseMove={moveSpotlightToCursor}
      className={cn(
        'group glass holo-border relative z-0 block overflow-hidden rounded-xl p-6 transition-transform duration-300',
        raiseOnHover && 'hover:z-10',
        HOVER_TRANSLATE_CLASSES[hoverDirection],
        className
      )}
    >
      <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 [background:radial-gradient(240px_circle_at_var(--spotlight-x,50%)_var(--spotlight-y,50%),rgba(34,211,238,0.14),transparent_70%)] group-hover:opacity-100" />
      <div className="pointer-events-none absolute inset-0 -translate-x-full skew-x-12 bg-gradient-to-r from-transparent via-white/10 to-transparent transition-transform duration-700 group-hover:translate-x-full" />

      <div className="relative">
        <div className="mb-6 flex items-center justify-between font-mono-retro text-[11px] tracking-widest text-cyan-300/70">
          <span>CH.0{index}</span>
          <span className="animate-blink text-fuchsia-400">●</span>
        </div>

        <div className="mb-5 inline-flex rounded-lg border border-cyan-300/20 bg-cyan-400/5 p-3 text-2xl text-cyan-200 shadow-[0_0_20px_-6px_rgba(34,211,238,0.6)] transition-colors duration-300 group-hover:border-fuchsia-400/40 group-hover:text-fuchsia-200">
          <Icon />
        </div>

        <h3 className="font-display mb-2 text-2xl uppercase text-white">
          {title}
        </h3>
        <p className="text-sm leading-relaxed text-white/60">{description}</p>
      </div>
    </Link>
  );
};

export default ChannelCard;
