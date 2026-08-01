import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowDown, Code2, Cpu, Sparkles, Layers, Zap, Award } from 'lucide-react';
import { KanbanDemo } from './KanbanDemo';
import { Button } from '../common/Button';
import { ParticleBackground } from './ParticleBackground';
import { TiltCard } from '../common/TiltCard';

const ROLES = [
  'Front-End Engineer',
  'React.js Specialist',
  'AI Researcher (Excellent with Honors)',
  'State Architecture Expert',
];

export const HeroSection: React.FC = React.memo(() => {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROLES.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="hero" className="relative min-h-screen flex items-center pt-24 sm:pt-28 pb-12 sm:pb-16 px-4 sm:px-6 lg:px-12 bg-grain overflow-hidden">
      {/* Liquid Aurora Backdrop */}
      <ParticleBackground />

      <div className="w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 items-center relative z-10">
        {/* Left 6 Cols: Headline & Dynamic Typist Pitch */}
        <div className="lg:col-span-6 flex flex-col items-start gap-5 sm:gap-6">


          <div className="space-y-2 w-full">
            <h1 className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-text-primary leading-[1.12] sm:leading-[1.08]">
              Crafting <span className="text-aurora">Clean & Stateful</span> Web Interfaces
            </h1>

            {/* Dynamic Role Switcher */}
            <div className="min-h-[36px] sm:h-10 flex flex-wrap items-center font-mono text-lg sm:text-2xl text-sky-400 font-semibold">
              <span className="text-text-muted mr-2">Specialized as:</span>
              <AnimatePresence mode="wait">
                <motion.span
                  key={ROLES[roleIndex]}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.3 }}
                  className="text-emerald-400 underline decoration-sky-400/40"
                >
                  {ROLES[roleIndex]}
                </motion.span>
              </AnimatePresence>
            </div>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.3 }}
            className="text-base sm:text-lg text-text-muted font-body leading-relaxed max-w-xl"
          >
            Front-End Engineer & Artificial Intelligence Researcher — Graduated with overall Grade of <strong className="text-emerald-400 font-mono">Excellent with First Class Honors (امتياز مع مرتبة الشرف)</strong> from Beni Suef National University. Specializing in Redux Toolkit state architecture, dark mode systems, and Framer Motion microinteractions since 2024.
          </motion.p>

          {/* Quick Metrics Badges */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.45 }}
            className="flex flex-wrap items-center gap-3 text-xs font-mono text-text-muted"
          >
            <span className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-bg-raised/80 border border-border-custom hover:border-sky-400/40 transition-colors">
              <Zap className="w-4 h-4 text-amber-400" /> 100+ Products State
            </span>
            <span className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-bg-raised/80 border border-border-custom hover:border-sky-400/40 transition-colors">
              <Layers className="w-4 h-4 text-sky-400" /> Protected Auth
            </span>
            <span className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-bg-raised/80 border border-border-custom hover:border-sky-400/40 transition-colors">
              <Cpu className="w-4 h-4 text-indigo-400" /> 5 Shipped Apps
            </span>
          </motion.div>

          {/* Action CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.6 }}
            className="flex flex-wrap items-center gap-4 pt-2"
          >
            <a href="#projects">
              <Button variant="primary" size="lg" icon={<ArrowDown className="w-4 h-4" />}>
                EXPLORE WORK SHOWCASE
              </Button>
            </a>
            <a href="#contact">
              <Button variant="ghost" size="lg" icon={<Code2 className="w-4 h-4" />}>
                INITIATE CONTACT
              </Button>
            </a>
          </motion.div>
        </div>

        {/* Right 6 Cols: Prominent Photo Showcase & Mini Kanban Board */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-6 w-full space-y-6"
        >
          {/* Standing Animated Character Cutout Showcase */}
          <div className="relative flex flex-col items-center justify-center py-2 overflow-visible">
            {/* Animated Standing Avatar Frame */}
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
              className="relative z-10 flex flex-col items-center"
            >
              {/* Standalone Cutout Character Image */}
              <div className="relative h-[320px] sm:h-[440px] w-auto flex items-end justify-center">
                {/* Backlight Glow Spotlight */}
                <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-64 h-64 bg-sky-400/25 rounded-full blur-3xl pointer-events-none" />
                <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-72 h-72 bg-indigo-500/25 rounded-full blur-3xl pointer-events-none" />

                <img
                  src="/assets/avatar_cutout_3d.png"
                  alt="Ahmed Mabrouk — 3D Cutout Avatar (No Background)"
                  className="h-full w-auto object-contain object-bottom drop-shadow-[0_25px_45px_rgba(56,189,248,0.5)] pointer-events-none transition-all"
                />
              </div>

              {/* 3D Glowing Standing Pedestal / Floor Ring */}
              <div className="relative -mt-4 flex flex-col items-center pointer-events-none">
                <div className="w-64 sm:w-80 h-10 bg-gradient-to-r from-sky-400/40 via-indigo-500/50 to-emerald-400/40 rounded-full blur-md animate-pulse border border-sky-400/30" />
                <div className="w-48 sm:w-60 h-4 bg-sky-400/30 rounded-full blur-sm -mt-7" />
              </div>
            </motion.div>

            {/* Standalone Status Badge */}
            <div className="mt-2 flex items-center gap-3 px-4 py-2 rounded-full bg-bg-raised/90 border border-sky-400/30 backdrop-blur-md shadow-xl z-20">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping inline-block" />
              <span className="text-xs font-mono text-text-primary font-semibold">
                AHMED MABROUK • <span className="text-emerald-400">AVAILABLE FOR WORK</span>
              </span>
            </div>
          </div>

          {/* Interactive Live Mini Kanban Demo */}
          <KanbanDemo />
        </motion.div>
      </div>

      {/* Scroll Cue Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="absolute bottom-4 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-text-muted text-[11px] font-mono z-10"
      >
        <span className="tracking-widest uppercase text-sky-400 font-semibold">SCROLL TO EXPLORE SYSTEM</span>
        <div className="w-px h-8 bg-gradient-to-b from-sky-400 via-indigo-400 to-transparent animate-pulse" />
      </motion.div>
    </section>
  );
});

