import { motion } from 'motion/react';

import { cn } from '@/lib/cn';

interface SignalLoaderProps {
  className?: string;
}

const BAR_COUNT = 5;

const SignalLoader = ({ className }: SignalLoaderProps) => (
  <div
    role="status"
    className={cn('flex flex-col items-center justify-center gap-5', className)}
  >
    <div className="flex h-10 items-end gap-1.5">
      {Array.from({ length: BAR_COUNT }, (_, barIndex) => (
        <motion.span
          key={barIndex}
          animate={{ scaleY: [0.25, 1, 0.25] }}
          transition={{
            duration: 1,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: barIndex * 0.12,
          }}
          className="h-full w-1.5 origin-bottom bg-gradient-to-t from-cyan-400 to-fuchsia-400"
        />
      ))}
    </div>
    <p className="font-mono-retro animate-blink text-[11px] uppercase tracking-[0.3em] text-cyan-200/80">
      Sintonizando
    </p>
  </div>
);

export default SignalLoader;
