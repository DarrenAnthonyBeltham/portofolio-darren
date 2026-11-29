import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { ARCHIVE_CATEGORIES } from '../data/portfolioData';

const EASE = [0.22, 1, 0.36, 1];

export default function ArchiveSection() {
  const [activeBrandId, setActiveBrandId] = useState(ARCHIVE_CATEGORIES[0].id);
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const activeCategory =
    ARCHIVE_CATEGORIES.find((cat) => cat.id === activeBrandId) ||
    ARCHIVE_CATEGORIES[0];

  const items = activeCategory.items;
  const landscapeItems = items.filter((item) => item.aspect === 'landscape');
  const portraitItems = items.filter((item) => item.aspect === 'portrait');

  const handlePrev = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev - 1 + items.length) % items.length
    );
  }, [items.length]);

  const handleNext = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % items.length
    );
  }, [items.length]);

  useEffect(() => {
    if (lightboxIndex === null) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxIndex, handlePrev, handleNext]);

  const switchBrand = (brandId) => {
    setLightboxIndex(null);
    setActiveBrandId(brandId);
  };

  return (
    <section
      id="archive"
      className="w-full py-20 sm:py-28 bg-[#F4F2EC] border-b border-[#141413]/12"
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#141413]/12">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#5A5852] mb-3">
              03 / Visual Archive
            </div>
            <h2 className="font-display font-bold text-3xl sm:text-5xl tracking-[-0.03em] text-[#141413]">
              Shipped{' '}
              <span className="font-serif italic font-normal">production</span>{' '}
              interfaces
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            {ARCHIVE_CATEGORIES.map((cat) => {
              const isActive = cat.id === activeBrandId;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => switchBrand(cat.id)}
                  className={`relative pb-2 text-sm font-medium transition-colors duration-200 focus:outline-none ${
                    isActive
                      ? 'text-[#141413]'
                      : 'text-[#5A5852] hover:text-[#141413]'
                  }`}
                >
                  {cat.title}
                  <span className="ml-1.5 font-mono text-[10px] text-[#5A5852]">
                    ({cat.items.length})
                  </span>
                  {isActive && (
                    <motion.span
                      layoutId="archiveTabUnderline"
                      className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#B8432A]"
                      transition={{ duration: 0.25, ease: EASE }}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Category Subtitle & Docs Link */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 py-6">
          <p className="text-sm text-[#5A5852]">{activeCategory.subtitle}</p>
          {activeCategory.docsLink && (
            <a
              href={activeCategory.docsLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-[#141413] hover:text-[#B8432A] transition-colors shrink-0"
            >
              Platform Documentation
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          )}
        </div>

        {/* Landscape Screenshots Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {landscapeItems.map((item) => {
            const globalIdx = items.indexOf(item);
            return (
              <motion.button
                key={item.label}
                type="button"
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, ease: EASE }}
                onClick={() => setLightboxIndex(globalIdx)}
                className="group text-left bg-[#FAF9F5] border border-[#141413]/12 p-3 sm:p-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#141413]"
              >
                <div className="aspect-[16/9] w-full overflow-hidden bg-[#EAE6DC] border border-[#141413]/10 relative">
                  <img
                    src={item.src}
                    alt={`${activeCategory.title} — ${item.label}`}
                    className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.025]"
                    loading="lazy"
                  />
                  <span className="absolute top-3 right-3 w-8 h-8 flex items-center justify-center bg-[#141413]/85 text-[#F4F2EC] opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                    <Expand className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </div>
                <div className="flex items-center justify-between gap-4 pt-3.5 px-1">
                  <span className="text-sm font-medium text-[#141413]">
                    {item.label}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#5A5852]">
                    {item.tag}
                  </span>
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Portrait Screenshots Row (when present, e.g. ScaleOcean vertical sections) */}
        {portraitItems.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 lg:gap-8 mt-6 lg:mt-8">
            {portraitItems.map((item) => {
              const globalIdx = items.indexOf(item);
              return (
                <motion.button
                  key={item.label}
                  type="button"
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.45, ease: EASE }}
                  onClick={() => setLightboxIndex(globalIdx)}
                  className="group text-left bg-[#FAF9F5] border border-[#141413]/12 p-3 sm:p-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#141413]"
                >
                  <div className="aspect-[3/4] w-full overflow-hidden bg-[#EAE6DC] border border-[#141413]/10 relative">
                    <img
                      src={item.src}
                      alt={`${activeCategory.title} — ${item.label}`}
                      className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.025]"
                      loading="lazy"
                    />
                    <span className="absolute top-3 right-3 w-8 h-8 flex items-center justify-center bg-[#141413]/85 text-[#F4F2EC] opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                      <Expand className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-3 pt-3.5 px-1">
                    <span className="text-sm font-medium text-[#141413]">
                      {item.label}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-[#5A5852] shrink-0">
                      {item.tag}
                    </span>
                  </div>
                </motion.button>
              );
            })}
          </div>
        )}
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxIndex !== null && items[lightboxIndex] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[75] bg-[#121211]/90 backdrop-blur-sm flex flex-col justify-between p-4 sm:p-8"
            onClick={() => setLightboxIndex(null)}
            role="dialog"
            aria-modal="true"
            aria-label="Interface screenshot viewer"
          >
            <div
              className="flex items-center justify-between text-[#F4F2EC]"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-wider">
                <span className="text-[#A3A098]">{activeCategory.title}</span>
                <span aria-hidden="true">/</span>
                <span>{items[lightboxIndex].label}</span>
              </div>
              <div className="flex items-center gap-4">
                <span className="font-mono text-xs text-[#A3A098] tabular-nums">
                  {String(lightboxIndex + 1).padStart(2, '0')} /{' '}
                  {String(items.length).padStart(2, '0')}
                </span>
                <button
                  type="button"
                  onClick={() => setLightboxIndex(null)}
                  aria-label="Close lightbox"
                  className="w-9 h-9 flex items-center justify-center border border-white/20 text-[#F4F2EC] hover:bg-[#F4F2EC] hover:text-[#141413] transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div
              className="flex-1 flex items-center justify-center min-h-0 my-4 relative"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous screenshot"
                className="hidden sm:flex items-center justify-center w-11 h-11 border border-white/20 bg-[#121211]/70 text-[#F4F2EC] hover:bg-[#F4F2EC] hover:text-[#141413] transition-colors mr-4 shrink-0"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <div className="max-w-5xl max-h-full overflow-hidden border border-white/15 bg-[#1C1C1B]">
                <img
                  src={items[lightboxIndex].src}
                  alt={`${activeCategory.title} — ${items[lightboxIndex].label}`}
                  className="max-h-[75vh] w-auto object-contain mx-auto"
                />
              </div>

              <button
                type="button"
                onClick={handleNext}
                aria-label="Next screenshot"
                className="hidden sm:flex items-center justify-center w-11 h-11 border border-white/20 bg-[#121211]/70 text-[#F4F2EC] hover:bg-[#F4F2EC] hover:text-[#141413] transition-colors ml-4 shrink-0"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            <div
              className="flex sm:hidden items-center justify-center gap-4"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={handlePrev}
                className="px-4 py-2 border border-white/20 text-xs font-mono uppercase text-[#F4F2EC]"
              >
                Prev
              </button>
              <button
                type="button"
                onClick={handleNext}
                className="px-4 py-2 border border-white/20 text-xs font-mono uppercase text-[#F4F2EC]"
              >
                Next
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
