import React from 'react';
import { MILESTONES } from '../../data/portfolioData';
import { Award, CheckCircle2 } from 'lucide-react';
import { Badge } from '../common/Badge';
import { TiltCard } from '../common/TiltCard';

export const TrainingSection: React.FC = React.memo(() => {
  const trainingItems = MILESTONES.filter((m) => m.type === 'training' || m.type === 'certification');

  return (
    <section id="training" className="py-24 px-6 lg:px-12 border-t border-border-custom bg-bg-base/90">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Section Header */}
        <div>
          <span className="text-xs font-mono text-signal tracking-wide uppercase px-3 py-1 rounded bg-signal/10 border border-signal/30">
            // 05 — TRAINING & CERTIFICATIONS
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-text-primary mt-2">
            Intensive Programs & International Certifications
          </h2>
        </div>

        {/* Training Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {trainingItems.map((item) => (
            <TiltCard key={item.id} maxTilt={8}>
              <div className="glass-neon p-6 rounded-xl border border-border-custom hover:border-signal/40 transition-all duration-200 flex flex-col justify-between space-y-4 h-full">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="p-2 rounded bg-signal/10 text-signal border border-signal/20">
                      <Award className="w-5 h-5" />
                    </div>
                    <Badge variant="signal">{item.year}</Badge>
                  </div>

                  <h3 className="font-display font-bold text-lg text-text-primary">
                    {item.title}
                  </h3>
                  <div className="text-xs font-mono text-cyan-400">
                    {item.institution}
                  </div>

                  <p className="text-xs font-body text-text-muted leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-border-custom flex items-center gap-1.5 text-[11px] font-mono text-emerald-400 font-semibold">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>VERIFIED CERTIFICATION</span>
                </div>
              </div>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
});

