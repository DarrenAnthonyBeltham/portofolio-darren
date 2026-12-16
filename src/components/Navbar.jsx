import React, { useState, useEffect } from 'react';
import {
  Menu,
  X,
  ArrowUpRight,
  Search,
  Pause,
  Play,
  Volume2,
  VolumeX,
} from 'lucide-react';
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

export default function Navbar({
  onOpenCommandPalette,
  motionPaused = false,
  onToggleMotion,
  soundEnabled = false,
  onToggleSound,
}) {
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
    <header className="sticky top-0 z-50 w-full bg-paper/90 backdrop-blur-md border-b border-ink/10">
      <nav
        aria-label="Primary navigation"
        className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 h-16 flex items-center justify-between gap-4"
      >
        <button
          type="button"
          onClick={() => scrollTo('hero')}
          className="flex items-center gap-2.5 text-left group focus:outline-none focus-visible:ring-2 focus-visible:ring-ink"
        >
          <span className="font-display font-bold text-base sm:text-[17px] tracking-[-0.02em] text-ink">
            {PROFILE.shortName}
          </span>
          <span className="hidden sm:inline-block font-mono text-[11px] text-ink-muted border-l border-ink/15 pl-2.5">
            Vol. 26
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
                className={`relative py-1 text-[13px] font-medium transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-ink ${
                  isActive ? 'text-ink' : 'text-ink-muted hover:text-ink'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute -bottom-1 left-0 right-0 h-[1.5px] bg-accent origin-left transition-transform duration-200 ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </button>
            );
          })}
        </div>

        <div className="hidden md:flex items-center gap-2.5 lg:gap-3.5">
          <span
            className="hidden xl:inline font-mono text-[11px] uppercase tracking-wider text-ink-muted tabular-nums"
            title="Jakarta local time"
          >
            JKT {jakartaTime} WIB
          </span>
          {onToggleMotion && (
            <button
              type="button"
              onClick={onToggleMotion}
              aria-label={motionPaused ? 'Play background motion' : 'Pause background motion'}
              title={motionPaused ? 'Play Motion' : 'Pause Motion'}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 border border-ink/15 bg-cream font-mono text-[10px] uppercase tracking-wider text-ink-muted hover:border-ink hover:text-ink transition-colors"
            >
              {motionPaused ? (
                <Play className="w-3 h-3 text-accent" aria-hidden="true" />
              ) : (
                <Pause className="w-3 h-3" aria-hidden="true" />
              )}
              <span className="hidden lg:inline">
                {motionPaused ? 'Play Motion' : 'Pause Motion'}
              </span>
            </button>
          )}
          {onToggleSound && (
            <button
              type="button"
              onClick={onToggleSound}
              aria-label={soundEnabled ? 'Mute interactive synth sound' : 'Enable interactive synth sound'}
              title={soundEnabled ? 'Sound On' : 'Sound Off'}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 border font-mono text-[10px] uppercase tracking-wider transition-colors ${
                soundEnabled
                  ? 'border-accent bg-accent/10 text-ink'
                  : 'border-ink/15 bg-cream text-ink-muted hover:border-ink hover:text-ink'
              }`}
            >
              {soundEnabled ? (
                <Volume2 className="w-3 h-3 text-accent" aria-hidden="true" />
              ) : (
                <VolumeX className="w-3 h-3" aria-hidden="true" />
              )}
              <span className="hidden xl:inline">
                {soundEnabled ? 'Sound On' : 'Sound Off'}
              </span>
            </button>
          )}
          {onOpenCommandPalette && (
            <button
              type="button"
              onClick={onOpenCommandPalette}
              aria-label="Open command palette"
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 border border-ink/15 bg-cream font-mono text-[11px] text-ink-muted hover:border-ink hover:text-ink transition-colors"
            >
              <Search className="w-3 h-3" aria-hidden="true" />
              <span>⌘K</span>
            </button>
          )}
          <a
            href={PROFILE.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-[13px] font-medium text-ink hover:text-accent transition-colors pl-1"
          >
            Resume
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={() => scrollTo('contact')}
            className="px-4 py-2 text-[12px] font-medium tracking-wide bg-ink text-paper hover:bg-accent transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-ink"
          >
            Contact
          </button>
        </div>

        <div className="flex md:hidden items-center gap-1.5">
          {onToggleMotion && (
            <button
              type="button"
              onClick={onToggleMotion}
              aria-label={motionPaused ? 'Play background motion' : 'Pause background motion'}
              className="inline-flex items-center justify-center w-11 h-11 border border-ink/15 text-ink hover:bg-stone-surface transition-colors"
            >
              {motionPaused ? (
                <Play className="w-4 h-4 text-accent" />
              ) : (
                <Pause className="w-4 h-4" />
              )}
            </button>
          )}
          {onOpenCommandPalette && (
            <button
              type="button"
              onClick={onOpenCommandPalette}
              aria-label="Open command palette"
              className="inline-flex items-center justify-center w-11 h-11 border border-ink/15 text-ink hover:bg-stone-surface transition-colors"
            >
              <Search className="w-4 h-4" />
            </button>
          )}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex items-center justify-center w-11 h-11 border border-ink/15 text-ink hover:bg-stone-surface transition-colors"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div className="md:hidden overflow-hidden border-t border-ink/10 bg-paper">
            <div className="px-5 py-6 flex flex-col gap-4">
              {NAV_ITEMS.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollTo(item.id)}
                  className="flex items-center justify-between py-2 border-b border-ink/10 text-left font-display text-xl font-semibold text-ink"
                >
                  <span>{item.label}</span>
                  <span className="font-mono text-xs text-ink-muted">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </button>
              ))}
              {(onToggleMotion || onToggleSound) && (
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  {onToggleMotion && (
                    <button
                      type="button"
                      onClick={onToggleMotion}
                      className="inline-flex items-center gap-1.5 px-3 py-2.5 min-h-[44px] border border-ink/15 bg-cream font-mono text-[11px] uppercase tracking-wider text-ink"
                    >
                      {motionPaused ? (
                        <Play className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
                      ) : (
                        <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                      )}
                      {motionPaused ? 'Play Motion' : 'Pause Motion'}
                    </button>
                  )}
                  {onToggleSound && (
                    <button
                      type="button"
                      onClick={onToggleSound}
                      className={`inline-flex items-center gap-1.5 px-3 py-2.5 min-h-[44px] border font-mono text-[11px] uppercase tracking-wider ${
                        soundEnabled
                          ? 'border-accent bg-accent/10 text-ink'
                          : 'border-ink/15 bg-cream text-ink-muted'
                      }`}
                    >
                      {soundEnabled ? (
                        <Volume2 className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
                      ) : (
                        <VolumeX className="w-3.5 h-3.5" aria-hidden="true" />
                      )}
                      {soundEnabled ? 'Sound On' : 'Sound Off'}
                    </button>
                  )}
                </div>
              )}
              <div className="pt-2 flex items-center justify-between gap-4">
                <a
                  href={PROFILE.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 py-2 text-sm font-medium text-ink"
                >
                  Download Resume
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={() => scrollTo('contact')}
                  className="px-4 py-3 min-h-[44px] text-xs font-medium bg-ink text-paper"
                >
                  Get in Touch
                </button>
              </div>
            </div>
        </div>
      )}
    </header>
  );
}
