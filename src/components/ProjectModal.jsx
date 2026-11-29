import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowUpRight, Github } from 'lucide-react';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[70] bg-[#121211]/75 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 md:p-10"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.985 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-[#F4F2EC] border border-[#141413]/20 text-[#141413] shadow-2xl"
          >
            {/* Modal Header */}
            <div className="sticky top-0 z-10 flex items-center justify-between px-6 sm:px-8 py-4 bg-[#F4F2EC]/95 backdrop-blur-md border-b border-[#141413]/12">
              <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.14em] text-[#5A5852]">
                <span>Case Study {project.index}</span>
                <span aria-hidden="true">/</span>
                <span className="text-[#141413]">{project.domain}</span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="inline-flex items-center justify-center w-9 h-9 border border-[#141413]/15 hover:bg-[#141413] hover:text-[#F4F2EC] transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Screenshot Stage */}
            <div className="bg-[#EAE6DC] border-b border-[#141413]/12 p-4 sm:p-6">
              <div className="aspect-[16/9] w-full overflow-hidden border border-[#141413]/12 bg-[#FAF9F5]">
                <img
                  src={project.image}
                  alt={`${project.title} application preview`}
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>

            {/* Case Study Details */}
            <div className="p-6 sm:p-8 space-y-8">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#141413]/12 pb-6">
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#B8432A] mb-2">
                    {project.category} · {project.year}
                  </div>
                  <h3
                    id="project-modal-title"
                    className="font-display font-bold text-3xl sm:text-4xl tracking-[-0.03em] text-[#141413]"
                  >
                    {project.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#5A5852] mt-1">
                    {project.tagline}
                  </p>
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
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-[#141413] text-[#F4F2EC] text-xs font-medium hover:bg-[#B8432A] transition-colors"
                    >
                      View Production Archive ↓
                    </button>
                  )}
                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 border border-[#141413]/25 bg-[#FAF9F5] text-xs font-medium text-[#141413] hover:border-[#141413] transition-colors"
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
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-[#141413] text-[#F4F2EC] text-xs font-medium hover:bg-[#B8432A] transition-colors"
                    >
                      Visit Live Site
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
                <div>
                  <h4 className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#5A5852] mb-2">
                    The Problem
                  </h4>
                  <p className="text-sm leading-[1.65] text-[#141413]/85">
                    {project.challenge}
                  </p>
                </div>
                <div>
                  <h4 className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#5A5852] mb-2">
                    Architecture
                  </h4>
                  <p className="text-sm leading-[1.65] text-[#141413]/85">
                    {project.architecture}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 pt-6 border-t border-[#141413]/12">
                <div className="md:col-span-7">
                  <h4 className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#5A5852] mb-3">
                    Key Engineering Highlights
                  </h4>
                  <ul className="space-y-2.5 text-sm leading-relaxed text-[#141413]/85">
                    {project.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#B8432A] shrink-0" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="md:col-span-5">
                  <h4 className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#5A5852] mb-3">
                    Technology Stack
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="font-mono text-[11px] px-2.5 py-1 border border-[#141413]/15 bg-[#FAF9F5] text-[#141413]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
