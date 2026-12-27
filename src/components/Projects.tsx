import React, { useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Github } from 'lucide-react';
import { FocusTrack, PROJECTS, ProjectItem } from '../data/portfolio';
import { ProjectVisual } from './ProjectVisual';

interface ProjectsProps {
  activeFilter: FocusTrack;
  onFilterChange: (track: FocusTrack) => void;
  onOpenProject: (project: ProjectItem) => void;
}

const FILTER_OPTIONS: { id: FocusTrack; label: string }[] = [
  { id: 'all', label: 'All Projects' },
  { id: 'ai', label: 'AI & ML' },
  { id: 'data', label: 'Data Analytics' },
  { id: 'software', label: 'Full-Stack' },
];

export const Projects: React.FC<ProjectsProps> = ({
  activeFilter,
  onFilterChange,
  onOpenProject,
}) => {
  const filteredProjects = useMemo(() => {
    if (activeFilter === 'all') return PROJECTS;
    return PROJECTS.filter((p) => p.categories.includes(activeFilter));
  }, [activeFilter]);

  return (
    <section id="projects" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-emerald-700">
              03 · Featured Work
            </p>
            <h2 className="mt-3 text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-ink-950">
              Selected{' '}
              <span className="font-serif font-normal italic text-emerald-700">
                case studies
              </span>
            </h2>
            <p className="mt-3 max-w-xl text-[15.5px] text-ink-500 leading-relaxed">
              Real builds drawn directly from my resumes — spanning causal pricing analytics,
              customer retention ML, RAG-powered AI, full-stack web apps, and delivery EDA.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects"
            className="inline-flex flex-wrap gap-1.5 rounded-2xl bg-white p-1.5 border border-ivory-300 shadow-soft"
          >
            {FILTER_OPTIONS.map((opt) => {
              const active = activeFilter === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onFilterChange(opt.id)}
                  className={`relative rounded-xl px-3.5 py-2 text-[12.5px] font-semibold transition-colors ${
                    active ? 'text-ivory-50' : 'text-ink-600 hover:text-ink-950'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="projects-filter-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      className="absolute inset-0 rounded-xl bg-ink-950"
                    />
                  )}
                  <span className="relative z-10">{opt.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Alternating Showcase List */}
        <div className="mt-12 space-y-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => {
              const reversed = index % 2 === 1;
              return (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="group rounded-[2rem] border border-ivory-300 bg-white p-4 sm:p-6 lg:p-7 shadow-soft transition-all duration-300 hover:shadow-elevated hover:border-ivory-300"
                >
                  <div className="grid gap-7 lg:grid-cols-12 lg:items-center">
                    {/* Visual Panel */}
                    <div
                      className={`lg:col-span-6 ${reversed ? 'lg:order-2' : 'lg:order-1'}`}
                    >
                      <button
                        type="button"
                        onClick={() => onOpenProject(project)}
                        className="block w-full text-left transition-transform duration-300 group-hover:scale-[1.01] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 rounded-2xl"
                        aria-label={`Open ${project.title} case study`}
                      >
                        <ProjectVisual project={project} />
                      </button>
                    </div>

                    {/* Content Panel */}
                    <div
                      className={`lg:col-span-6 flex flex-col justify-between px-1 sm:px-2 lg:px-4 ${
                        reversed ? 'lg:order-1' : 'lg:order-2'
                      }`}
                    >
                      <div>
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-emerald-700">
                            0{index + 1} · {project.eyebrow}
                          </span>
                        </div>

                        <h3 className="mt-3 text-2xl sm:text-[28px] font-bold tracking-[-0.025em] leading-[1.18] text-ink-950">
                          {project.title}
                        </h3>

                        <p className="mt-3 text-[15px] leading-[1.68] text-ink-600">
                          {project.tagline}
                        </p>

                        {/* Compact Real Highlights */}
                        <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3 rounded-2xl bg-ivory-100/90 border border-ivory-200 p-3.5">
                          {project.highlightMetrics.map((m) => (
                            <div key={m.label} className="min-w-0">
                              <p className="text-[14px] sm:text-[15px] font-bold text-ink-950 truncate">
                                {m.value}
                              </p>
                              <p className="font-mono text-[10px] text-ink-500 truncate">
                                {m.label}
                              </p>
                            </div>
                          ))}
                        </div>

                        {/* Tech Stack Tags */}
                        <div className="mt-5 flex flex-wrap gap-1.5">
                          {project.stack.map((tech) => (
                            <span
                              key={tech}
                              className="rounded-lg border border-ivory-300 bg-ivory-50 px-2.5 py-1 font-mono text-[11.5px] font-medium text-ink-700"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="mt-7 flex flex-wrap items-center gap-3 pt-5 border-t border-ivory-200">
                        <button
                          type="button"
                          onClick={() => onOpenProject(project)}
                          className="inline-flex items-center gap-2 rounded-xl bg-ink-950 px-5 py-2.5 text-[13.5px] font-semibold text-ivory-50 transition-all hover:bg-emerald-700 hover:shadow-emerald"
                        >
                          View Project
                          <ArrowUpRight className="h-4 w-4" />
                        </button>

                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-xl border border-ivory-300 bg-white px-4 py-2.5 text-[13.5px] font-semibold text-ink-800 transition-colors hover:border-ink-900 hover:text-ink-950"
                        >
                          <Github className="h-4 w-4" />
                          {project.githubLabel}
                        </a>
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
