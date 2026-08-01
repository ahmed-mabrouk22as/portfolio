import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MILESTONES, STATS, SOFT_SKILLS, PERSONAL_INFO } from '../../data/portfolioData';
import { StatBlock } from '../common/StatBlock';
import { TiltCard } from '../common/TiltCard';
import { Award, GraduationCap, Briefcase, CheckCircle2, Sparkles, UserCheck, ShieldCheck, HeartHandshake } from 'lucide-react';

export const AboutSection: React.FC = React.memo(() => {
  const [activeTooltip, setActiveTooltip] = useState<string | null>(null);

  const getMilestoneIcon = (type: string) => {
    switch (type) {
      case 'education':
        return <GraduationCap className="w-4 h-4 text-cyan-400" />;
      case 'training':
        return <Award className="w-4 h-4 text-purple-400" />;
      case 'certification':
        return <CheckCircle2 className="w-4 h-4 text-emerald-400" />;
      default:
        return <Briefcase className="w-4 h-4 text-yellow-400" />;
    }
  };

  return (
    <section id="about" className="py-24 px-6 lg:px-12 border-t border-border-custom bg-bg-base relative">
      <div className="max-w-7xl mx-auto space-y-20">
        {/* Section Header */}
        <div>
          <span className="text-xs font-mono text-signal tracking-wide uppercase px-3 py-1 rounded bg-signal/10 border border-signal/30">
            // 01 — ABOUT & PROFESSIONAL PROFILE
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-text-primary mt-2">
            Front-End React.js Specialist & AI Researcher
          </h2>
        </div>

        {/* 2-Column Main Summary & Milestones */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Bio + Stats */}
          <div className="lg:col-span-6 space-y-8">
            <div className="prose prose-invert max-w-none text-text-muted font-body leading-relaxed space-y-4 text-sm sm:text-base">
              <p>{PERSONAL_INFO.summary}</p>

              {/* Interactive Tooltips */}
              <div className="glass-neon p-5 rounded-xl space-y-3">
                <span className="text-xs font-mono text-cyan-400 flex items-center gap-1.5 font-bold">
                  <Sparkles className="w-4 h-4 text-cyan-400" /> OFFICIAL CV HIGHLIGHTS:
                </span>
                <div className="flex flex-wrap gap-2 text-xs font-mono">
                  <button
                    onClick={() => setActiveTooltip(activeTooltip === 'ai' ? null : 'ai')}
                    className="px-3 py-1.5 rounded-lg border border-purple-500/40 text-purple-300 hover:bg-purple-500/20 transition-colors"
                  >
                    [AI Degree & Batch Leader]
                  </button>
                  <button
                    onClick={() => setActiveTooltip(activeTooltip === 'iti' ? null : 'iti')}
                    className="px-3 py-1.5 rounded-lg border border-cyan-500/40 text-cyan-300 hover:bg-cyan-500/20 transition-colors"
                  >
                    [ITI & NTI Training]
                  </button>
                  <button
                    onClick={() => setActiveTooltip(activeTooltip === 'volunteering' ? null : 'volunteering')}
                    className="px-3 py-1.5 rounded-lg border border-amber-500/40 text-amber-300 hover:bg-amber-500/20 transition-colors"
                  >
                    [8 Yrs Leadership]
                  </button>
                </div>

                <AnimatePresence mode="wait">
                  {activeTooltip && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="text-xs font-mono text-text-primary p-4 rounded-lg bg-bg-base border border-signal/40 shadow-signal-glow mt-2"
                    >
                      {activeTooltip === 'ai' && (
                        <span>
                          Recent graduate of the Faculty of Computers & AI, Beni Suef National University. Elected Batch Leader (Student Representative) providing academic/technical support and student-faculty communication.
                        </span>
                      )}
                      {activeTooltip === 'iti' && (
                        <span>
                          Intensive technical training through Information Technology Institute (ITI) Front-End Track and National Telecommunication Institute (NTI) Web Development program.
                        </span>
                      )}
                      {activeTooltip === 'volunteering' && (
                        <span>
                          8 continuous years of community volunteering across Resala (Team Leader), Life Makers (Team Leader), IEEE Student Branch, and YLY (HR Volunteer).
                        </span>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Stat Blocks Row */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              {STATS.map((stat, idx) => (
                <TiltCard key={idx} maxTilt={10}>
                  <StatBlock value={stat.value} label={stat.label} />
                </TiltCard>
              ))}
            </div>
          </div>

          {/* Right Chronological Milestones */}
          <div className="lg:col-span-6 space-y-6">
            <h3 className="text-xs font-mono text-text-muted uppercase tracking-widest mb-4">
              CHRONOLOGICAL EDUCATION & EXPERIENCE
            </h3>

            <div className="relative pl-6 border-l border-signal/30 space-y-6">
              {MILESTONES.slice(0, 5).map((item) => (
                <TiltCard key={item.id} maxTilt={4}>
                  <div className="glass-neon p-5 rounded-xl space-y-2 border border-border-custom hover:border-signal/40 transition-colors">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        {getMilestoneIcon(item.type)}
                        <h4 className="font-display font-bold text-text-primary text-sm">
                          {item.title}
                        </h4>
                      </div>
                      <span className="text-xs font-mono text-signal bg-signal/10 px-2.5 py-0.5 rounded border border-signal/30 font-semibold">
                        {item.year}
                      </span>
                    </div>

                    <div className="text-xs font-mono text-cyan-400">
                      {item.institution}
                    </div>

                    <p className="text-xs font-body text-text-muted leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </TiltCard>
              ))}
            </div>
          </div>
        </div>

        {/* Soft Skills Section */}
        <div className="space-y-6 pt-10 border-t border-border-custom">
          <div className="flex items-center gap-2">
            <UserCheck className="w-5 h-5 text-signal" />
            <h3 className="font-display font-bold text-2xl text-text-primary">
              Professional Soft Skills & Leadership Capabilities
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SOFT_SKILLS.map((ss, idx) => (
              <TiltCard key={idx} maxTilt={8}>
                <div className="glass-neon p-5 rounded-xl space-y-2 border border-border-custom hover:border-signal/40 transition-colors h-full">
                  <h4 className="font-display font-bold text-sm text-text-primary flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-cyan-400 inline-block" />
                    {ss.name}
                  </h4>
                  <p className="text-xs font-body text-text-muted leading-relaxed">
                    {ss.description}
                  </p>
                </div>
              </TiltCard>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
});

