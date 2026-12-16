import React, { useState, useEffect, useCallback, useRef } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { ARCHIVE_CATEGORIES } from '../data/portfolioData';
import { useBodyScrollLock, useFocusTrap } from '../hooks/useDialog';
import Reveal from './Reveal';

export default function ArchiveSection() {
  const [activeBrandId, setActiveBrandId] = useState(ARCHIVE_CATEGORIES[0].id);
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const lightboxRef = useRef(null);

  const lightboxOpen = lightboxIndex !== null;

  useBodyScrollLock(lightboxOpen);
  useFocusTrap(lightboxOpen, lightboxRef);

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

    const onKeyDown = (e) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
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
      className="cv-auto w-full py-20 sm:py-28 bg-paper/84 border-b border-ink/12"
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-ink/12">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted mb-3">
              03 / Visual Archive
            </div>
            <h2 className="font-display font-bold text-3xl sm:text-5xl tracking-[-0.03em] text-ink">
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
                      ? 'text-ink'
                      : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  {cat.title}
                  <span className="ml-1.5 font-mono text-[10px] text-ink-muted">
                    ({cat.items.length})
                  </span>
                  <span
                    aria-hidden="true"
                    className={`absolute bottom-0 left-0 right-0 h-[2px] bg-accent origin-left transition-transform duration-200 ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 py-6">
          <p className="text-sm text-ink-muted">{activeCategory.subtitle}</p>
          {activeCategory.docsLink && (
            <a
              href={activeCategory.docsLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-ink hover:text-accent transition-colors shrink-0"
            >
              Platform Documentation
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          )}
        </div>        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {landscapeItems.map((item) => {
            const globalIdx = items.indexOf(item);
            return (
              <Reveal
                as="button"
                key={item.label}
                type="button"
                onClick={() => setLightboxIndex(globalIdx)}
                className="group text-left bg-cream border border-ink/12 p-3 sm:p-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-ink"
              >
                <div className="aspect-[16/9] w-full overflow-hidden bg-stone-surface border border-ink/10 relative">
                  <img
                    src={item.src}
                    alt={`${activeCategory.title} — ${item.label}`}
                    className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.025]"
                    loading="lazy"
                  />
                  <span className="absolute top-3 right-3 w-8 h-8 flex items-center justify-center bg-ink/85 text-paper opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-200">
                    <Expand className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </div>
                <div className="flex items-center justify-between gap-4 pt-3.5 px-1">
                  <span className="text-sm font-medium text-ink">
                    {item.label}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                    {item.tag}
                  </span>
                </div>
              </Reveal>
            );
          })}
        </div>        {portraitItems.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 lg:gap-8 mt-6 lg:mt-8">
            {portraitItems.map((item) => {
              const globalIdx = items.indexOf(item);
              return (
                <Reveal
                  as="button"
                  key={item.label}
                  type="button"
                  onClick={() => setLightboxIndex(globalIdx)}
                  className="group text-left bg-cream border border-ink/12 p-3 sm:p-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-ink"
                >
                  <div className="aspect-[3/4] w-full overflow-hidden bg-stone-surface border border-ink/10 relative">
                    <img
                      src={item.src}
                      alt={`${activeCategory.title} — ${item.label}`}
                      className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.025]"
                      loading="lazy"
                    />
                    <span className="absolute top-3 right-3 w-8 h-8 flex items-center justify-center bg-ink/85 text-paper opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-200">
                      <Expand className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-3 pt-3.5 px-1">
                    <span className="text-sm font-medium text-ink">
                      {item.label}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-ink-muted shrink-0">
                      {item.tag}
                    </span>
                  </div>
                </Reveal>
              );
            })}
          </div>
        )}
      </div>      {lightboxIndex !== null && items[lightboxIndex] && (
        <div
          ref={lightboxRef}
          tabIndex={-1}
          className="fixed inset-0 z-[75] bg-charcoal/90 backdrop-blur-sm flex flex-col justify-between p-4 sm:p-8 focus:outline-none"
          onClick={() => setLightboxIndex(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Interface screenshot viewer"
        >
            <div
              className="flex items-center justify-between text-paper"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-wider">
                <span className="text-ink-soft">{activeCategory.title}</span>
                <span aria-hidden="true">/</span>
                <span>{items[lightboxIndex].label}</span>
              </div>
              <div className="flex items-center gap-4">
                <span className="font-mono text-xs text-ink-soft tabular-nums">
                  {String(lightboxIndex + 1).padStart(2, '0')} /{' '}
                  {String(items.length).padStart(2, '0')}
                </span>
                <button
                  type="button"
                  onClick={() => setLightboxIndex(null)}
                  aria-label="Close lightbox"
                  className="w-9 h-9 flex items-center justify-center border border-white/20 text-paper hover:bg-paper hover:text-ink transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-paper focus-visible:ring-offset-2 focus-visible:ring-offset-charcoal"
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
                className="hidden sm:flex items-center justify-center w-11 h-11 border border-white/20 bg-charcoal/70 text-paper hover:bg-paper hover:text-ink transition-colors mr-4 shrink-0"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <div className="max-w-5xl max-h-full overflow-hidden border border-white/15 bg-charcoal-frame">
                <img
                  src={items[lightboxIndex].src}
                  alt={`${activeCategory.title} — ${items[lightboxIndex].label}`}
                  className="max-h-[75dvh] w-auto object-contain mx-auto"
                />
              </div>

              <button
                type="button"
                onClick={handleNext}
                aria-label="Next screenshot"
                className="hidden sm:flex items-center justify-center w-11 h-11 border border-white/20 bg-charcoal/70 text-paper hover:bg-paper hover:text-ink transition-colors ml-4 shrink-0"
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
                className="px-5 py-3 min-h-[44px] border border-white/20 text-xs font-mono uppercase text-paper"
              >
                Prev
              </button>
              <button
                type="button"
                onClick={handleNext}
                className="px-5 py-3 min-h-[44px] border border-white/20 text-xs font-mono uppercase text-paper"
              >
                Next
              </button>
            </div>
        </div>
      )}
    </section>
  );
}
