import React, { useEffect, useState } from 'react';
import { LoadingScreen } from '../components/loading/LoadingScreen';
import { Navbar } from '../components/nav/Navbar';
import { HeroSection } from '../components/hero/HeroSection';
import { AboutSection } from '../components/about/AboutSection';
import { ExperienceSection } from '../components/experience/ExperienceSection';
import { SkillsConsole } from '../components/skills/SkillsConsole';
import { ProjectsSection } from '../components/projects/ProjectsSection';
import { TrainingSection } from '../components/training/TrainingSection';
import { VolunteeringSection } from '../components/volunteering/VolunteeringSection';
import { ContactSection } from '../components/contact/ContactSection';
import { Footer } from '../components/footer/Footer';
import { CursorFollower } from '../components/common/CursorFollower';
import Lenis from 'lenis';

export const Home: React.FC = () => {
  const [loadingComplete, setLoadingComplete] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    // Disable browser default scroll restoration on page refresh
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }

    // Instantly reset scroll to top of page (0, 0) on refresh/mount
    window.scrollTo(0, 0);

    // Clean hash URL from address bar if present
    if (window.location.hash && window.location.hash !== '#hero') {
      window.history.replaceState(null, '', window.location.pathname);
    }

    // 100% Authentic Zero-Based Visitor & Device Tracker
    try {
      const currentVisits = parseInt(localStorage.getItem('portfolio_total_visits') || '0', 10);
      const newVisits = currentVisits + 1;
      localStorage.setItem('portfolio_total_visits', newVisits.toString());

      if (!localStorage.getItem('portfolio_unique_visitor_id')) {
        localStorage.setItem('portfolio_unique_visitor_id', 'uv-' + Date.now());
        const currentUniques = parseInt(localStorage.getItem('portfolio_unique_visitors') || '0', 10);
        localStorage.setItem('portfolio_unique_visitors', (currentUniques + 1).toString());
      }

      // Track Real Device Type
      const ua = navigator.userAgent;
      let device = 'desktop';
      if (/tablet|ipad|playbook|silk/i.test(ua)) {
        device = 'tablet';
      } else if (/Mobile|Android|iP(hone|od)|IEMobile|BlackBerry|Kindle/i.test(ua)) {
        device = 'mobile';
      }
      const deviceCountKey = `portfolio_device_${device}`;
      const count = parseInt(localStorage.getItem(deviceCountKey) || '0', 10);
      localStorage.setItem(deviceCountKey, (count + 1).toString());
    } catch (e) {
      console.warn('Analytics tracking error', e);
    }

    // Initialize Lenis smooth scroll
    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });

    let rafId: number;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    // IntersectionObserver scrollspy
    const sections = ['hero', 'about', 'experience', 'skills', 'projects', 'training', 'volunteering', 'contact'];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.25 }
    );

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      observer.disconnect();
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-bg-base text-text-primary overflow-x-hidden selection:bg-sky-500 selection:text-white">
      {/* Glowing Ethereal Mouse Spotlight */}
      <CursorFollower />

      {/* Deterministic Loading Screen */}
      {!loadingComplete && (
        <LoadingScreen onComplete={() => setLoadingComplete(true)} />
      )}

      {/* Top Floating Glass Navbar */}
      <Navbar activeSection={activeSection} />

      <main className="w-full">
        <HeroSection />
        <AboutSection />
        <ExperienceSection />
        <SkillsConsole />
        <ProjectsSection />
        <TrainingSection />
        <VolunteeringSection />
        <ContactSection />
        <Footer />
      </main>
    </div>
  );
};
