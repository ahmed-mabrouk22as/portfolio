import React from 'react';
import { VOLUNTEERING } from '../../data/portfolioData';
import { HeartHandshake, Users, ShieldCheck, Award } from 'lucide-react';
import { Badge } from '../common/Badge';
import { TiltCard } from '../common/TiltCard';

export const VolunteeringSection: React.FC = React.memo(() => {
  return (
    <section id="volunteering" className="py-24 px-6 lg:px-12 border-t border-border-custom bg-bg-base">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Section Header */}
        <div>
          <span className="text-xs font-mono text-signal tracking-wide uppercase px-3 py-1 rounded bg-signal/10 border border-signal/30">
            // 06 — VOLUNTEER EXPERIENCE & COMMUNITY LEADERSHIP
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-text-primary mt-2">
            8 Years of Continuous Leadership & Service
          </h2>
          <p className="text-sm text-text-muted font-mono mt-1">
            Progressed from HR and team member roles into team leadership positions across 4 major organizations.
          </p>
        </div>

        {/* Volunteering Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {VOLUNTEERING.map((vol) => (
            <TiltCard key={vol.id} maxTilt={8}>
              <div className="glass-neon p-6 rounded-xl border border-border-custom hover:border-signal/40 transition-all duration-200 space-y-4 h-full">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded bg-signal/10 text-signal border border-signal/20">
                      <HeartHandshake className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-lg text-text-primary">
                        {vol.role}
                      </h3>
                      <span className="text-xs font-mono text-cyan-400 font-semibold block">
                        {vol.organization}
                      </span>
                    </div>
                  </div>
                  <Badge variant="signal">{vol.period}</Badge>
                </div>

                <p className="text-xs font-body text-text-muted leading-relaxed">
                  {vol.description}
                </p>
              </div>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
});

