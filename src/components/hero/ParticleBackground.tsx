import React from 'react';
import { motion } from 'framer-motion';

export const ParticleBackground: React.FC = () => {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
      {/* Aurora Lighting Blob 1 - Sapphire Cyan */}
      <motion.div
        animate={{
          x: [0, 60, -40, 0],
          y: [0, -50, 40, 0],
          scale: [1, 1.2, 0.9, 1],
        }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-32 -left-32 w-[600px] h-[600px] rounded-full blur-[140px] opacity-25"
        style={{ background: 'radial-gradient(circle, #38BDF8 0%, rgba(56, 189, 248, 0) 70%)' }}
      />

      {/* Aurora Lighting Blob 2 - Indigo Purple */}
      <motion.div
        animate={{
          x: [0, -70, 50, 0],
          y: [0, 60, -30, 0],
          scale: [1, 1.15, 1, 1],
        }}
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-1/3 -right-40 w-[650px] h-[650px] rounded-full blur-[150px] opacity-20"
        style={{ background: 'radial-gradient(circle, #818CF8 0%, rgba(129, 140, 248, 0) 70%)' }}
      />

      {/* Aurora Lighting Blob 3 - Emerald Accent */}
      <motion.div
        animate={{
          x: [0, 40, -50, 0],
          y: [0, -40, 50, 0],
          scale: [1, 1.1, 0.95, 1],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -bottom-40 left-1/4 w-[550px] h-[550px] rounded-full blur-[130px] opacity-15"
        style={{ background: 'radial-gradient(circle, #34D399 0%, rgba(52, 211, 153, 0) 70%)' }}
      />
    </div>
  );
};
