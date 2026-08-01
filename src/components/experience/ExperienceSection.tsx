import React from 'react';
import { PROJECTS } from '../../data/portfolioData';
import { Briefcase, ArrowUpRight, CheckCircle2, MessageSquare, ShieldCheck, Zap } from 'lucide-react';
import { Badge } from '../common/Badge';

export const ExperienceSection: React.FC = React.memo(() => {
  return (
    <section id="experience" className="py-24 px-6 lg:px-12 border-t border-border-custom bg-bg-base/80">
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Section Header */}
        <div>
          <span className="text-xs font-mono text-signal tracking-wide uppercase">
            // 02 — EXPERIENCE & FREELANCE ARC
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-text-primary mt-2">
            Freelance React.js Engineer (2024–Present)
          </h2>
          <p className="text-sm text-text-muted font-mono mt-1">
            Continuous client delivery across custom web applications, SaaS tools, and e-commerce platforms.
          </p>
        </div>

        {/* Continuous Freelance Timeline Bar */}
        <div className="p-6 rounded-lg border border-border-custom bg-bg-raised/60 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border-custom pb-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded bg-signal/10 border border-signal/30 text-signal">
                <Briefcase className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-display text-lg font-bold text-text-primary">
                  Independent Front-End Developer & UI Specialist
                </h3>
                <span className="text-xs font-mono text-text-muted">
                  Client Delivery • Remote (Beni Suef, Egypt)
                </span>
              </div>
            </div>
            <Badge variant="signal">2024 – PRESENT (ACTIVE)</Badge>
          </div>

          {/* Interactive Project Ticks on Timeline */}
          <div>
            <span className="text-xs font-mono text-text-muted uppercase tracking-wider block mb-3">
              DELIVERED PROJECTS ALONG THE TIMELINE (CLICK TO VIEW DETAILS):
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
              {PROJECTS.map((proj) => (
                <a
                  key={proj.id}
                  href={`#projects`}
                  className="p-3 rounded border border-border-custom bg-bg-base/70 hover:border-signal/50 transition-all duration-200 group flex flex-col justify-between h-24"
                >
                  <div className="flex items-center justify-between text-[11px] font-mono text-signal">
                    <span>{proj.index}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                  <span className="font-mono text-xs font-medium text-text-primary line-clamp-2 group-hover:text-signal transition-colors">
                    {proj.title}
                  </span>
                </a>
              ))}
            </div>
          </div>

          {/* Core Strengths & Process Highlights */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4 border-t border-border-custom">
            <div className="flex items-start gap-3">
              <MessageSquare className="w-4 h-4 text-signal shrink-0 mt-1" />
              <div>
                <h4 className="text-xs font-mono font-semibold text-text-primary">Direct Client Communication</h4>
                <p className="text-xs text-text-muted mt-1 leading-relaxed">
                  Active requirement scoping, clear technical trade-off discussions, and weekly progress demos.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Zap className="w-4 h-4 text-signal shrink-0 mt-1" />
              <div>
                <h4 className="text-xs font-mono font-semibold text-text-primary">Performance & Cross-Browser</h4>
                <p className="text-xs text-text-muted mt-1 leading-relaxed">
                  Lighthouse speed tuning, bundle size optimization, and responsive testing across mobile and desktop.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <ShieldCheck className="w-4 h-4 text-signal shrink-0 mt-1" />
              <div>
                <h4 className="text-xs font-mono font-semibold text-text-primary">End-to-End Delivery</h4>
                <p className="text-xs text-text-muted mt-1 leading-relaxed">
                  From Figma design translation to React component hierarchy, state management, and deployment.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
});

