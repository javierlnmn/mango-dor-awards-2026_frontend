import { motion, useMotionValue, useSpring } from 'motion/react';
import { type MouseEvent, type ReactNode } from 'react';
import { Link } from 'react-router-dom';

interface PlayButtonProps {
  to: string;
  children: ReactNode;
}

const CURSOR_PULL_STRENGTH = 0.3;

const MotionLink = motion.create(Link);

const PlayButton = ({ to, children }: PlayButtonProps) => {
  const offsetX = useMotionValue(0);
  const offsetY = useMotionValue(0);
  const springOffsetX = useSpring(offsetX, { stiffness: 200, damping: 15 });
  const springOffsetY = useSpring(offsetY, { stiffness: 200, damping: 15 });

  const pullTowardsCursor = (event: MouseEvent<HTMLAnchorElement>) => {
    const buttonBounds = event.currentTarget.getBoundingClientRect();
    const buttonCenterX = buttonBounds.left + buttonBounds.width / 2;
    const buttonCenterY = buttonBounds.top + buttonBounds.height / 2;
    offsetX.set((event.clientX - buttonCenterX) * CURSOR_PULL_STRENGTH);
    offsetY.set((event.clientY - buttonCenterY) * CURSOR_PULL_STRENGTH);
  };

  const resetOffset = () => {
    offsetX.set(0);
    offsetY.set(0);
  };

  return (
    <MotionLink
      to={to}
      onMouseMove={pullTowardsCursor}
      onMouseLeave={resetOffset}
      style={{ x: springOffsetX, y: springOffsetY }}
      className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full border border-cyan-300/50 bg-cyan-400/5 px-8 py-4 font-display text-lg uppercase text-cyan-100 shadow-[0_0_30px_-8px_rgba(34,211,238,0.7)] backdrop-blur-sm"
    >
      <span className="absolute inset-0 origin-left scale-x-0 bg-gradient-to-r from-cyan-400 to-fuchsia-400 transition-transform duration-300 group-hover:scale-x-100" />
      <span className="relative z-10 flex items-center gap-3 transition-colors duration-300 group-hover:text-black">
        <span className="text-sm">▶</span> {children}
      </span>
    </MotionLink>
  );
};

export default PlayButton;
