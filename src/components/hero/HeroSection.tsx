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

export const HeroSection: React.FC = () => {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROLES.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="hero" className="relative min-h-screen flex items-center pt-28 pb-16 px-6 lg:px-12 bg-grain overflow-hidden">
      {/* Liquid Aurora Backdrop */}
      <ParticleBackground />

      <div className="w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        {/* Left 6 Cols: Headline & Dynamic Typist Pitch */}
        <div className="lg:col-span-6 flex flex-col items-start gap-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-emerald-400/40 bg-emerald-500/10 text-emerald-300 text-xs font-mono tracking-wide shadow-sm"
          >
            <Award className="w-4 h-4 text-emerald-400 animate-pulse" />
            <span>EXCELLENT WITH FIRST CLASS HONORS (امتياز مع مرتبة الشرف) • AI DEGREE</span>
          </motion.div>

          <div className="space-y-2">
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-text-primary leading-[1.08]">
              Crafting <span className="text-aurora">Clean & Stateful</span> Web Interfaces
            </h1>

            {/* Dynamic Role Switcher */}
            <div className="h-10 flex items-center font-mono text-xl sm:text-2xl text-sky-400 font-semibold">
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
          {/* Large Photo Showcase Card */}
          <TiltCard maxTilt={5} className="w-full">
            <div className="glass-soothing p-4 rounded-3xl border border-sky-400/30 shadow-2xl relative group overflow-hidden">
              <div className="relative rounded-2xl overflow-hidden border border-border-custom h-[420px] sm:h-[480px] w-full">
                <img
                  src="/assets/avatar.png"
                  alt="Ahmed Mabrouk — AI Engineer & Front-End Developer"
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-bg-base via-bg-base/20 to-transparent" />

                {/* Floating Badges */}
                <motion.div
                  animate={{ y: [0, -6, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute top-4 left-4 z-20 px-3.5 py-1.5 rounded-xl bg-bg-base/90 border border-emerald-400/40 text-emerald-300 text-xs font-mono backdrop-blur-md shadow-lg flex items-center gap-2"
                >
                  <Award className="w-4 h-4 text-emerald-400" />
                  <span>Excellent with Honors (امتياز مع مرتبة الشرف)</span>
                </motion.div>

                <motion.div
                  animate={{ y: [0, 6, 0] }}
                  transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute top-4 right-4 z-20 px-3.5 py-1.5 rounded-xl bg-bg-base/90 border border-indigo-400/40 text-indigo-300 text-xs font-mono backdrop-blur-md shadow-lg flex items-center gap-2"
                >
                  <Layers className="w-4 h-4 text-indigo-400" />
                  <span>React & Redux Specialist</span>
                </motion.div>

                {/* Bottom Overlay Info Label */}
                <div className="absolute bottom-4 left-4 right-4 p-4 rounded-2xl bg-bg-base/90 border border-sky-400/30 backdrop-blur-xl flex items-center justify-between shadow-2xl">
                  <div>
                    <h3 className="font-display text-base font-bold text-text-primary">
                      AHMED MABROUK
                    </h3>
                    <span className="text-xs font-mono text-emerald-400 font-semibold block">
                      Bachelor of AI • Excellent with First Class Honors
                    </span>
                  </div>
                  <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 text-xs font-mono border border-emerald-500/40 font-semibold">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping inline-block" />
                    <span>AVAILABLE FOR WORK</span>
                  </div>
                </div>
              </div>
            </div>
          </TiltCard>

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
};
