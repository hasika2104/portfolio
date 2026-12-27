import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Code2, LineChart, Sparkles } from 'lucide-react';
import { FocusTrack, JOURNEY_LENSES, PROJECTS } from '../data/portfolio';

interface JourneyLensProps {
  activeTrack: Exclude<FocusTrack, 'all'>;
  onSelectTrack: (track: Exclude<FocusTrack, 'all'>) => void;
  onJumpToProjects: (track: FocusTrack) => void;
}

const ICONS = {
  software: Code2,
  data: LineChart,
  ai: Sparkles,
};

export const JourneyLens: React.FC<JourneyLensProps> = ({
  activeTrack,
  onSelectTrack,
  onJumpToProjects,
}) => {
  const current = JOURNEY_LENSES.find((l) => l.id === activeTrack) ?? JOURNEY_LENSES[0];
  const matchedProjects = PROJECTS.filter((p) => current.highlightedProjects.includes(p.id));

  return (
    <section id="journey" className="py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="rounded-[2rem] border border-ivory-300 bg-white p-6 sm:p-8 lg:p-10 shadow-soft">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-emerald-700">
                Explore My Journey
              </p>
              <h2 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-ink-950">
                Choose the lens you’re hiring for
              </h2>
            </div>

            {/* Segmented Control */}
            <div
              role="tablist"
              aria-label="Explore focus areas"
              className="inline-flex flex-wrap gap-1.5 rounded-2xl bg-ivory-100 p-1.5 border border-ivory-300/80"
            >
              {JOURNEY_LENSES.map((lens) => {
                const Icon = ICONS[lens.id];
                const isActive = lens.id === activeTrack;
                return (
                  <button
                    key={lens.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => onSelectTrack(lens.id)}
                    className={`relative inline-flex items-center gap-2 rounded-xl px-4 py-2 text-[13px] font-semibold transition-colors ${
                      isActive ? 'text-ivory-50' : 'text-ink-600 hover:text-ink-950'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="journey-lens-pill"
                        transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                        className="absolute inset-0 rounded-xl bg-ink-950 shadow-sm"
                      />
                    )}
                    <Icon className="relative z-10 h-3.5 w-3.5" />
                    <span className="relative z-10">{lens.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Dynamic Content Panel */}
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 grid gap-8 border-t border-ivory-200 pt-8 lg:grid-cols-12"
            >
              <div className="lg:col-span-7">
                <p className="font-serif text-2xl sm:text-[28px] leading-snug italic text-ink-900">
                  “{current.tagline}”
                </p>
                <p className="mt-3 text-[15px] leading-relaxed text-ink-500 max-w-2xl">
                  {current.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {current.keySkills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-ivory-300 bg-ivory-50 px-3 py-1 font-mono text-[11.5px] font-medium text-ink-700"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-5">
                  {current.proofPoints.map((pt) => (
                    <span
                      key={pt}
                      className="inline-flex items-center gap-1.5 text-[13px] font-medium text-emerald-700"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0" />
                      {pt}
                    </span>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5 flex flex-col justify-between gap-4 rounded-2xl bg-ivory-100/90 border border-ivory-200 p-5">
                <div>
                  <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-ink-400">
                    Relevant Projects ({matchedProjects.length})
                  </p>
                  <ul className="mt-3 space-y-2.5">
                    {matchedProjects.map((project) => (
                      <li
                        key={project.id}
                        className="flex items-center justify-between rounded-xl bg-white px-3.5 py-2.5 border border-ivory-200"
                      >
                        <div className="min-w-0 pr-3">
                          <p className="truncate text-[13.5px] font-semibold text-ink-900">
                            {project.shortTitle}
                          </p>
                          <p className="truncate font-mono text-[10.5px] text-ink-500">
                            {project.eyebrow}
                          </p>
                        </div>
                        <a
                          href="#projects"
                          onClick={() => onJumpToProjects(current.id)}
                          className="shrink-0 text-emerald-700 hover:text-emerald-900 transition-colors"
                          aria-label={`Jump to ${project.shortTitle}`}
                        >
                          <ArrowUpRight className="h-4 w-4" />
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    onJumpToProjects(current.id);
                    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-[13px] font-semibold text-white transition-colors hover:bg-emerald-700"
                >
                  Filter Projects for {current.label}
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
