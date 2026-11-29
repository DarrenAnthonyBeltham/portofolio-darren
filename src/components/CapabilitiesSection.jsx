import React from 'react';
import { motion } from 'framer-motion';
import { CAPABILITIES, TECH_LEDGER } from '../data/portfolioData';

const EASE = [0.22, 1, 0.36, 1];

export default function CapabilitiesSection() {
  return (
    <section
      id="capabilities"
      className="w-full py-20 sm:py-28 bg-[#F4F2EC] border-b border-[#141413]/12"
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="pb-10 border-b border-[#141413]/12">
          <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#5A5852] mb-3">
            04 / Capabilities &amp; Stack
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-5xl tracking-[-0.03em] text-[#141413]">
            Disciplines &amp;{' '}
            <span className="font-serif italic font-normal">technical</span>{' '}
            ledger
          </h2>
        </div>

        {/* 3 Swiss Index Rows */}
        <div className="divide-y divide-[#141413]/12 border-b border-[#141413]/12">
          {CAPABILITIES.map((cap, idx) => (
            <motion.div
              key={cap.index}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: idx * 0.06, ease: EASE }}
              className="group py-8 sm:py-10 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-start"
            >
              <div className="lg:col-span-1 font-mono text-xs text-[#5A5852] group-hover:text-[#B8432A] transition-colors pt-1">
                {cap.index}
              </div>

              <div className="lg:col-span-4">
                <h3 className="font-display font-bold text-xl sm:text-2xl tracking-[-0.02em] text-[#141413]">
                  {cap.title}
                </h3>
              </div>

              <div className="lg:col-span-4">
                <p className="text-sm sm:text-[15px] leading-[1.65] text-[#5A5852]">
                  {cap.description}
                </p>
              </div>

              <div className="lg:col-span-3 flex flex-wrap lg:justify-end gap-1.5">
                {cap.deliverables.map((item) => (
                  <span
                    key={item}
                    className="font-mono text-[11px] px-2.5 py-1 border border-[#141413]/15 bg-[#FAF9F5] text-[#141413]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Technical Stack Matrix */}
        <div className="pt-14 sm:pt-16">
          <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#5A5852] mb-6">
            Core Technologies &amp; Tooling
          </div>

          <div className="border-t border-[#141413]/12 divide-y divide-[#141413]/12">
            {TECH_LEDGER.map((row) => (
              <div
                key={row.category}
                className="py-4 sm:py-5 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 items-baseline"
              >
                <div className="md:col-span-3 font-mono text-xs uppercase tracking-wider text-[#5A5852]">
                  {row.category}
                </div>
                <div className="md:col-span-9 flex flex-wrap gap-x-5 gap-y-2">
                  {row.items.map((tech) => (
                    <span
                      key={tech}
                      className="text-sm font-medium text-[#141413]"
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
