import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { PROJECTS } from '../data/portfolioData';
import { Badge } from '../components/common/Badge';
import { Button } from '../components/common/Button';
import { ArrowLeft, ExternalLink, Code2, Sparkles, Layers, Cpu } from 'lucide-react';
import { motion } from 'framer-motion';

export const CaseStudy: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();

  const project = PROJECTS.find((p) => p.slug === slug) || PROJECTS[0];

  return (
    <div className="min-h-screen bg-bg-base text-text-primary py-12 px-6 lg:px-12 bg-grain">
      <div className="max-w-4xl mx-auto space-y-12">
        {/* Back Link */}
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-xs font-mono text-signal hover:underline"
        >
          <ArrowLeft className="w-4 h-4" /> RETURN TO SYSTEM DIRECTORY
        </Link>

        {/* Case Study Header Panel */}
        <div className="glass-panel p-8 rounded-xl border border-border-custom space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="font-mono text-2xl font-bold text-signal px-3 py-1 rounded bg-signal/10 border border-signal/30">
                {project.index}
              </span>
              <div>
                <span className="text-xs font-mono text-signal uppercase tracking-wider block">
                  CASE STUDY // {project.category}
                </span>
                <h1 className="font-display text-3xl font-bold text-text-primary mt-1">
                  {project.title}
                </h1>
              </div>
            </div>
            <Badge variant="signal">{project.period}</Badge>
          </div>

          <p className="text-sm font-mono text-text-muted leading-relaxed">
            {project.subtitle}
          </p>

          <div className="flex flex-wrap gap-2 pt-2">
            {project.techStack.map((tech) => (
              <Badge key={tech}>{tech}</Badge>
            ))}
          </div>
        </div>

        {/* 1. Problem Statement */}
        <div className="p-6 rounded-lg border border-border-custom bg-bg-raised/40 space-y-3">
          <h2 className="font-display text-xl font-bold text-text-primary flex items-center gap-2">
            <Layers className="w-5 h-5 text-signal" /> 01. The Problem
          </h2>
          <p className="text-sm font-body text-text-muted leading-relaxed">
            {project.problemStatement}
          </p>
        </div>

        {/* 2. Key Architecture Decision */}
        <div className="p-6 rounded-lg border border-border-custom bg-bg-raised/40 space-y-4">
          <h2 className="font-display text-xl font-bold text-text-primary flex items-center gap-2">
            <Cpu className="w-5 h-5 text-signal" /> 02. State Architecture & Component Strategy
          </h2>
          <div className="p-4 rounded bg-bg-base border border-signal/30 text-xs font-mono text-signal">
            <strong>ARCHITECTURE PATTERN:</strong> {project.architectureDecision}
          </div>

          <ul className="space-y-2 text-xs font-body text-text-muted">
            {project.cvBullets.map((bullet, idx) => (
              <li key={idx} className="flex items-start gap-2 p-3 rounded bg-bg-base/60 border border-border-custom">
                <span className="text-signal font-mono font-bold">›</span>
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* 3. Honest Reflection Note */}
        <div className="p-6 rounded-lg border border-amber-500/30 bg-amber-500/5 space-y-3">
          <h2 className="font-display text-xl font-bold text-text-primary flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-signal" /> 03. What I'd Improve Today
          </h2>
          <p className="text-sm font-mono text-text-muted leading-relaxed">
            "{project.honestReflection}"
          </p>
        </div>

        {/* Navigation Buttons */}
        <div className="flex items-center justify-between pt-6 border-t border-border-custom">
          <Button variant="ghost" onClick={() => navigate('/')} icon={<ArrowLeft className="w-4 h-4" />}>
            BACK TO PORTFOLIO
          </Button>

          <a href="#contact">
            <Button variant="primary" icon={<ExternalLink className="w-4 h-4" />}>
              DISCUSS SIMILAR PROJECT
            </Button>
          </a>
        </div>
      </div>
    </div>
  );
};
