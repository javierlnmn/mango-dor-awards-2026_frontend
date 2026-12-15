import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion } from 'motion/react';

import { type VotingCategory } from '@/modules/voting/api/VotingApi';
import CrtScreen from '@/modules/voting/components/CrtScreen';

interface CategoryIntroProps {
  category: VotingCategory;
  onFinish: () => void;
}

const INTRO_DURATION_MS = 2600;

const CategoryIntro = ({ category, onFinish }: CategoryIntroProps) => {
  useEffect(() => {
    const timeoutId = setTimeout(onFinish, INTRO_DURATION_MS);
    return () => clearTimeout(timeoutId);
  }, [onFinish]);

  return createPortal(
    <motion.div
      role="status"
      aria-live="polite"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.04 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/95 px-6"
    >
      <div className="crt-scanlines pointer-events-none absolute inset-0 opacity-50" />

      <div className="relative flex flex-col items-center gap-6 text-center">
        <p className="font-mono-retro flex items-center gap-2 text-[11px] uppercase tracking-[0.3em] text-fuchsia-300">
          <span className="animate-blink h-2 w-2 rounded-full bg-fuchsia-400" />
          En directo
        </p>

        {category.thumbnail && (
          <motion.div
            initial={{ opacity: 0, x: -8, skewX: 8 }}
            animate={{
              opacity: [0, 1, 0.4, 1, 0.7, 1],
              x: [-8, 6, -3, 2, 0],
              skewX: [8, -6, 3, 0],
            }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            <CrtScreen
              imageUrl={category.thumbnail}
              className="w-64 rounded-[1.5rem] border-cyan-300/40 shadow-[0_0_48px_-8px_rgba(34,211,238,0.7)] md:w-96"
            />
          </motion.div>
        )}

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.4, ease: 'easeOut' }}
          className="font-mono-retro text-xs uppercase tracking-[0.35em] text-cyan-200/80"
        >
          Nueva categoría · {category.code}
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="font-display text-glitch max-w-4xl text-4xl uppercase leading-none text-white md:text-7xl"
        >
          {category.name}
        </motion.h2>
      </div>
    </motion.div>,
    document.body
  );
};

export default CategoryIntro;
