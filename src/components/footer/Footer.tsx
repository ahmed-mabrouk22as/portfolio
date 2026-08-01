import React from 'react';
import { Link } from 'react-router-dom';
import { Github, Linkedin, Mail, Lock } from 'lucide-react';
import { PERSONAL_INFO } from '../../data/portfolioData';

export const Footer: React.FC = React.memo(() => {
  return (
    <footer className="py-12 px-6 lg:px-12 border-t border-border-custom bg-bg-base text-text-muted font-mono text-xs relative z-10">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex flex-col gap-1 text-center md:text-left">
          <span className="font-display font-bold text-text-primary text-sm">
            {PERSONAL_INFO.name} — PORTFOLIO v2.4
          </span>
          <span className="text-text-muted">
            Based in {PERSONAL_INFO.location} • Working remotely worldwide
          </span>
        </div>

        {/* Text Social Links + Private Admin Link */}
        <div className="flex items-center gap-6">
          <a
            href={PERSONAL_INFO.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 hover:text-sky-400 transition-colors"
          >
            <Linkedin className="w-4 h-4 text-sky-400" /> LinkedIn
          </a>
          <a
            href={PERSONAL_INFO.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 hover:text-sky-400 transition-colors"
          >
            <Github className="w-4 h-4 text-sky-400" /> GitHub
          </a>
          <a
            href={`mailto:${PERSONAL_INFO.email}`}
            className="flex items-center gap-1.5 hover:text-sky-400 transition-colors"
          >
            <Mail className="w-4 h-4 text-sky-400" /> Email
          </a>
          <Link
            to="/admin"
            className="p-2 rounded-full bg-white/5 border border-border-custom text-text-muted hover:text-sky-400 hover:border-sky-400/40 transition-all"
            title="Owner Admin Control Panel (/admin)"
          >
            <Lock className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </footer>
  );
});

