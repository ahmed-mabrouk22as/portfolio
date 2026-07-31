import React from 'react';
import { Link } from 'react-router-dom';
import { PROJECTS, MILESTONES, SKILL_CATEGORIES, VOLUNTEERING, SOFT_SKILLS, PERSONAL_INFO } from '../data/portfolioData';
import { ArrowLeft, Printer, Mail, Globe, MapPin, Phone } from 'lucide-react';
import { Button } from '../components/common/Button';

export const Resume: React.FC = () => {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-bg-base text-text-primary py-12 px-6 lg:px-12 print:bg-white print:text-black">
      <div className="max-w-4xl mx-auto space-y-8 print:space-y-4">
        {/* Navigation Controls (Hidden in Print) */}
        <div className="flex items-center justify-between print:hidden">
          <Link to="/" className="inline-flex items-center gap-2 text-xs font-mono text-signal hover:underline">
            <ArrowLeft className="w-4 h-4" /> RETURN TO INTERACTIVE PORTFOLIO
          </Link>
          <Button variant="primary" size="sm" onClick={handlePrint} icon={<Printer className="w-4 h-4" />}>
            PRINT CV / SAVE AS PDF
          </Button>
        </div>

        {/* ATS-Friendly CV Header */}
        <div className="border-b border-border-custom pb-6 space-y-2 print:border-black">
          <h1 className="font-display text-4xl font-bold tracking-tight print:text-3xl">
            {PERSONAL_INFO.name}
          </h1>
          <p className="font-mono text-sm text-signal print:text-black font-semibold">
            {PERSONAL_INFO.title}
          </p>

          <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-text-muted print:text-black pt-1">
            <span className="flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5" /> {PERSONAL_INFO.location}
            </span>
            <span className="flex items-center gap-1">
              <Phone className="w-3.5 h-3.5" /> {PERSONAL_INFO.phone}
            </span>
            <span className="flex items-center gap-1">
              <Mail className="w-3.5 h-3.5" /> {PERSONAL_INFO.email}
            </span>
          </div>
        </div>

        {/* Professional Summary */}
        <div className="space-y-2">
          <h2 className="text-xs font-mono text-signal uppercase tracking-wider print:text-black font-bold">
            PROFESSIONAL SUMMARY
          </h2>
          <p className="text-xs font-body text-text-muted leading-relaxed print:text-black">
            {PERSONAL_INFO.summary}
          </p>
        </div>

        {/* Technical Skills */}
        <div className="space-y-3">
          <h2 className="text-xs font-mono text-signal uppercase tracking-wider print:text-black font-bold">
            TECHNICAL SKILLS
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono">
            {SKILL_CATEGORIES.map((cat) => (
              <div key={cat.id} className="p-3 rounded border border-border-custom bg-bg-raised/40 print:bg-white print:border-gray-300">
                <span className="font-bold text-text-primary print:text-black block mb-1">
                  {cat.name}:
                </span>
                <span className="text-text-muted print:text-black">
                  {cat.skills.map((s) => s.name).join(', ')}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Freelance Experience */}
        <div className="space-y-3">
          <h2 className="text-xs font-mono text-signal uppercase tracking-wider print:text-black font-bold">
            FREELANCE EXPERIENCE
          </h2>
          <div className="p-4 rounded border border-border-custom bg-bg-raised/30 print:bg-white print:border-gray-300 space-y-2">
            <div className="flex justify-between font-mono text-xs font-bold">
              <span>Front-End Developer (React.js) — Freelance</span>
              <span className="text-signal print:text-black">2024 – Present (2 Years)</span>
            </div>
            <ul className="list-disc list-inside text-xs font-body text-text-muted space-y-1 print:text-black">
              <li>Designed and developed multiple responsive websites and web applications for individual and small-business clients using React.js and Tailwind CSS/Bootstrap.</li>
              <li>Converted Figma/UI design mockups into pixel-perfect, reusable React components.</li>
              <li>Built and integrated RESTful APIs into front-end applications, handling state management with Redux and Context API.</li>
              <li>Delivered e-commerce storefronts, landing pages, admin dashboards, and portfolio websites end-to-end.</li>
              <li>Communicated directly with clients to gather requirements, provide progress updates, and ensure on-time delivery.</li>
              <li>Optimized application performance and ensured cross-browser and mobile responsiveness.</li>
            </ul>
          </div>
        </div>

        {/* Key Projects */}
        <div className="space-y-3">
          <h2 className="text-xs font-mono text-signal uppercase tracking-wider print:text-black font-bold">
            KEY PROJECTS
          </h2>
          <div className="space-y-3">
            {PROJECTS.map((p) => (
              <div key={p.id} className="p-3.5 rounded border border-border-custom bg-bg-raised/20 print:bg-white print:border-gray-300 space-y-1.5">
                <div className="flex justify-between font-mono text-xs font-bold">
                  <span>{p.title}</span>
                  <span className="text-text-muted print:text-black">{p.period}</span>
                </div>
                <div className="text-[11px] font-mono text-signal print:text-black">
                  {p.subtitle}
                </div>
                <ul className="list-disc list-inside text-xs font-body text-text-muted space-y-0.5 print:text-black">
                  {p.cvBullets.map((bullet, idx) => (
                    <li key={idx}>{bullet}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Training & Certifications */}
        <div className="space-y-3">
          <h2 className="text-xs font-mono text-signal uppercase tracking-wider print:text-black font-bold">
            TRAINING & CERTIFICATIONS
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono">
            {MILESTONES.filter((m) => m.type === 'training' || m.type === 'certification').map((m) => (
              <div key={m.id} className="p-2.5 rounded border border-border-custom bg-bg-raised/20 print:bg-white print:border-gray-300">
                <span className="font-bold text-text-primary print:text-black block">{m.title}</span>
                <span className="text-text-muted print:text-black">{m.institution} ({m.year})</span>
              </div>
            ))}
          </div>
        </div>

        {/* Soft Skills */}
        <div className="space-y-3">
          <h2 className="text-xs font-mono text-signal uppercase tracking-wider print:text-black font-bold">
            SOFT SKILLS
          </h2>
          <ul className="list-disc list-inside text-xs font-body text-text-muted space-y-1 print:text-black">
            {SOFT_SKILLS.map((ss, idx) => (
              <li key={idx}>
                <strong>{ss.name}:</strong> {ss.description}
              </li>
            ))}
          </ul>
        </div>

        {/* Volunteer Experience */}
        <div className="space-y-3">
          <h2 className="text-xs font-mono text-signal uppercase tracking-wider print:text-black font-bold">
            VOLUNTEER EXPERIENCE (8 YEARS CONTINUOUS)
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono">
            {VOLUNTEERING.map((v) => (
              <div key={v.id} className="p-2.5 rounded border border-border-custom bg-bg-raised/20 print:bg-white print:border-gray-300">
                <span className="font-bold text-text-primary print:text-black block">{v.role} — {v.organization}</span>
                <span className="text-text-muted print:text-black">{v.period}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Education & Languages */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 border-t border-border-custom pt-4 print:border-black">
          <div>
            <h2 className="text-xs font-mono text-signal uppercase tracking-wider print:text-black font-bold mb-2">
              EDUCATION
            </h2>
            <div className="text-xs font-mono text-text-muted print:text-black">
              <span className="font-bold text-text-primary print:text-black block">Bachelor's Degree in Artificial Intelligence</span>
              <span>Faculty of Computers and Artificial Intelligence, Beni Suef National University</span>
              <span className="block text-signal print:text-black mt-1 font-semibold">Batch Leader (Student Representative)</span>
            </div>
          </div>

          <div>
            <h2 className="text-xs font-mono text-signal uppercase tracking-wider print:text-black font-bold mb-2">
              LANGUAGES
            </h2>
            <ul className="text-xs font-mono text-text-muted print:text-black space-y-1">
              <li>• Arabic — Native</li>
              <li>• English — Very Good (Professional Working Proficiency)</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
