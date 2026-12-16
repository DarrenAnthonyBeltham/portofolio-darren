import React, { useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import Reveal from './Reveal';

export default function AboutFooter() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <footer className="cv-auto relative z-10 w-full bg-paper/84">      <section
        id="about"
        className="w-full py-20 sm:py-28 border-b border-ink/12"
      >
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">          <Reveal className="lg:col-span-4 max-w-sm lg:max-w-none">
            <div className="bg-stone-surface border border-ink/14 p-3">
              <div className="aspect-[3/4] w-full overflow-hidden bg-cream">
                <img
                  src={PROFILE.portrait}
                  alt={PROFILE.name}
                  className="w-full h-full object-cover object-top"
                  loading="lazy"
                />
              </div>
            </div>
            <div className="flex items-center justify-between pt-3 font-mono text-[11px] uppercase tracking-wider text-ink-muted">
              <span>{PROFILE.name}</span>
              <span>{PROFILE.location}</span>
            </div>
          </Reveal>          <Reveal delay={70} className="lg:col-span-8 space-y-10">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted mb-3">
                05 / About
              </div>
              <h2 className="font-display font-bold text-3xl sm:text-5xl tracking-[-0.03em] text-ink">
                Bridging{' '}
                <span className="font-serif italic font-normal">
                  interface craft
                </span>{' '}
                with systems rigor
              </h2>
            </div>

            <div className="space-y-5 text-base leading-[1.7] text-ink/85 max-w-2xl">
              <p>
                I&apos;m a final-semester Computer Science student at BINUS
                University with hands-on production experience across both high-traffic
                frontend architecture and full-stack backend systems. I focus on
                turning complex product and operational requirements into fast,
                maintainable web software.
              </p>
              <p>
                Whether architecting a Next.js App Router storefront backed by a
                decoupled WordPress REST pipeline or building procurement and
                analytics tools in Vue, Go, Laravel, and MySQL, I care deeply about
                clean code, Core Web Vitals, and interfaces that feel effortless
                to use.
              </p>
            </div>            <div className="border-t border-b border-ink/12 bg-cream/95 px-4 sm:px-6 divide-y divide-ink/12">
              <div className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline">
                <div className="sm:col-span-4 font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                  Education
                </div>
                <div className="sm:col-span-8 flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <div className="text-sm font-semibold text-ink">
                      {PROFILE.education.institution} — {PROFILE.education.degree}
                    </div>
                    <div className="text-xs text-ink-muted mt-0.5">
                      {PROFILE.education.location}
                    </div>
                  </div>
                  <span className="font-mono text-xs font-medium text-ink tabular-nums">
                    GPA {PROFILE.education.gpa}
                  </span>
                </div>
              </div>

              <div className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline">
                <div className="sm:col-span-4 font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                  Recognition
                </div>
                <div className="sm:col-span-8">
                  <div className="text-sm font-semibold text-ink">
                    {PROFILE.honors.result} — {PROFILE.honors.title}
                  </div>
                  <div className="text-xs text-ink-muted mt-0.5">
                    {PROFILE.honors.detail}
                  </div>
                </div>
              </div>

              <div className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline">
                <div className="sm:col-span-4 font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                  Languages
                </div>
                <div className="sm:col-span-8 text-sm font-medium text-ink">
                  {PROFILE.languages}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>      <section id="contact" className="w-full pt-20 sm:pt-24 pb-10">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="pb-16 sm:pb-20 border-b border-ink/12 flex flex-col lg:flex-row lg:items-end justify-between gap-10">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted mb-4">
                06 / Contact
              </div>
              <h2 className="font-display font-bold text-4xl sm:text-6xl tracking-[-0.035em] text-ink leading-[1.02]">
                Let&apos;s build something{' '}
                <span className="font-serif italic font-normal">enduring</span>.
              </h2>
              <p className="text-sm sm:text-base text-ink-muted mt-4 max-w-lg">
                Open to full-stack engineering roles, frontend architecture
                collaborations, and select product builds.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center justify-center gap-2.5 px-5 py-3.5 border border-ink/25 bg-cream text-sm font-medium text-ink hover:border-ink transition-colors"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-success" aria-hidden="true" />
                    <span>Copied {PROFILE.email}</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-ink-muted" aria-hidden="true" />
                    <span>{PROFILE.email}</span>
                  </>
                )}
              </button>

              <span role="status" aria-live="polite" className="sr-only">
                {copied ? 'Email address copied to clipboard' : ''}
              </span>

              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-ink text-paper text-sm font-medium hover:bg-accent transition-colors"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
                Send Email
              </a>
            </div>
          </div>          <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
            <div>
              &copy; {new Date().getFullYear()} {PROFILE.name} &middot; {PROFILE.location}
            </div>
            <div className="flex flex-wrap items-center gap-6">
              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-ink transition-colors"
              >
                Curriculum Vitae
                <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
              </a>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-ink transition-colors"
              >
                GitHub
                <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-ink transition-colors"
              >
                LinkedIn
                <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </footer>
  );
}
