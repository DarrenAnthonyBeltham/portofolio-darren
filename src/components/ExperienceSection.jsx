import React from 'react';
import { motion } from 'framer-motion';
import { EXPERIENCE, PERFORMANCE_METRICS } from '../data/portfolioData';

const EASE = [0.22, 1, 0.36, 1];

export default function ExperienceSection() {
  return (
    <section
      id="experience"
      className="w-full py-20 sm:py-28 bg-[#121211] text-[#F4F2EC] border-b border-white/10"
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left Sticky Column: Heading + Performance Benchmark */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-24 space-y-8">
              <div>
                <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#A3A098] mb-3">
                  02 / Experience
                </div>
                <h2 className="font-display font-bold text-3xl sm:text-5xl tracking-[-0.03em] text-[#F4F2EC]">
                  Production{' '}
                  <span className="font-serif italic font-normal">
                    track record
                  </span>
                </h2>
                <p className="text-sm sm:text-[15px] leading-[1.65] text-[#A3A098] mt-4 max-w-md">
                  Delivering high-traffic web platforms, headless CMS pipelines,
                  and measurable Core Web Vitals gains across Southeast Asian
                  enterprise markets.
                </p>
              </div>

              {/* Core Web Vitals Benchmark Card */}
              <div className="border border-white/12 bg-white/[0.03] p-5 sm:p-6">
                <div className="flex items-center justify-between pb-4 mb-4 border-b border-white/10">
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#A3A098]">
                    Core Web Vitals Benchmark
                  </span>
                  <span className="font-mono text-[11px] text-[#E6A48E]">
                    HashMicro Audit
                  </span>
                </div>

                <div className="space-y-4">
                  {PERFORMANCE_METRICS.map((item) => (
                    <div
                      key={item.metric}
                      className="flex flex-col gap-1 pb-3 last:pb-0 border-b last:border-b-0 border-white/10"
                    >
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-[#F4F2EC]/85 font-medium">
                          {item.metric}
                        </span>
                        <span className="font-mono text-[11px] text-[#E6A48E]">
                          {item.delta}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 font-mono text-xs tabular-nums">
                        <span className="text-[#A3A098] line-through">
                          {item.before}
                        </span>
                        <span aria-hidden="true" className="text-[#A3A098]">
                          →
                        </span>
                        <span className="text-[#F4F2EC] font-medium">
                          {item.after}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Role Timeline */}
          <div className="lg:col-span-7 divide-y divide-white/12 border-t border-white/12 lg:border-t-0">
            {EXPERIENCE.map((job, idx) => (
              <motion.article
                key={job.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.55, delay: idx * 0.08, ease: EASE }}
                className="py-10 first:pt-8 lg:first:pt-0 last:pb-0"
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-5">
                  <div>
                    <div className="flex items-center gap-3">
                      <h3 className="font-display font-bold text-2xl sm:text-3xl tracking-[-0.02em] text-[#F4F2EC]">
                        {job.company}
                      </h3>
                      {job.current && (
                        <span className="font-mono text-[10px] uppercase tracking-widest px-2 py-0.5 border border-[#E6A48E]/40 text-[#E6A48E]">
                          Current
                        </span>
                      )}
                    </div>
                    <div className="text-sm font-medium text-[#D6D3CC] mt-1">
                      {job.role} · {job.location}
                    </div>
                  </div>

                  <div className="font-mono text-xs uppercase tracking-wider text-[#A3A098] border border-white/15 px-3 py-1.5 self-start shrink-0 tabular-nums">
                    {job.period}
                  </div>
                </div>

                <p className="text-sm sm:text-[15px] leading-[1.65] text-[#D6D3CC] mb-5">
                  {job.summary}
                </p>

                <ul className="space-y-3 text-sm leading-[1.65] text-[#A3A098]">
                  {job.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-3">
                      <span
                        className="mt-2.5 w-1.5 h-1.5 rounded-full bg-[#B8432A] shrink-0"
                        aria-hidden="true"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-1.5 mt-7">
                  {job.stack.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono text-[11px] px-2.5 py-1 bg-white/[0.06] border border-white/10 text-[#E6E3DC]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
