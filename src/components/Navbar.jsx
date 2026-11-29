import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight, Search } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const NAV_ITEMS = [
  { id: 'work', label: 'Work' },
  { id: 'experience', label: 'Experience' },
  { id: 'archive', label: 'Archive' },
  { id: 'capabilities', label: 'Capabilities' },
  { id: 'about', label: 'About' },
];

const formatJakartaTime = () => {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Jakarta',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(new Date());
  } catch {
    return '--:--';
  }
};

export default function Navbar({ onOpenCommandPalette }) {
  const [activeSection, setActiveSection] = useState('hero');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [jakartaTime, setJakartaTime] = useState(formatJakartaTime);

  useEffect(() => {
    const interval = setInterval(() => {
      setJakartaTime(formatJakartaTime());
    }, 30000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const sectionIds = ['hero', ...NAV_ITEMS.map((item) => item.id), 'contact'];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (!elements.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.25, 0.5] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const scrollTo = (id) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-[#F4F2EC]/90 backdrop-blur-md border-b border-[#141413]/10">
      <nav
        aria-label="Primary navigation"
        className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 h-16 flex items-center justify-between gap-4"
      >
        <button
          type="button"
          onClick={() => scrollTo('hero')}
          className="flex items-center gap-2.5 text-left group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#141413]"
        >
          <span className="font-display font-bold text-base sm:text-[17px] tracking-[-0.02em] text-[#141413]">
            {PROFILE.shortName}
          </span>
          <span className="hidden sm:inline-block font-mono text-[11px] text-[#5A5852] border-l border-[#141413]/15 pl-2.5">
            Portfolio
          </span>
        </button>

        <div className="hidden md:flex items-center gap-7 lg:gap-9">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollTo(item.id)}
                className={`relative py-1 text-[13px] font-medium transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#141413] ${
                  isActive ? 'text-[#141413]' : 'text-[#5A5852] hover:text-[#141413]'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="navActiveDot"
                    className="absolute -bottom-1 left-0 right-0 h-[1.5px] bg-[#B8432A]"
                    transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  />
                )}
              </button>
            );
          })}
        </div>

        <div className="hidden md:flex items-center gap-4">
          <span
            className="hidden xl:inline font-mono text-[11px] uppercase tracking-wider text-[#5A5852] tabular-nums"
            title="Jakarta local time"
          >
            JKT {jakartaTime} WIB
          </span>
          {onOpenCommandPalette && (
            <button
              type="button"
              onClick={onOpenCommandPalette}
              aria-label="Open command palette"
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 border border-[#141413]/15 bg-[#FAF9F5] font-mono text-[11px] text-[#5A5852] hover:border-[#141413] hover:text-[#141413] transition-colors"
            >
              <Search className="w-3 h-3" aria-hidden="true" />
              <span>⌘K</span>
            </button>
          )}
          <a
            href={PROFILE.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-[13px] font-medium text-[#141413] hover:text-[#B8432A] transition-colors"
          >
            Resume
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={() => scrollTo('contact')}
            className="px-4 py-2 text-[12px] font-medium tracking-wide bg-[#141413] text-[#F4F2EC] hover:bg-[#B8432A] transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#141413]"
          >
            Contact
          </button>
        </div>

        <div className="flex md:hidden items-center gap-2">
          {onOpenCommandPalette && (
            <button
              type="button"
              onClick={onOpenCommandPalette}
              aria-label="Open command palette"
              className="inline-flex items-center justify-center w-10 h-10 border border-[#141413]/15 text-[#141413] hover:bg-[#EAE6DC] transition-colors"
            >
              <Search className="w-4 h-4" />
            </button>
          )}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex items-center justify-center w-10 h-10 border border-[#141413]/15 text-[#141413] hover:bg-[#EAE6DC] transition-colors"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden overflow-hidden border-t border-[#141413]/10 bg-[#F4F2EC]"
          >
            <div className="px-5 py-6 flex flex-col gap-4">
              {NAV_ITEMS.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollTo(item.id)}
                  className="flex items-center justify-between py-2 border-b border-[#141413]/10 text-left font-display text-xl font-semibold text-[#141413]"
                >
                  <span>{item.label}</span>
                  <span className="font-mono text-xs text-[#5A5852]">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </button>
              ))}
              <div className="pt-2 flex items-center justify-between gap-4">
                <a
                  href={PROFILE.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#141413]"
                >
                  Download Resume
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={() => scrollTo('contact')}
                  className="px-4 py-2.5 text-xs font-medium bg-[#141413] text-[#F4F2EC]"
                >
                  Get in Touch
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
