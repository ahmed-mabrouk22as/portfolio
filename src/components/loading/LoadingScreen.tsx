import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check } from 'lucide-react';

interface LoadingScreenProps {
  onComplete: () => void;
}

const SECTIONS = [
  'hero/',
  'about/',
  'experience/',
  'skills_console/',
  'projects/',
  'volunteering/',
  'contact/',
];

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ onComplete }) => {
  const [visibleCount, setVisibleCount] = useState(0);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    // Check reduced motion preference
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      onComplete();
      return;
    }

    const interval = setInterval(() => {
      setVisibleCount((prev) => {
        if (prev < SECTIONS.length) {
          return prev + 1;
        } else {
          clearInterval(interval);
          setTimeout(() => {
            setIsDone(true);
            setTimeout(onComplete, 400);
          }, 300);
          return prev;
        }
      });
    }, 180);

    return () => clearInterval(interval);
  }, [onComplete]);

  const handleSkip = () => {
    setIsDone(true);
    setTimeout(onComplete, 200);
  };

  return (
    <AnimatePresence>
      {!isDone && (
        <motion.div
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          onClick={handleSkip}
          className="fixed inset-0 z-50 bg-bg-base flex flex-col items-center justify-center cursor-pointer select-none p-6"
        >
          <div className="w-full max-w-md bg-bg-raised/80 p-6 rounded border border-border-custom shadow-2xl backdrop-blur-xl">
            <div className="flex items-center gap-2 mb-4 pb-3 border-b border-border-custom">
              <span className="w-3 h-3 rounded-full bg-red-500/80 inline-block"></span>
              <span className="w-3 h-3 rounded-full bg-yellow-500/80 inline-block"></span>
              <span className="w-3 h-3 rounded-full bg-green-500/80 inline-block"></span>
              <span className="text-xs font-mono text-text-muted ml-auto">system_init.sh</span>
            </div>

            <div className="font-mono text-xs md:text-sm space-y-2 mb-6">
              <div className="text-signal flex items-center gap-2">
                <span className="animate-pulse">▶</span>
                <span>initializing_portfolio/</span>
              </div>

              {SECTIONS.slice(0, visibleCount).map((section, idx) => (
                <motion.div
                  key={section}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.15 }}
                  className="flex items-center justify-between text-text-muted pl-4"
                >
                  <span>{section}</span>
                  <span className="text-signal flex items-center gap-1 text-xs">
                    <Check className="w-3.5 h-3.5 text-signal" /> READY
                  </span>
                </motion.div>
              ))}
            </div>

            <div className="pt-2 border-t border-border-custom flex items-center justify-between text-[11px] font-mono text-text-muted">
              <span>AHMED MABROUK</span>
              <span className="text-signal animate-pulse">CLICK ANYWHERE TO SKIP</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
