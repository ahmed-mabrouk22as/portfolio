import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Terminal,
  User,
  Briefcase,
  Cpu,
  FolderGit2,
  Award,
  HeartHandshake,
  Mail,
  FileText,
  PanelLeftClose,
  PanelLeftOpen,
  Menu,
  X,
} from 'lucide-react';
import { ThemeToggle } from '../common/ThemeToggle';
import { Link } from 'react-router-dom';

interface IndexRailProps {
  activeSection: string;
  isCollapsed: boolean;
  onToggleCollapse: () => void;
}

const NAV_ITEMS = [
  { id: 'hero', label: '00 // HERO', icon: Terminal, href: '#hero' },
  { id: 'about', label: '01 // ABOUT', icon: User, href: '#about' },
  { id: 'experience', label: '02 // EXPERIENCE', icon: Briefcase, href: '#experience' },
  { id: 'skills', label: '03 // SKILLS CONSOLE', icon: Cpu, href: '#skills' },
  { id: 'projects', label: '04 // PROJECTS', icon: FolderGit2, href: '#projects' },
  { id: 'training', label: '05 // TRAINING', icon: Award, href: '#training' },
  { id: 'volunteering', label: '06 // LEADERSHIP', icon: HeartHandshake, href: '#volunteering' },
  { id: 'contact', label: '07 // CONTACT', icon: Mail, href: '#contact' },
];

export const IndexRail: React.FC<IndexRailProps> = ({
  activeSection,
  isCollapsed,
  onToggleCollapse,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      {/* Top Left Floating Collapse Toggle Button for Desktop */}
      <button
        onClick={onToggleCollapse}
        className="hidden lg:flex fixed top-4 left-4 z-50 p-2.5 rounded-lg bg-bg-raised/90 border border-signal/40 text-signal hover:bg-signal/20 hover:scale-105 transition-all shadow-signal-glow backdrop-blur-xl items-center gap-2 font-mono text-xs"
        title={isCollapsed ? 'Expand Sidebar' : 'Collapse Sidebar'}
      >
        {isCollapsed ? (
          <>
            <PanelLeftOpen className="w-4 h-4 text-cyan-400" />
            <span className="text-[11px] font-bold">NAV MENU</span>
          </>
        ) : (
          <>
            <PanelLeftClose className="w-4 h-4 text-cyan-400" />
            <span className="text-[11px]">HIDE BAR</span>
          </>
        )}
      </button>

      {/* Desktop / Laptop Left Fixed Rail (Collapsible) */}
      <aside
        className={`hidden lg:flex flex-col fixed top-0 left-0 h-screen z-40 bg-bg-base/95 border-r border-border-custom backdrop-blur-2xl transition-all duration-300 p-4 justify-between ${
          isCollapsed ? 'w-16 pt-16' : 'w-64 pt-16'
        }`}
      >
        <div className="flex flex-col gap-6">
          {/* Header Branding */}
          {!isCollapsed && (
            <div className="flex items-center gap-3 px-2 py-3 border-b border-border-custom/60">
              <div className="w-8 h-8 rounded bg-signal/15 border border-signal/40 flex items-center justify-center font-mono text-signal font-bold text-sm shadow-signal-glow">
                AM
              </div>
              <div className="flex flex-col">
                <span className="font-display text-sm font-bold text-text-primary tracking-tight">
                  AHMED MABROUK
                </span>
                <span className="font-mono text-[10px] text-cyan-400">
                  AI ENGINEER & FRONT-END
                </span>
              </div>
            </div>
          )}

          {/* Directory Navigation Items */}
          <nav className="flex flex-col gap-1.5">
            {!isCollapsed && (
              <span className="px-2 text-[10px] font-mono text-text-muted uppercase tracking-widest mb-1">
                SYSTEM_DIRECTORY
              </span>
            )}
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  className={`group relative flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs font-mono transition-all duration-200 ${
                    isActive
                      ? 'bg-signal/20 text-signal border-l-2 border-signal font-bold shadow-signal-glow'
                      : 'text-text-muted hover:text-text-primary hover:bg-bg-raised/80'
                  }`}
                  title={isCollapsed ? item.label : undefined}
                >
                  <Icon
                    className={`w-4 h-4 shrink-0 ${
                      isActive ? 'text-signal' : 'text-text-muted group-hover:text-cyan-400'
                    }`}
                  />
                  {!isCollapsed && <span className="truncate tracking-wide">{item.label}</span>}

                  {/* Tooltip when collapsed */}
                  {isCollapsed && (
                    <span className="absolute left-14 bg-bg-raised text-text-primary text-[11px] font-mono px-3 py-1.5 rounded-md shadow-2xl border border-signal/40 opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity z-50 whitespace-nowrap">
                      {item.label}
                    </span>
                  )}
                </a>
              );
            })}
          </nav>
        </div>

        {/* Footer controls & resume view */}
        <div className="flex flex-col gap-2 pt-4 border-t border-border-custom">
          <Link
            to="/resume"
            className="flex items-center gap-2 px-3 py-2 text-xs font-mono text-text-muted hover:text-signal hover:bg-bg-raised/60 rounded-lg border border-border-custom transition-all w-full"
            title="Resume View"
          >
            <FileText className="w-3.5 h-3.5 text-signal" />
            {!isCollapsed && <span>PLAIN RESUME (/resume)</span>}
          </Link>
          {!isCollapsed && <ThemeToggle />}
        </div>
      </aside>

      {/* Mobile Top Header Toggle (<1024px) */}
      <div className="lg:hidden fixed top-3 left-3 right-3 z-50 bg-bg-raised/95 border border-signal/40 backdrop-blur-xl rounded-xl p-3 shadow-2xl flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded bg-signal/20 border border-signal/40 flex items-center justify-center font-mono text-signal font-bold text-xs">
            AM
          </div>
          <span className="font-display text-xs font-bold text-text-primary">
            AHMED MABROUK
          </span>
        </div>

        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="p-2 rounded-lg bg-bg-base border border-border-custom text-signal"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="lg:hidden fixed top-16 left-3 right-3 z-40 bg-bg-raised/98 border border-signal/40 backdrop-blur-2xl rounded-xl p-4 shadow-2xl space-y-3"
          >
            <nav className="flex flex-col gap-1 font-mono text-xs">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center gap-3 px-3 py-2.5 rounded-lg ${
                      isActive ? 'bg-signal/20 text-signal font-bold' : 'text-text-muted'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{item.label}</span>
                  </a>
                );
              })}
              <Link
                to="/resume"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-text-muted hover:text-signal"
              >
                <FileText className="w-4 h-4" />
                <span>RESUME VIEW (/resume)</span>
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
