import { motion } from 'motion/react';

import { palette, withAlpha } from '@/lib/theme';

const PARTICLES = Array.from({ length: 26 }, (_, particleIndex) => {
  const horizontalFraction =
    ((particleIndex * 9301 + 49297) % 233280) / 233280;
  const verticalFraction = ((particleIndex * 4231 + 13) % 997) / 997;
  return {
    left: `${(horizontalFraction * 100).toFixed(2)}%`,
    top: `${(verticalFraction * 100).toFixed(2)}%`,
    size: 1 + (particleIndex % 3),
    duration: 6 + (particleIndex % 5) * 1.5,
    delay: -(particleIndex % 7) * 1.3,
    isCyan: particleIndex % 3 === 0,
  };
});

const Particles = () => {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-[5] overflow-hidden"
    >
      {PARTICLES.map((particle, particleIndex) => (
        <motion.span
          key={particleIndex}
          className="absolute rounded-full"
          style={{
            left: particle.left,
            top: particle.top,
            width: particle.size,
            height: particle.size,
            background: particle.isCyan
              ? withAlpha(palette.cyan, 0.9)
              : withAlpha(palette.fuchsia, 0.85),
            boxShadow: particle.isCyan
              ? `0 0 6px ${withAlpha(palette.cyan, 0.8)}`
              : `0 0 6px ${withAlpha(palette.fuchsia, 0.8)}`,
          }}
          animate={{ y: [0, -22, 0], opacity: [0.15, 0.8, 0.15] }}
          transition={{
            duration: particle.duration,
            delay: particle.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
};

export default Particles;
