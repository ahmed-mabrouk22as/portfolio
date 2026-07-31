import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ThemeToggle } from '../common/ThemeToggle';
import { FileText, Menu, X, Terminal, User, Briefcase, Cpu, FolderGit2, Award, HeartHandshake, Mail } from 'lucide-react';

interface NavbarProps {
  activeSection: string;
}

const NAV_ITEMS = [
  { id: 'hero', label: 'Home', icon: Terminal, href: '#hero' },
  { id: 'about', label: 'About', icon: User, href: '#about' },
  { id: 'experience', label: 'Experience', icon: Briefcase, href: '#experience' },
  { id: 'skills', label: 'Skills 3D', icon: Cpu, href: '#skills' },
  { id: 'projects', label: 'Projects', icon: FolderGit2, href: '#projects' },
  { id: 'training', label: 'Certifications', icon: Award, href: '#training' },
  { id: 'volunteering', label: 'Leadership', icon: HeartHandshake, href: '#volunteering' },
  { id: 'contact', label: 'Contact', icon: Mail, href: '#contact' },
];

export const Navbar: React.FC<NavbarProps> = ({ activeSection }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[94%] max-w-6xl glass-soothing rounded-full px-5 py-2.5 shadow-2xl flex items-center justify-between">
      {/* Brand Logo */}
      <a href="#hero" className="flex items-center gap-3 group">
        <div className="w-9 h-9 rounded-full bg-sky-500/15 border border-sky-400/40 flex items-center justify-center font-mono text-sky-400 font-bold text-sm shadow-sm group-hover:scale-105 transition-transform">
          AM
        </div>
        <div className="hidden sm:flex flex-col">
          <span className="font-display text-sm font-bold text-text-primary tracking-tight">
            AHMED MABROUK
          </span>
          <span className="font-mono text-[10px] text-sky-400 font-medium">
            AI DEGREE • REACT SPECIALIST
          </span>
        </div>
      </a>

      {/* Desktop Navigation Links */}
      <nav className="hidden lg:flex items-center gap-1 font-mono text-xs">
        {NAV_ITEMS.map((item) => {
          const isActive = activeSection === item.id;
          return (
            <a
              key={item.id}
              href={item.href}
              className={`relative px-3.5 py-1.5 rounded-full transition-all duration-200 ${
                isActive
                  ? 'text-sky-400 font-semibold'
                  : 'text-text-muted hover:text-text-primary hover:bg-white/5'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="activePill"
                  className="absolute inset-0 bg-sky-500/15 border border-sky-400/30 rounded-full z-0"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
              <span className="relative z-10">{item.label}</span>
            </a>
          );
        })}
      </nav>

      {/* Action Controls */}
      <div className="flex items-center gap-3">
        <Link
          to="/resume"
          className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-mono text-text-muted hover:text-sky-400 border border-border-custom hover:border-sky-400/40 transition-colors"
          title="Print ATS Resume"
        >
          <FileText className="w-3.5 h-3.5 text-sky-400" />
          <span>Resume View</span>
        </Link>

        <div className="hidden sm:block">
          <ThemeToggle />
        </div>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 rounded-full bg-white/5 border border-border-custom text-sky-400"
          aria-label="Toggle Navigation"
        >
          {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="lg:hidden fixed top-16 left-0 right-0 z-40 mx-4 glass-soothing rounded-2xl p-4 space-y-3 text-xs font-mono shadow-2xl"
          >
            <nav className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center gap-3 px-4 py-2.5 rounded-xl ${
                      isActive ? 'bg-sky-500/20 text-sky-400 font-bold' : 'text-text-muted'
                    }`}
                  >
                    <Icon className="w-4 h-4 text-sky-400" />
                    <span>{item.label}</span>
                  </a>
                );
              })}
              <Link
                to="/resume"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-text-muted hover:text-sky-400"
              >
                <FileText className="w-4 h-4 text-sky-400" />
                <span>Resume View (/resume)</span>
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
