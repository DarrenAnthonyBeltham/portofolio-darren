import React, { lazy, Suspense, useEffect, useState } from 'react';
import { ArrowDownRight, ArrowUpRight, FileText } from 'lucide-react';
import {
  HERO_METRICS,
  INTERACTIVE_TECH_NODES,
  PROFILE,
} from '../data/portfolioData';

const SystemStage3D = lazy(() => import('./SystemStage3D'));

function StageSkeleton({ onInteract }) {
  return (
    <div
      onPointerEnter={onInteract}
      onClick={onInteract}
      className="w-full bg-ink text-paper border border-ink shadow-xl cursor-pointer"
      style={{ contain: 'layout style' }}
      aria-label="Interactive 3D tech stack preview"
    >
      <div className="h-11 px-2.5 sm:px-4 border-b border-white/10 flex items-center justify-between gap-1.5 overflow-hidden">
        <div className="inline-flex items-center bg-white/[0.05] p-0.5 border border-white/10 shrink-0">
          <span className="px-2 sm:px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.08em] whitespace-nowrap bg-paper text-ink font-medium">
            <span className="hidden sm:inline">01 · </span>Matrix
          </span>
          <span className="px-2 sm:px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.08em] whitespace-nowrap text-ink-soft">
            <span className="hidden sm:inline">02 · </span>Layers
          </span>
          <span className="px-2 sm:px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.08em] whitespace-nowrap text-ink-soft">
            <span className="hidden sm:inline">03 · </span>Vinyl
          </span>
        </div>
        <span className="font-mono text-[10px] uppercase tracking-wider text-accent-soft whitespace-nowrap shrink-0">
          3D Ready
        </span>
      </div>
      <div className="relative h-[300px] sm:h-[360px] md:h-[400px] lg:h-[430px] flex flex-col items-center justify-center px-6 overflow-hidden">
        <div className="pointer-events-none absolute top-3 left-3 sm:left-4 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-soft/85">
          Studio Synth Tech Matrix
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute w-[250px] h-[250px] sm:w-[310px] sm:h-[310px] rounded-full border border-white/[0.07] flex items-center justify-center"
        >
          <div className="w-[74%] h-[74%] rounded-full border border-accent-strong/25" />
        </div>
        <div className="relative z-10 grid grid-cols-3 gap-2.5 w-full max-w-[290px]">
          {INTERACTIVE_TECH_NODES.map((node, idx) => (
            <div
              key={node.id}
              className={`px-2 py-3 border text-center font-mono text-[10px] uppercase tracking-wider ${
                idx === 0
                  ? 'border-accent-strong/80 bg-[#291C18] text-paper'
                  : 'border-white/12 bg-[#1E1E1C] text-ink-faint'
              }`}
            >
              {node.shortLabel}
            </div>
          ))}
        </div>
        <span className="relative z-10 mt-5 font-mono text-[10px] uppercase tracking-[0.16em] text-accent-soft">
          Tap or Scroll to Launch 3D Stage
        </span>
      </div>
      <div className="px-3 sm:px-4 py-3.5 border-t border-white/10 bg-charcoal-raised space-y-3">
        <div className="h-[68px] sm:h-[56px] overflow-hidden flex flex-wrap items-start gap-1.5 content-start">
          {INTERACTIVE_TECH_NODES.map((node, idx) => (
            <span
              key={node.id}
              className={`px-2 py-1 font-mono text-[10px] uppercase tracking-wider border whitespace-nowrap ${
                idx === 0
                  ? 'border-accent-strong bg-accent-strong/15 text-paper'
                  : 'border-white/12 text-ink-soft'
              }`}
            >
              {node.shortLabel}
            </span>
          ))}
        </div>
        <div className="h-[68px] pt-2 border-t border-white/10 flex flex-col justify-center gap-0.5 overflow-hidden">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold text-paper truncate">
              {INTERACTIVE_TECH_NODES[0].label}
            </span>
            <span className="font-mono text-[10px] uppercase tracking-wider text-accent-soft whitespace-nowrap shrink-0">
              Filter Work ↓
            </span>
          </div>
          <p className="font-mono text-[10px] text-ink-faint truncate">
            {INTERACTIVE_TECH_NODES[0].projects}
          </p>
          <p className="text-[11px] text-ink-soft leading-snug truncate">
            {INTERACTIVE_TECH_NODES[0].detail}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function Hero({
  onFilterByTech,
  onSelectProject,
  motionPaused = false,
  soundEnabled = false,
}) {
  const [stageReady, setStageReady] = useState(false);

  useEffect(() => {
    let activated = false;
    const activate = () => {
      if (activated) return;
      activated = true;
      setStageReady(true);
    };

    // Any real user interaction (touch, click, mouse move, scroll, keypress)
    // immediately boots the full 3D WebGL stage.
    const onFirstGesture = () => activate();
    window.addEventListener('pointerdown', onFirstGesture, { passive: true, once: true });
    window.addEventListener('touchstart', onFirstGesture, { passive: true, once: true });
    window.addEventListener('mousemove', onFirstGesture, { passive: true, once: true });
    window.addEventListener('keydown', onFirstGesture, { passive: true, once: true });
    window.addEventListener('scroll', onFirstGesture, { passive: true, once: true });

    // On desktop viewports, also auto-hydrate after idle; on mobile/tablet,
    // wait for first user gesture so initial mobile CPU TBT stays near 0 ms.
    let idleId = null;
    let timerId = null;
    const isDesktop = typeof window !== 'undefined' && window.innerWidth >= 1024;
    if (isDesktop) {
      if ('requestIdleCallback' in window) {
        idleId = window.requestIdleCallback(activate, { timeout: 1800 });
      } else {
        timerId = window.setTimeout(activate, 1000);
      }
    }

    return () => {
      window.removeEventListener('pointerdown', onFirstGesture);
      window.removeEventListener('touchstart', onFirstGesture);
      window.removeEventListener('mousemove', onFirstGesture);
      window.removeEventListener('keydown', onFirstGesture);
      window.removeEventListener('scroll', onFirstGesture);
      if (idleId !== null && 'cancelIdleCallback' in window) {
        window.cancelIdleCallback(idleId);
      }
      if (timerId !== null) window.clearTimeout(timerId);
    };
  }, []);

  const scrollToWork = () => {
    const el = document.getElementById('work');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="relative w-full border-b border-ink/12 bg-paper/82"
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 pt-8 sm:pt-12 pb-14 sm:pb-20">
        <div className="flex flex-wrap items-center justify-between gap-3 sm:gap-4 pb-5 border-b border-ink/15 font-mono text-[11px] uppercase tracking-[0.13em] text-ink-muted">
          <div className="flex flex-wrap items-center gap-x-3 sm:gap-x-4 gap-y-1">
            <span className="px-1.5 py-0.5 bg-ink text-paper text-[10px] tracking-[0.14em]">
              EDITION 2026
            </span>
            <span className="text-ink font-medium">{PROFILE.role}</span>
            <span aria-hidden="true" className="text-ink/25">/</span>
            <span>{PROFILE.location}</span>
          </div>
          <div className="flex items-center gap-2 text-ink">
            <span
              className="w-2 h-2 rounded-full bg-success shrink-0"
              aria-hidden="true"
            />
            <span>Side A · Available for select roles &amp; collaborations</span>
          </div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 pt-10 sm:pt-14 pb-12 sm:pb-16 items-center">
          <div className="lg:col-span-7 flex flex-col justify-between gap-7 sm:gap-8">
            <h1 className="font-display font-bold text-[clamp(2.25rem,1.25rem+3.8vw,4.75rem)] leading-[0.98] tracking-[-0.035em] text-ink max-w-[15ch]">
              Engineering{' '}
              <span className="font-serif italic font-normal tracking-[-0.01em] text-ink">
                refined
              </span>{' '}
              web systems built for speed &amp; scale.
            </h1>

            <p className="text-base sm:text-lg leading-[1.65] text-ink/85 max-w-xl">
              I&apos;m <strong className="font-semibold text-ink">{PROFILE.name}</strong>, a
              full-stack developer building fast web infrastructure, AI-powered
              products, and client-side systems. Most recently, I led the from-scratch 0-to-1
              rebuild of <strong className="font-semibold text-ink">ScaleOcean</strong>&apos;s
              Next.js and Headless WordPress platform, after optimizing high-traffic regional sites
              at <strong className="font-semibold text-ink">HashMicro</strong>.
            </p>

            <div className="flex flex-wrap items-center gap-3 sm:gap-4">
              <button
                type="button"
                onClick={scrollToWork}
                className="inline-flex items-center gap-2 px-5 py-3 min-h-[44px] bg-ink text-paper text-sm font-medium hover:bg-accent transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-ink"
              >
                Explore Selected Work
                <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 min-h-[44px] border border-ink/25 bg-cream/95 text-ink text-sm font-medium hover:border-ink transition-colors duration-200"
              >
                <FileText className="w-4 h-4 text-ink-muted" aria-hidden="true" />
                Download CV
              </a>

              <div className="flex items-center gap-5 pl-1 sm:pl-3">
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 py-2 text-sm font-medium text-ink-muted hover:text-ink transition-colors"
                >
                  GitHub
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 py-2 text-sm font-medium text-ink-muted hover:text-ink transition-colors"
                >
                  LinkedIn
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
          <div className="lg:col-span-5" style={{ contain: 'layout style' }}>
            {stageReady ? (
              <Suspense fallback={<StageSkeleton />}>
                <SystemStage3D
                  onFilterByTech={onFilterByTech}
                  onSelectProject={onSelectProject}
                  motionPaused={motionPaused}
                  soundEnabled={soundEnabled}
                />
              </Suspense>
            ) : (
              <StageSkeleton onInteract={() => setStageReady(true)} />
            )}
          </div>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 border-t border-l border-ink/12 bg-cream/95">
          {HERO_METRICS.map((item) => (
            <div
              key={item.label}
              className="p-5 sm:p-6 border-r border-b border-ink/12 flex flex-col justify-between gap-2"
            >
              <div className="font-display font-bold text-2xl sm:text-3xl tracking-[-0.03em] text-ink tabular-nums">
                {item.value}
              </div>
              <div>
                <div className="text-xs font-semibold text-ink">
                  {item.label}
                </div>
                <div className="text-[11px] leading-snug text-ink-muted mt-0.5">
                  {item.detail}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
