import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  CheckCircle2,
  Github,
  Info,
  Layers,
  Lightbulb,
  Target,
  Wrench,
  X,
} from 'lucide-react';
import { ProjectItem } from '../data/portfolio';
import { ProjectVisual } from './ProjectVisual';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-ink-950/60 backdrop-blur-sm"
          />

          {/* Modal Sheet */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.97 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-[2rem] border border-ivory-300 bg-ivory-50 shadow-elevated"
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between gap-4 border-b border-ivory-300 bg-white/90 px-5 sm:px-8 py-4 backdrop-blur-md">
              <div className="min-w-0">
                <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.2em] text-emerald-700">
                  Case Study · {project.eyebrow}
                </p>
                <h2
                  id="project-modal-title"
                  className="truncate text-lg sm:text-xl font-bold text-ink-950 mt-0.5"
                >
                  {project.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-ivory-300 bg-ivory-100 text-ink-800 transition-colors hover:bg-ink-950 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="custom-scroll overflow-y-auto px-5 sm:px-8 py-6 sm:py-8 space-y-8">
              {/* Visual Banner */}
              <div className="max-w-2xl mx-auto">
                <ProjectVisual project={project} />
              </div>

              {/* Stack + Repo Strip */}
              <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-ivory-300 bg-white p-4">
                <div className="flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg bg-ivory-100 border border-ivory-200 px-2.5 py-1 font-mono text-[11.5px] font-medium text-ink-800"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-ink-950 px-4 py-2 text-[13px] font-semibold text-white hover:bg-emerald-700 transition-colors"
                >
                  <Github className="h-4 w-4" />
                  {project.githubLabel}
                </a>
              </div>

              {project.disclaimer && (
                <div className="flex items-start gap-2.5 rounded-2xl border border-amber-200 bg-amber-50/90 px-4 py-3 text-[13px] text-amber-900">
                  <Info className="h-4 w-4 shrink-0 mt-0.5 text-amber-600" />
                  <p>{project.disclaimer}</p>
                </div>
              )}

              {/* Problem Statement & Objectives */}
              <div className="grid gap-6 md:grid-cols-2">
                <section className="rounded-2xl border border-ivory-300 bg-white p-5">
                  <h3 className="flex items-center gap-2 text-[15px] font-bold text-ink-950">
                    <Target className="h-4 w-4 text-emerald-600" />
                    Problem Statement
                  </h3>
                  <p className="mt-3 text-[14px] leading-relaxed text-ink-600">
                    {project.problemStatement}
                  </p>
                </section>

                <section className="rounded-2xl border border-ivory-300 bg-white p-5">
                  <h3 className="flex items-center gap-2 text-[15px] font-bold text-ink-950">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                    Objectives
                  </h3>
                  <ul className="mt-3 space-y-2 text-[13.5px] leading-relaxed text-ink-600">
                    {project.objectives.map((obj) => (
                      <li key={obj} className="flex items-start gap-2">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
                        <span>{obj}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              </div>

              {/* Architecture Pipeline */}
              <section className="rounded-2xl border border-ivory-300 bg-white p-5 sm:p-6">
                <h3 className="flex items-center gap-2 text-[15px] font-bold text-ink-950">
                  <Layers className="h-4 w-4 text-emerald-600" />
                  Technology Architecture
                </h3>
                <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  {project.architecture.map((step, i) => (
                    <div
                      key={step.layer}
                      className="rounded-xl border border-ivory-200 bg-ivory-100/80 p-3.5"
                    >
                      <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-emerald-700">
                        Step 0{i + 1} · {step.layer}
                      </span>
                      <p className="mt-1.5 text-[12.5px] leading-snug text-ink-700">
                        {step.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Features & Contributions */}
              <div className="grid gap-6 md:grid-cols-2">
                <section className="rounded-2xl border border-ivory-300 bg-white p-5">
                  <h3 className="text-[15px] font-bold text-ink-950">Key Features</h3>
                  <ul className="mt-3 space-y-2 text-[13.5px] leading-relaxed text-ink-600">
                    {project.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2">
                        <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </section>

                <section className="rounded-2xl border border-ivory-300 bg-white p-5">
                  <h3 className="flex items-center gap-2 text-[15px] font-bold text-ink-950">
                    <Wrench className="h-4 w-4 text-emerald-600" />
                    My Contributions
                  </h3>
                  <ul className="mt-3 space-y-2 text-[13.5px] leading-relaxed text-ink-600">
                    {project.contributions.map((c) => (
                      <li key={c} className="flex items-start gap-2">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-ink-900" />
                        <span>{c}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              </div>

              {/* Verified Outcomes */}
              <section className="rounded-2xl border border-emerald-200 bg-emerald-50/75 p-5">
                <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-emerald-800">
                  Verified Findings &amp; Outcomes
                </h3>
                <ul className="mt-3 space-y-2 text-[14px] leading-relaxed text-emerald-950">
                  {project.findings.map((f) => (
                    <li key={f} className="flex items-start gap-2.5">
                      <CheckCircle2 className="h-4 w-4 text-emerald-700 shrink-0 mt-1" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </section>

              {/* Challenges & Solutions */}
              <section className="space-y-3">
                <h3 className="flex items-center gap-2 text-[15px] font-bold text-ink-950">
                  <Lightbulb className="h-4 w-4 text-amber-600" />
                  Challenges &amp; Engineering Decisions
                </h3>
                <div className="grid gap-4 md:grid-cols-2">
                  {project.challenges.map((item) => (
                    <div
                      key={item.challenge}
                      className="rounded-2xl border border-ivory-300 bg-white p-5 space-y-2"
                    >
                      <p className="font-mono text-[10.5px] uppercase tracking-wider text-ink-400">
                        Challenge
                      </p>
                      <p className="text-[13.5px] font-semibold text-ink-900 leading-snug">
                        {item.challenge}
                      </p>
                      <p className="pt-2 font-mono text-[10.5px] uppercase tracking-wider text-emerald-700">
                        Solution
                      </p>
                      <p className="text-[13.5px] text-ink-600 leading-relaxed">
                        {item.solution}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
