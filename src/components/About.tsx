import React from 'react';
import { motion } from 'framer-motion';
import { ABOUT_HIGHLIGHTS, ABOUT_PILLARS, EDUCATION } from '../data/portfolio';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-5"
          >
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-emerald-700">
              01 · About Me
            </p>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-[-0.03em] leading-[1.12] text-ink-950">
              Curious builder turning{' '}
              <span className="font-serif font-normal italic text-emerald-700">
                questions
              </span>{' '}
              into working systems.
            </h2>

            {/* Stat Grid */}
            <div className="mt-9 grid grid-cols-2 gap-3.5">
              {ABOUT_HIGHLIGHTS.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-ivory-300 bg-white p-4 sm:p-5 shadow-soft"
                >
                  <div className="text-2xl sm:text-[28px] font-bold tracking-tight text-ink-950">
                    {stat.value}
                  </div>
                  <div className="mt-1 text-[13px] font-semibold text-ink-800">
                    {stat.label}
                  </div>
                  <div className="mt-0.5 font-mono text-[10.5px] text-ink-400">
                    {stat.sub}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Narrative Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="lg:col-span-7 flex flex-col justify-between gap-8"
          >
            <div className="space-y-5 text-[16px] leading-[1.75] text-ink-700">
              <p>
                I’m a Computer Science undergraduate at{' '}
                <strong className="font-semibold text-ink-950">
                  {EDUCATION.institution} ({EDUCATION.timeline})
                </strong>{' '}
                with a <strong className="font-semibold text-ink-950">{EDUCATION.cgpa} CGPA</strong>.
                My work sits deliberately across software engineering, data analytics, and applied AI —
                because the best modern products need clean code, honest data, and thoughtful automation together.
              </p>
              <p>
                During my <strong className="font-semibold text-ink-950">Data Analysis internship at APSSDC</strong>,
                I learned how real datasets behave before they ever look clean in a chart. That discipline
                carries straight into my projects: validating 73,100 retail records with SQL and Double Machine
                Learning in <em>EconoCausal</em>, modeling churn on 7,043 IBM Telco customers, shipping a
                FastAPI + RAG career copilot, and building a direct farmer marketplace with React, Node.js,
                MongoDB, and n8n.
              </p>
              <p>
                Outside project builds, I sharpen algorithmic fundamentals with{' '}
                <strong className="font-semibold text-ink-950">300+ solved problems on LeetCode</strong>{' '}
                and participate in hackathons including the{' '}
                <strong className="font-semibold text-ink-950">Smart India Hackathon (SIH)</strong> and{' '}
                <strong className="font-semibold text-ink-950">Adobe India Hackathon</strong>. I’m looking
                to contribute to teams building reliable software, insightful analytics platforms, or practical AI products.
              </p>
            </div>

            {/* Editorial Principles Strip */}
            <div className="grid gap-4 sm:grid-cols-3 border-t border-ivory-300 pt-7">
              {ABOUT_PILLARS.map((pillar, i) => (
                <div key={pillar.title} className="space-y-2">
                  <span className="font-mono text-[11px] font-semibold text-emerald-700">
                    0{i + 1}
                  </span>
                  <h3 className="text-[14.5px] font-bold text-ink-950 leading-snug">
                    {pillar.title}
                  </h3>
                  <p className="text-[13px] leading-relaxed text-ink-500">
                    {pillar.text}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
