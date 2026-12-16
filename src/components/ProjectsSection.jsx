import React, { useState } from 'react';
import { ArrowUpRight, Github, X } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import { matchesTechFilter } from '../lib/techFilter';
import Reveal from './Reveal';

const CATEGORIES = ['All', 'Production', 'Full-Stack', 'Frontend'];

export default function ProjectsSection({
  techFilter,
  onClearTechFilter,
  onSelectProject,
}) {
  const [activeCategory, setActiveCategory] = useState('All');

  const categoryFiltered =
    techFilter || activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  const filtered = categoryFiltered.filter((p) =>
    matchesTechFilter(p, techFilter)
  );

  const featuredProjects = filtered.filter((p) => p.featured);
  const secondaryProjects = filtered.filter((p) => !p.featured);

  const handleCategoryChange = (category) => {
    setActiveCategory(category);
    if (techFilter && onClearTechFilter) {
      onClearTechFilter();
    }
  };

  const scrollToProject = (id) => {
    const el = document.getElementById(`project-${id}`);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="work"
      className="w-full py-20 sm:py-28 bg-paper/84 border-b border-ink/12"
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-ink/12">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted mb-3">
              01 / Selected Work · Side A &amp; B
            </div>
            <h2 className="font-display font-bold text-3xl sm:text-5xl tracking-[-0.03em] text-ink">
              Products &amp;{' '}
              <span className="font-serif italic font-normal">engineering</span>{' '}
              builds
            </h2>
          </div>          <div className="flex flex-wrap items-center gap-5 sm:gap-6 border-b border-ink/10 md:border-b-0">
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category && !techFilter;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => handleCategoryChange(category)}
                  className={`relative pb-2.5 min-h-[44px] md:min-h-0 flex items-center text-sm font-medium transition-colors duration-200 focus:outline-none ${
                    isActive ? 'text-ink' : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  {category}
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
        </div>        {filtered.length > 0 && (
          <div className="py-4 border-b border-ink/12 flex items-center gap-3">
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted shrink-0">
              Tracklist
            </span>
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
              {filtered.map((proj) => (
                <button
                  key={proj.id}
                  type="button"
                  onClick={() => scrollToProject(proj.id)}
                  className="group inline-flex items-center gap-1.5 px-2.5 py-1.5 min-h-[36px] border border-ink/12 bg-cream/95 hover:border-ink hover:bg-ink hover:text-paper text-xs font-medium text-ink whitespace-nowrap shrink-0 transition-colors"
                >
                  <span className="font-mono text-[10px] text-accent group-hover:text-accent-soft">
                    {proj.trackCode || proj.index}
                  </span>
                  <span>{proj.title}</span>
                </button>
              ))}
            </div>
          </div>
        )}        {techFilter && (
          <div className="pt-6 flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex items-center gap-2.5 px-3 py-1.5 bg-ink text-paper font-mono text-[11px] uppercase tracking-wider">
              <span>
                Filtered by stack: <strong className="text-accent-soft">{techFilter.label}</strong> ({filtered.length})
              </span>
              <button
                type="button"
                onClick={onClearTechFilter}
                aria-label="Clear technology filter"
                className="inline-flex items-center justify-center w-5 h-5 hover:text-accent-soft transition-colors"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}        {featuredProjects.length > 0 && (
          <div className="pt-8 space-y-8 sm:space-y-10">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
                Side A · Featured Releases
              </span>
              <span className="font-mono text-[11px] text-ink-muted tabular-nums">
                {featuredProjects.length} Flagships
              </span>
            </div>

            {featuredProjects.map((project, idx) => (
              <Reveal
                as="article"
                id={`project-${project.id}`}
                key={project.id}
                delay={Math.min(idx * 40, 160)}
                className="p-4 sm:p-6 lg:p-8 bg-cream/95 border border-ink/14 grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 lg:gap-10 items-center scroll-mt-24"
              >                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  className="md:col-span-6 lg:col-span-7 group block text-left bg-stone-surface border border-ink/14 p-2.5 sm:p-3.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-ink"
                  aria-label={`Open case study for ${project.title}`}
                >
                  <div className="border border-ink/12 bg-cream">
                    <div className="flex items-center justify-between gap-2 px-3 py-2 border-b border-ink/10 bg-paper">
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="font-mono text-[10px] font-medium px-1.5 py-0.5 bg-ink text-paper shrink-0">
                          FIG. {project.index}
                        </span>
                        <span className="font-mono text-[10px] text-ink-muted tracking-wide truncate">
                          {project.slug
                            ? project.slug
                            : project.liveUrl
                            ? project.liveUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')
                            : `${project.id}.darren.studio`}
                        </span>
                      </div>
                      <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-ink group-hover:text-accent transition-colors shrink-0">
                        Inspect
                        <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                      </span>
                    </div>
                    <div className="aspect-[16/9] w-full overflow-hidden bg-cream">
                      <picture>
                        {project.imageXs && (
                          <source
                            media="(max-width: 639px)"
                            srcSet={project.imageXs}
                            type="image/webp"
                          />
                        )}
                        {project.imageSm && (
                          <source
                            media="(max-width: 1279px)"
                            srcSet={project.imageSm}
                            type="image/webp"
                          />
                        )}
                        <img
                          src={project.imageSm || project.image}
                          alt={`${project.title} interface preview`}
                          width={840}
                          height={473}
                          className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.025]"
                          loading="lazy"
                          decoding="async"
                        />
                      </picture>
                    </div>
                  </div>
                </button>                <div className="md:col-span-6 lg:col-span-5 flex flex-col justify-between gap-5">
                  <div>
                    <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted mb-2.5">
                      <span>
                        {project.trackCode || project.index} · {project.category}
                      </span>
                      <span>{project.domain}</span>
                    </div>

                    <h3 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl tracking-[-0.03em] text-ink">
                      {project.title}
                    </h3>
                    <p className="text-sm font-medium text-ink-muted mt-1">
                      {project.tagline}
                    </p>

                    {project.impact && (
                      <div className="mt-3.5 pl-2.5 border-l-2 border-accent font-mono text-[11px] font-medium text-ink">
                        {project.impact}
                      </div>
                    )}

                    <p className="text-sm sm:text-[15px] leading-[1.65] text-ink/85 mt-3.5">
                      {project.summary}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="font-mono text-[11px] px-2.5 py-1 border border-ink/14 bg-paper text-ink"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-4 pt-3 border-t border-ink/10">
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="inline-flex items-center gap-1.5 py-1.5 text-sm font-semibold text-ink hover:text-accent transition-colors"
                    >
                      Read Case Study
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </button>

                    {project.archiveSection && (
                      <a
                        href="#archive"
                        className="inline-flex items-center gap-1 py-1.5 text-xs font-mono uppercase tracking-wider text-ink-muted hover:text-ink transition-colors"
                      >
                        Production Screens ↓
                      </a>
                    )}

                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 py-1.5 text-xs font-mono uppercase tracking-wider text-ink-muted hover:text-ink transition-colors"
                      >
                        <Github className="w-3.5 h-3.5" aria-hidden="true" />
                        Code
                      </a>
                    )}

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 py-1.5 text-xs font-mono uppercase tracking-wider text-ink-muted hover:text-ink transition-colors"
                      >
                        Live Site
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        )}        {secondaryProjects.length > 0 && (
          <div className="pt-14 mt-12 border-t border-ink/12">
            <div className="flex items-center justify-between mb-8">
              <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
                Side B · Additional Engineering Builds
              </h3>
              <span className="font-mono text-[11px] text-ink-muted tabular-nums">
                {secondaryProjects.length} Pressings
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
              {secondaryProjects.map((project, idx) => (
                <Reveal
                  as="article"
                  id={`project-${project.id}`}
                  key={project.id}
                  delay={Math.min(idx * 50, 150)}
                  className="bg-cream/95 border border-ink/14 p-5 sm:p-6 flex flex-col justify-between gap-5 scroll-mt-24"
                >
                  <div>
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="group block w-full text-left bg-stone-surface border border-ink/12 p-2.5 mb-5 focus:outline-none focus-visible:ring-2 focus-visible:ring-ink"
                      aria-label={`Open case study for ${project.title}`}
                    >
                      <div className="flex items-center justify-between px-2 py-1 mb-2 bg-paper border border-ink/10 font-mono text-[10px] text-ink-muted">
                        <span>FIG. {project.index} · {project.trackCode || project.index}</span>
                        <span className="inline-flex items-center gap-0.5 text-ink group-hover:text-accent">
                          Inspect <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                        </span>
                      </div>
                      <div className="aspect-[16/9] w-full overflow-hidden bg-cream">
                        <picture>
                          {project.imageXs && (
                            <source
                              media="(max-width: 639px)"
                              srcSet={project.imageXs}
                              type="image/webp"
                            />
                          )}
                          <img
                            src={project.imageSm || project.image}
                            alt={`${project.title} interface preview`}
                            width={840}
                            height={473}
                            className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                            loading="lazy"
                            decoding="async"
                          />
                        </picture>
                      </div>
                    </button>

                    <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted mb-2">
                      <span>
                        {project.trackCode || project.index} · {project.category}
                      </span>
                      <span>{project.domain}</span>
                    </div>

                    <h4 className="font-display font-bold text-2xl tracking-[-0.02em] text-ink">
                      {project.title}
                    </h4>

                    {project.impact && (
                      <div className="mt-2 pl-2 border-l-2 border-accent font-mono text-[10px] font-medium text-ink">
                        {project.impact}
                      </div>
                    )}

                    <p className="text-sm leading-[1.6] text-ink-muted mt-2.5">
                      {project.summary}
                    </p>
                  </div>

                  <div className="space-y-4">
                    <div className="flex flex-wrap gap-1.5">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="font-mono text-[10px] px-2 py-0.5 border border-ink/12 bg-paper text-ink"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center justify-between pt-3 border-t border-ink/10">
                      <button
                        type="button"
                        onClick={() => onSelectProject(project)}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-ink hover:text-accent transition-colors"
                      >
                        Case Study
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>

                      <div className="flex items-center gap-4">
                        {project.repoUrl && (
                          <a
                            href={project.repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-[11px] font-mono uppercase text-ink-muted hover:text-ink transition-colors"
                          >
                            <Github className="w-3 h-3" aria-hidden="true" />
                            Code
                          </a>
                        )}
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-[11px] font-mono uppercase text-ink-muted hover:text-ink transition-colors"
                          >
                            Live
                            <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
