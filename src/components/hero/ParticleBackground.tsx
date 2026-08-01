import React from 'react';
import { motion } from 'framer-motion';

export const ParticleBackground: React.FC = React.memo(() => {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
      {/* Aurora Lighting Blob 1 - Sapphire Cyan */}
      <motion.div
        animate={{
          x: [0, 40, -30, 0],
          y: [0, -35, 30, 0],
          scale: [1, 1.1, 0.95, 1],
        }}
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-32 -left-32 w-[500px] h-[500px] rounded-full blur-3xl opacity-25"
        style={{
          background: 'radial-gradient(circle, rgba(56, 189, 248, 0.8) 0%, rgba(56, 189, 248, 0.2) 40%, rgba(56, 189, 248, 0) 70%)',
          willChange: 'transform',
          transform: 'translateZ(0)',
        }}
      />

      {/* Aurora Lighting Blob 2 - Indigo Purple */}
      <motion.div
        animate={{
          x: [0, -45, 35, 0],
          y: [0, 40, -25, 0],
          scale: [1, 1.08, 0.98, 1],
        }}
        transition={{ duration: 26, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-1/3 -right-40 w-[550px] h-[550px] rounded-full blur-3xl opacity-20"
        style={{
          background: 'radial-gradient(circle, rgba(129, 140, 248, 0.8) 0%, rgba(129, 140, 248, 0.2) 40%, rgba(129, 140, 248, 0) 70%)',
          willChange: 'transform',
          transform: 'translateZ(0)',
        }}
      />

      {/* Aurora Lighting Blob 3 - Emerald Accent */}
      <motion.div
        animate={{
          x: [0, 30, -35, 0],
          y: [0, -30, 35, 0],
          scale: [1, 1.05, 0.95, 1],
        }}
        transition={{ duration: 24, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -bottom-40 left-1/4 w-[450px] h-[450px] rounded-full blur-3xl opacity-15"
        style={{
          background: 'radial-gradient(circle, rgba(52, 211, 153, 0.8) 0%, rgba(52, 211, 153, 0.2) 40%, rgba(52, 211, 153, 0) 70%)',
          willChange: 'transform',
          transform: 'translateZ(0)',
        }}
      />
    </div>
  );
});

