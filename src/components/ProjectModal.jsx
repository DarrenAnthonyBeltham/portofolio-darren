import React, { useEffect, useRef } from 'react';
import { X, ArrowUpRight, Github } from 'lucide-react';
import { useBodyScrollLock, useFocusTrap } from '../hooks/useDialog';

export default function ProjectModal({ project, onClose }) {
  const dialogRef = useRef(null);

  useBodyScrollLock(Boolean(project));
  useFocusTrap(Boolean(project), dialogRef);

  useEffect(() => {
    if (!project) return undefined;

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-[70] bg-charcoal/75 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 md:p-10"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
    >
      <div
        ref={dialogRef}
        tabIndex={-1}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-4xl max-h-[90dvh] overflow-y-auto bg-paper border border-ink/20 text-ink shadow-2xl focus:outline-none"
      >            <div className="sticky top-0 z-10 flex items-center justify-between px-5 sm:px-8 py-4 bg-paper/95 backdrop-blur-md border-b border-ink/12">
              <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
                <span>Case Study {project.trackCode || project.index}</span>
                <span aria-hidden="true">/</span>
                <span className="text-ink">{project.domain}</span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="inline-flex items-center justify-center w-11 h-11 sm:w-9 sm:h-9 border border-ink/15 hover:bg-ink hover:text-paper transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
              >
                <X className="w-4 h-4" />
              </button>
            </div>            <div className="bg-stone-surface border-b border-ink/12 p-4 sm:p-6">
              <div className="aspect-[16/9] w-full overflow-hidden border border-ink/12 bg-cream">
                <img
                  src={project.image}
                  alt={`${project.title} application preview`}
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>            <div className="p-6 sm:p-8 space-y-8">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-ink/12 pb-6">
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent mb-2">
                    {project.category} · {project.year}
                  </div>
                  <h3
                    id="project-modal-title"
                    className="font-display font-bold text-3xl sm:text-4xl tracking-[-0.03em] text-ink"
                  >
                    {project.title}
                  </h3>
                  <p className="text-sm sm:text-base text-ink-muted mt-1">
                    {project.tagline}
                  </p>
                  {project.impact && (
                    <div className="mt-3 pl-2.5 border-l-2 border-accent font-mono text-[11px] font-medium text-ink">
                      {project.impact}
                    </div>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  {project.archiveSection && (
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        const el = document.getElementById('archive');
                        if (el) el.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-ink text-paper text-xs font-medium hover:bg-accent transition-colors"
                    >
                      View Production Archive ↓
                    </button>
                  )}
                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 border border-ink/25 bg-cream text-xs font-medium text-ink hover:border-ink transition-colors"
                    >
                      <Github className="w-3.5 h-3.5" aria-hidden="true" />
                      Source Code
                    </a>
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-ink text-paper text-xs font-medium hover:bg-accent transition-colors"
                    >
                      Visit Live Site
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
                <div>
                  <h4 className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted mb-2">
                    The Problem
                  </h4>
                  <p className="text-sm leading-[1.65] text-ink/85">
                    {project.challenge}
                  </p>
                </div>
                <div>
                  <h4 className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted mb-2">
                    Architecture
                  </h4>
                  <p className="text-sm leading-[1.65] text-ink/85">
                    {project.architecture}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 pt-6 border-t border-ink/12">
                <div className="md:col-span-7">
                  <h4 className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted mb-3">
                    Key Engineering Highlights
                  </h4>
                  <ul className="space-y-2.5 text-sm leading-relaxed text-ink/85">
                    {project.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span className="mt-2 w-1.5 h-1.5 rounded-full bg-accent shrink-0" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="md:col-span-5">
                  <h4 className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted mb-3">
                    Technology Stack
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="font-mono text-[11px] px-2.5 py-1 border border-ink/15 bg-cream text-ink"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
      </div>
    </div>
  );
}
