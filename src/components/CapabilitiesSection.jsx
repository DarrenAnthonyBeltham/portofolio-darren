import React from 'react';
import { CAPABILITIES, TECH_LEDGER } from '../data/portfolioData';
import Reveal from './Reveal';

export default function CapabilitiesSection() {
  return (
    <section
      id="capabilities"
      className="cv-auto w-full py-20 sm:py-28 bg-paper/84 border-b border-ink/12"
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">        <div className="pb-10 border-b border-ink/12">
          <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted mb-3">
            04 / Capabilities &amp; Stack
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-5xl tracking-[-0.03em] text-ink">
            Disciplines &amp;{' '}
            <span className="font-serif italic font-normal">technical</span>{' '}
            ledger
          </h2>
        </div>        <div className="divide-y divide-ink/12 border-b border-ink/12">
          {CAPABILITIES.map((cap, idx) => (
            <Reveal
              key={cap.index}
              delay={idx * 50}
              className="group py-8 sm:py-10 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-start"
            >
              <div className="lg:col-span-1 font-mono text-xs text-ink-muted group-hover:text-accent transition-colors pt-1">
                {cap.index}
              </div>

              <div className="lg:col-span-4">
                <h3 className="font-display font-bold text-xl sm:text-2xl tracking-[-0.02em] text-ink">
                  {cap.title}
                </h3>
              </div>

              <div className="lg:col-span-4">
                <p className="text-sm sm:text-[15px] leading-[1.65] text-ink-muted">
                  {cap.description}
                </p>
              </div>

              <div className="lg:col-span-3 flex flex-wrap lg:justify-end gap-1.5">
                {cap.deliverables.map((item) => (
                  <span
                    key={item}
                    className="font-mono text-[11px] px-2.5 py-1 border border-ink/15 bg-cream text-ink"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </Reveal>
          ))}
        </div>        <div className="pt-14 sm:pt-16">
          <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted mb-6">
            Core Technologies &amp; Tooling
          </div>

          <div className="border-t border-b border-ink/12 bg-cream/95 px-4 sm:px-6 divide-y divide-ink/12">
            {TECH_LEDGER.map((row) => (
              <div
                key={row.category}
                className="py-4 sm:py-5 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 items-baseline"
              >
                <div className="md:col-span-3 font-mono text-xs uppercase tracking-wider text-ink-muted">
                  {row.category}
                </div>
                <div className="md:col-span-9 flex flex-wrap gap-x-5 gap-y-2">
                  {row.items.map((tech) => (
                    <span
                      key={tech}
                      className="text-sm font-medium text-ink"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
