import { type ReactNode } from 'react';
import { motion } from 'motion/react';

interface StandbyScreenProps {
  signalLabel: string;
  title: string;
  description: string;
  children?: ReactNode;
}

const StandbyScreen = ({
  signalLabel,
  title,
  description,
  children,
}: StandbyScreenProps) => (
  <section className="flex min-h-[calc(100dvh-8rem)] flex-col justify-center py-12">
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="max-w-3xl"
    >
      <p className="font-mono-retro flex items-center gap-2 text-[11px] uppercase tracking-[0.3em] text-fuchsia-300">
        <span className="animate-blink h-2 w-2 rounded-full bg-fuchsia-400" />
        {signalLabel}
      </p>
      <h1 className="font-display animate-flicker mt-5 text-5xl uppercase leading-[0.95] text-white md:text-7xl">
        {title}
      </h1>
      <p className="mt-5 max-w-[50ch] text-base leading-relaxed text-white/60 md:text-lg">
        {description}
      </p>
      {children && <div className="mt-10">{children}</div>}
    </motion.div>
  </section>
);

export default StandbyScreen;
