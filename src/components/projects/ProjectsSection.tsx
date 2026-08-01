import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PROJECTS, Project } from '../../data/portfolioData';
import { Badge } from '../common/Badge';
import { Button } from '../common/Button';
import { BentoCard } from '../bento/BentoCard';
import { ExternalLink, ChevronDown, ChevronUp, Sparkles, Layers } from 'lucide-react';
import { Link } from 'react-router-dom';

export const ProjectsSection: React.FC = React.memo(() => {
  const [expandedId, setExpandedId] = useState<string | null>(PROJECTS[0].id);

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <section id="projects" className="py-24 px-6 lg:px-12 border-t border-border-custom bg-bg-base relative">
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Section Header */}
        <div className="flex flex-col items-start gap-2">
          <span className="text-xs font-mono text-signal tracking-wide uppercase px-3 py-1 rounded bg-signal/10 border border-signal/30">
            // 04 — FLAGSHIP PROJECTS & BENTO SHOWCASE
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-text-primary mt-2">
            Shipped Software & Interactive Interfaces
          </h2>
          <p className="text-sm text-text-muted font-mono max-w-2xl">
            Inspected Redux Toolkit catalog architecture, multi-criteria search engines, protected auth SaaS, and drag-and-drop Kanban tools.
          </p>
        </div>

        {/* Bento Project Cards List */}
        <div className="space-y-8">
          {PROJECTS.map((proj: Project) => {
            const isExpanded = expandedId === proj.id;
            return (
              <BentoCard key={proj.id} className="w-full p-0">
                <div
                  className={`rounded-2xl transition-all duration-300 overflow-hidden ${
                    isExpanded ? 'border-signal shadow-signal-glow' : ''
                  }`}
                >
                  {/* Card Header & Preview Summary */}
                  <div
                    onClick={() => toggleExpand(proj.id)}
                    className="p-6 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 cursor-pointer select-none"
                  >
                    <div className="flex items-center gap-4">
                      <div className="relative w-24 h-16 rounded-xl overflow-hidden border border-signal/40 shrink-0 hidden sm:block">
                        <img
                          src={proj.image}
                          alt={proj.title}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-signal/10" />
                      </div>

                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-xs font-bold text-signal px-2.5 py-0.5 rounded bg-signal/10 border border-signal/20">
                            {proj.index}
                          </span>
                          <span className="text-xs font-mono text-cyan-400 uppercase tracking-wider font-semibold">
                            {proj.category}
                          </span>
                        </div>
                        <h3 className="font-display text-xl sm:text-2xl font-bold text-text-primary mt-1">
                          {proj.title}
                        </h3>
                        <p className="text-xs font-mono text-text-muted mt-0.5">
                          {proj.subtitle}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 w-full lg:w-auto justify-between lg:justify-end">
                      <div className="flex flex-wrap gap-1.5">
                        {proj.techStack.map((tech) => (
                          <Badge key={tech}>{tech}</Badge>
                        ))}
                      </div>
                      <button
                        className="p-2.5 rounded-full bg-bg-raised border border-border-custom text-text-muted hover:text-signal hover:border-signal transition-colors ml-2"
                        aria-label="Toggle details"
                      >
                        {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                      </button>
                    </div>
                  </div>

                  {/* Expanded Bento Card Showcase Content */}
                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                        className="px-6 pb-6 pt-2 border-t border-border-custom/80 space-y-6"
                      >
                        {/* High Resolution Image Mockup Window */}
                        <div className="rounded-xl border border-border-custom bg-bg-base/90 overflow-hidden shadow-2xl relative group">
                          <div className="px-4 py-2.5 bg-bg-overlay border-b border-border-custom flex items-center justify-between text-xs font-mono text-text-muted">
                            <div className="flex items-center gap-1.5">
                              <span className="w-2.5 h-2.5 rounded-full bg-red-500/80"></span>
                              <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80"></span>
                              <span className="w-2.5 h-2.5 rounded-full bg-green-500/80"></span>
                            </div>
                            <span className="text-cyan-400 truncate max-w-xs font-semibold">
                              https://portfolio.ahmedmabrouk.dev/{proj.slug}
                            </span>
                            <span className="text-signal text-[10px] font-bold">3D HIGH-RES MOCKUP</span>
                          </div>

                          <div className="relative h-72 sm:h-96 w-full overflow-hidden">
                            <img
                              src={proj.image}
                              alt={proj.title}
                              className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-bg-base via-bg-base/30 to-transparent" />

                            <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl bg-bg-base/90 border border-signal/40 backdrop-blur-md flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                              <div>
                                <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-widest block font-bold">
                                  SIGNATURE INTERACTION
                                </span>
                                <p className="font-display font-semibold text-text-primary text-sm mt-0.5">
                                  "{proj.signatureInteraction}"
                                </p>
                              </div>
                              <div className="text-xs font-mono text-signal bg-signal/10 px-3 py-1.5 rounded-lg border border-signal/30 font-semibold">
                                <strong>Pattern:</strong> {proj.architectureDecision}
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* CV Specs & Technical Highlights */}
                        <div className="space-y-2">
                          <span className="text-xs font-mono text-text-muted uppercase tracking-wider block font-bold">
                            ENGINEERING HIGHLIGHTS & CV SPECS:
                          </span>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs font-body text-text-muted">
                            {proj.cvBullets.map((bullet, idx) => (
                              <div
                                key={idx}
                                className="p-3 rounded-lg bg-bg-base/70 border border-border-custom flex items-start gap-2.5 hover:border-signal/30 transition-colors"
                              >
                                <span className="text-signal font-mono font-bold text-sm">›</span>
                                <span className="leading-relaxed">{bullet}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Honest Reflection Note */}
                        <div className="p-4 rounded-xl border border-amber-500/40 bg-amber-500/10 flex items-start gap-3">
                          <Sparkles className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                          <div className="text-xs font-mono">
                            <span className="text-amber-400 font-bold block mb-1">
                              WHAT I'D IMPROVE NOW (HONEST REFLECTION):
                            </span>
                            <p className="text-text-muted leading-relaxed">
                              "{proj.honestReflection}"
                            </p>
                          </div>
                        </div>

                        {/* Actions Row */}
                        <div className="flex flex-wrap items-center gap-4 pt-2">
                          {proj.hasFullCaseStudy && (
                            <Link to={`/work/${proj.slug}`}>
                              <Button variant="primary" size="sm" icon={<Layers className="w-3.5 h-3.5" />}>
                                READ FULL CASE STUDY (/work/{proj.slug})
                              </Button>
                            </Link>
                          )}
                          <Button variant="ghost" size="sm" icon={<ExternalLink className="w-3.5 h-3.5" />}>
                            VIEW DEMO PREVIEW
                          </Button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </BentoCard>
            );
          })}
        </div>
      </div>
    </section>
  );
});

