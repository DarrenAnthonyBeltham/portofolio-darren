import React, { lazy, Suspense } from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, FileText } from 'lucide-react';
import { PROFILE, HERO_METRICS } from '../data/portfolioData';

const SystemStage3D = lazy(() => import('./SystemStage3D'));

const EASE = [0.22, 1, 0.36, 1];

function StageSkeleton() {
  return (
    <div
      className="w-full bg-[#141413] text-[#F4F2EC] border border-[#141413]"
      aria-label="Loading interactive 3D tech stack"
    >
      <div className="h-11 px-4 border-b border-white/10 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="h-5 w-24 bg-white/10" />
          <div className="h-5 w-24 bg-white/[0.05]" />
        </div>
        <div className="h-4 w-16 bg-white/[0.06]" />
      </div>
      <div className="h-[330px] sm:h-[380px] lg:h-[410px] flex items-center justify-center">
        <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#A3A098]">
          Initializing WebGL Stage…
        </span>
      </div>
      <div className="px-4 py-3.5 border-t border-white/10 bg-[#181817] space-y-3">
        <div className="min-h-[54px] flex flex-wrap gap-1.5 content-start">
          {Array.from({ length: 6 }).map((_, idx) => (
            <div key={idx} className="h-6 w-14 bg-white/[0.06]" />
          ))}
        </div>
        <div className="h-[68px] pt-2 border-t border-white/10 flex flex-col justify-center gap-2">
          <div className="h-3 w-28 bg-white/10" />
          <div className="h-2.5 w-48 bg-white/[0.06]" />
        </div>
      </div>
    </div>
  );
}

export default function Hero({ onFilterByTech }) {
  const scrollToWork = () => {
    const el = document.getElementById('work');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="relative w-full border-b border-[#141413]/12 bg-[#F4F2EC]"
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 pt-8 sm:pt-12 pb-14 sm:pb-20">
        {/* Top Metadata Rail */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EASE }}
          className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#141413]/12 font-mono text-[11px] uppercase tracking-[0.14em] text-[#5A5852]"
        >
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span className="text-[#141413] font-medium">{PROFILE.role}</span>
            <span aria-hidden="true" className="text-[#141413]/25">/</span>
            <span>{PROFILE.location}</span>
          </div>
          <div className="flex items-center gap-2 text-[#141413]">
            <span
              className="w-2 h-2 rounded-full bg-[#1F6F4A] shrink-0"
              aria-hidden="true"
            />
            <span>Available for select roles &amp; collaborations</span>
          </div>
        </motion.div>

        {/* Main 12-Column Editorial + Interactive 3D Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 pt-10 sm:pt-14 pb-12 sm:pb-16 items-center">
          {/* Left Editorial Statement & Actions */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.06, ease: EASE }}
            className="lg:col-span-7 flex flex-col justify-between gap-8"
          >
            <h1 className="font-display font-bold text-[clamp(2.5rem,5.4vw,4.9rem)] leading-[0.98] tracking-[-0.035em] text-[#141413] max-w-[15ch]">
              Engineering{' '}
              <span className="font-serif italic font-normal tracking-[-0.01em] text-[#141413]">
                refined
              </span>{' '}
              web systems built for speed &amp; scale.
            </h1>

            <p className="text-base sm:text-lg leading-[1.65] text-[#141413]/85 max-w-xl">
              I&apos;m <strong className="font-semibold text-[#141413]">{PROFILE.name}</strong>, a
              full-stack developer building fast web infrastructure, AI-powered
              products, and client-side systems. Most recently, I led the from-scratch 0-to-1
              rebuild of <strong className="font-semibold text-[#141413]">ScaleOcean</strong>&apos;s
              Next.js and Headless WordPress platform, after optimizing high-traffic regional sites
              at <strong className="font-semibold text-[#141413]">HashMicro</strong>.
            </p>

            <div className="flex flex-wrap items-center gap-3 sm:gap-4">
              <button
                type="button"
                onClick={scrollToWork}
                className="inline-flex items-center gap-2 px-5 py-3 bg-[#141413] text-[#F4F2EC] text-sm font-medium hover:bg-[#B8432A] transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#141413]"
              >
                Explore Selected Work
                <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 border border-[#141413]/25 bg-[#FAF9F5] text-[#141413] text-sm font-medium hover:border-[#141413] transition-colors duration-200"
              >
                <FileText className="w-4 h-4 text-[#5A5852]" aria-hidden="true" />
                Download CV
              </a>

              <div className="flex items-center gap-5 pl-1 sm:pl-3">
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sm font-medium text-[#5A5852] hover:text-[#141413] transition-colors"
                >
                  GitHub
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sm font-medium text-[#5A5852] hover:text-[#141413] transition-colors"
                >
                  LinkedIn
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Lazy-Loaded Three.js System Instrument */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.14, ease: EASE }}
            className="lg:col-span-5"
          >
            <Suspense fallback={<StageSkeleton />}>
              <SystemStage3D onFilterByTech={onFilterByTech} />
            </Suspense>
          </motion.div>
        </div>

        {/* Full-Width 4-Column Quantified Metrics Strip */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.22, ease: EASE }}
          className="grid grid-cols-2 lg:grid-cols-4 border-t border-l border-[#141413]/12 bg-[#FAF9F5]/70"
        >
          {HERO_METRICS.map((item) => (
            <div
              key={item.label}
              className="p-5 sm:p-6 border-r border-b border-[#141413]/12 flex flex-col justify-between gap-2"
            >
              <div className="font-display font-bold text-2xl sm:text-3xl tracking-[-0.03em] text-[#141413] tabular-nums">
                {item.value}
              </div>
              <div>
                <div className="text-xs font-semibold text-[#141413]">
                  {item.label}
                </div>
                <div className="text-[11px] leading-snug text-[#5A5852] mt-0.5">
                  {item.detail}
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
