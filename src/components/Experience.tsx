import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Briefcase, CheckCircle2, Code2 } from 'lucide-react';
import { EXPERIENCES } from '../data/portfolio';

export const Experience: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 75%', 'end 65%'],
  });
  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="experience"
      className="py-20 sm:py-28 border-y border-ivory-300/70 bg-white/75"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-emerald-700">
            04 · Experience &amp; Internships
          </p>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-ink-950">
            Hands-on{' '}
            <span className="font-serif font-normal italic text-emerald-700">
              experience
            </span>{' '}
            &amp; applied work
          </h2>
          <p className="mt-3 text-[15px] text-ink-500 leading-relaxed">
            Grounded strictly in the internship and engineering experience listed on my uploaded
            resumes.
          </p>
        </div>

        {/* Animated Vertical Timeline */}
        <div ref={containerRef} className="relative mt-12 pl-8 sm:pl-12">
          {/* Track */}
          <div
            aria-hidden="true"
            className="absolute left-[11px] sm:left-[15px] top-3 bottom-3 w-[2px] bg-ivory-300 rounded-full"
          />
          <motion.div
            aria-hidden="true"
            style={{ scaleY: lineScaleY }}
            className="absolute left-[11px] sm:left-[15px] top-3 bottom-3 w-[2px] origin-top bg-gradient-to-b from-emerald-500 to-sky-500 rounded-full"
          />

          <div className="space-y-8">
            {EXPERIENCES.map((exp, idx) => {
              const Icon = exp.type === 'Internship' ? Briefcase : Code2;
              return (
                <motion.article
                  key={exp.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  className="relative"
                >
                  {/* Node Marker */}
                  <span
                    className={`absolute -left-8 sm:-left-12 top-6 flex h-6 w-6 sm:h-8 sm:w-8 items-center justify-center rounded-full ring-4 ring-ivory-100 ${
                      exp.type === 'Internship'
                        ? 'bg-emerald-600 text-white shadow-emerald'
                        : 'bg-ink-950 text-ivory-50'
                    }`}
                  >
                    <Icon className="h-3 w-3 sm:h-4 sm:w-4" />
                  </span>

                  <div className="rounded-[1.75rem] border border-ivory-300 bg-white p-6 sm:p-8 shadow-soft transition-all hover:shadow-elevated">
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <span className="inline-flex items-center rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 font-mono text-[10.5px] font-semibold uppercase tracking-wider text-emerald-800">
                          {exp.type}
                        </span>
                        <h3 className="mt-3 text-xl sm:text-2xl font-bold tracking-tight text-ink-950">
                          {exp.role}
                        </h3>
                        <p className="mt-1 text-[15px] font-medium text-ink-600">
                          {exp.organization}
                        </p>
                      </div>
                      <span className="rounded-xl bg-ivory-100 border border-ivory-200 px-3.5 py-1.5 font-mono text-[11.5px] font-medium text-ink-600">
                        {exp.periodLabel}
                      </span>
                    </div>

                    <p className="mt-4 text-[14.5px] leading-relaxed text-ink-600 max-w-3xl">
                      {exp.summary}
                    </p>

                    <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                      {exp.responsibilities.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 rounded-xl bg-ivory-50 border border-ivory-200/80 p-3.5 text-[13.5px] leading-snug text-ink-700"
                        >
                          <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-5 flex flex-wrap gap-2 pt-4 border-t border-ivory-200">
                      {exp.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-lg border border-ivory-300 bg-ivory-50 px-2.5 py-1 font-mono text-[11.5px] font-medium text-ink-700"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
