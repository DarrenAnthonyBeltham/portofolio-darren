import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Github, X } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';

const CATEGORIES = ['All', 'Production', 'Full-Stack', 'Frontend'];
const EASE = [0.22, 1, 0.36, 1];

function matchesTechFilter(project, techFilter) {
  if (!techFilter) return true;
  const terms = techFilter.matchTerms || [techFilter.label];
  return project.tech.some((item) =>
    terms.some((term) => item.toLowerCase().includes(term.toLowerCase()))
  );
}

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

  return (
    <section
      id="work"
      className="w-full py-20 sm:py-28 bg-[#F4F2EC] border-b border-[#141413]/12"
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#141413]/12">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#5A5852] mb-3">
              01 / Selected Work
            </div>
            <h2 className="font-display font-bold text-3xl sm:text-5xl tracking-[-0.03em] text-[#141413]">
              Products &amp;{' '}
              <span className="font-serif italic font-normal">engineering</span>{' '}
              builds
            </h2>
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap items-center gap-6 border-b border-[#141413]/10 md:border-b-0">
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category && !techFilter;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => handleCategoryChange(category)}
                  className={`relative pb-2 text-sm font-medium transition-colors duration-200 focus:outline-none ${
                    isActive ? 'text-[#141413]' : 'text-[#5A5852] hover:text-[#141413]'
                  }`}
                >
                  {category}
                  {isActive && (
                    <motion.span
                      layoutId="projectFilterUnderline"
                      className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#B8432A]"
                      transition={{ duration: 0.25, ease: EASE }}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Tech Filter Pill (from 3D Tech Matrix) */}
        {techFilter && (
          <div className="pt-6 flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex items-center gap-2.5 px-3 py-1.5 bg-[#141413] text-[#F4F2EC] font-mono text-[11px] uppercase tracking-wider">
              <span>
                Filtered by stack: <strong className="text-[#E6A48E]">{techFilter.label}</strong> ({filtered.length})
              </span>
              <button
                type="button"
                onClick={onClearTechFilter}
                aria-label="Clear technology filter"
                className="inline-flex items-center justify-center w-5 h-5 hover:text-[#E6A48E] transition-colors"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}

        {/* Featured Case Studies */}
        {featuredProjects.length > 0 && (
          <div className="divide-y divide-[#141413]/12">
            {featuredProjects.map((project, idx) => (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.55, delay: idx * 0.05, ease: EASE }}
                className="py-12 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
              >
                {/* Framed 16:9 Screenshot */}
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  className="lg:col-span-7 group block text-left bg-[#EAE6DC] border border-[#141413]/12 p-3 sm:p-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#141413]"
                  aria-label={`Open case study for ${project.title}`}
                >
                  <div className="border border-[#141413]/12 bg-[#FAF9F5]">
                    <div className="flex items-center justify-between px-3 py-1.5 border-b border-[#141413]/10 bg-[#F4F2EC]">
                      <div className="flex items-center gap-1.5" aria-hidden="true">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#141413]/25" />
                        <span className="w-1.5 h-1.5 rounded-full bg-[#141413]/25" />
                        <span className="w-1.5 h-1.5 rounded-full bg-[#141413]/25" />
                      </div>
                      <span className="font-mono text-[10px] text-[#5A5852] tracking-wide truncate max-w-[65%]">
                        {project.slug
                          ? project.slug
                          : project.liveUrl
                          ? project.liveUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')
                          : `${project.id}.darren.studio`}
                      </span>
                      <span className="font-mono text-[9px] uppercase tracking-widest text-[#5A5852] group-hover:text-[#B8432A] transition-colors">
                        Inspect
                      </span>
                    </div>
                    <div className="aspect-[16/9] w-full overflow-hidden bg-[#FAF9F5]">
                      <img
                        src={project.image}
                        alt={`${project.title} interface preview`}
                        className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.025]"
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                  </div>
                </button>

                {/* Metadata */}
                <div className="lg:col-span-5 flex flex-col justify-between gap-6">
                  <div>
                    <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.14em] text-[#5A5852] mb-3">
                      <span>
                        {project.index} · {project.category}
                      </span>
                      <span>{project.domain}</span>
                    </div>

                    <h3 className="font-display font-bold text-3xl sm:text-4xl tracking-[-0.03em] text-[#141413]">
                      {project.title}
                    </h3>
                    <p className="text-sm font-medium text-[#5A5852] mt-1">
                      {project.tagline}
                    </p>
                    <p className="text-sm sm:text-[15px] leading-[1.65] text-[#141413]/80 mt-4">
                      {project.summary}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="font-mono text-[11px] px-2.5 py-1 border border-[#141413]/14 bg-[#FAF9F5] text-[#141413]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-4 pt-2 border-t border-[#141413]/10">
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#141413] hover:text-[#B8432A] transition-colors"
                    >
                      Read Case Study
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </button>

                    {project.archiveSection && (
                      <a
                        href="#archive"
                        className="inline-flex items-center gap-1 text-xs font-mono uppercase tracking-wider text-[#5A5852] hover:text-[#141413] transition-colors"
                      >
                        Production Screens ↓
                      </a>
                    )}

                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-[#5A5852] hover:text-[#141413] transition-colors"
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
                        className="inline-flex items-center gap-1 text-xs font-mono uppercase tracking-wider text-[#5A5852] hover:text-[#141413] transition-colors"
                      >
                        Live Site
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        )}

        {/* Additional Engineering Builds */}
        {secondaryProjects.length > 0 && (
          <div className="pt-12 border-t border-[#141413]/12">
            <div className="flex items-center justify-between mb-8">
              <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#5A5852]">
                Additional Engineering Builds
              </h3>
              <span className="font-mono text-[11px] text-[#5A5852] tabular-nums">
                {secondaryProjects.length} Projects
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
              {secondaryProjects.map((project, idx) => (
                <motion.article
                  key={project.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.5, delay: idx * 0.06, ease: EASE }}
                  className="bg-[#FAF9F5] border border-[#141413]/12 p-5 sm:p-6 flex flex-col justify-between gap-5"
                >
                  <div>
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="group block w-full text-left bg-[#EAE6DC] border border-[#141413]/10 p-2.5 mb-5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#141413]"
                      aria-label={`Open case study for ${project.title}`}
                    >
                      <div className="aspect-[16/9] w-full overflow-hidden bg-[#FAF9F5]">
                        <img
                          src={project.image}
                          alt={`${project.title} interface preview`}
                          className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                          loading="lazy"
                          decoding="async"
                        />
                      </div>
                    </button>

                    <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.12em] text-[#5A5852] mb-2">
                      <span>
                        {project.index} · {project.category}
                      </span>
                      <span>{project.domain}</span>
                    </div>

                    <h4 className="font-display font-bold text-2xl tracking-[-0.02em] text-[#141413]">
                      {project.title}
                    </h4>
                    <p className="text-sm leading-[1.6] text-[#5A5852] mt-2">
                      {project.summary}
                    </p>
                  </div>

                  <div className="space-y-4">
                    <div className="flex flex-wrap gap-1.5">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="font-mono text-[10px] px-2 py-0.5 border border-[#141413]/12 bg-[#F4F2EC] text-[#141413]"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center justify-between pt-3 border-t border-[#141413]/10">
                      <button
                        type="button"
                        onClick={() => onSelectProject(project)}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#141413] hover:text-[#B8432A] transition-colors"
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
                            className="inline-flex items-center gap-1 text-[11px] font-mono uppercase text-[#5A5852] hover:text-[#141413] transition-colors"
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
                            className="inline-flex items-center gap-1 text-[11px] font-mono uppercase text-[#5A5852] hover:text-[#141413] transition-colors"
                          >
                            Live
                            <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
