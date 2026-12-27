import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowDown,
  ArrowUpRight,
  Code2,
  Database,
  Download,
  Github,
  Linkedin,
  Mail,
  Sparkles,
  FileText,
  ChevronDown,
} from 'lucide-react';
import { PROFILE, RESUMES } from '../data/portfolio';

const LeetCodeIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z" />
  </svg>
);

export const Hero: React.FC = () => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [resumeMenuOpen, setResumeMenuOpen] = useState(false);

  useEffect(() => {
    const id = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % PROFILE.roles.length);
    }, 2600);
    return () => window.clearInterval(id);
  }, []);

  return (
    <section
      id="top"
      className="relative min-h-[100svh] flex flex-col justify-center overflow-hidden pt-28 pb-16 sm:pt-32 sm:pb-20 hero-mesh"
    >
      {/* Subtle architectural dot backdrop */}
      <div
        className="pointer-events-none absolute inset-0 bg-dot-grid [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_75%)] opacity-70"
        aria-hidden="true"
      />

      {/* Ambient decorative blurs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full bg-emerald-400/15 blur-3xl animate-float-slow"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 -left-20 h-80 w-80 rounded-full bg-sky-400/15 blur-3xl animate-float-slower"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2.5 rounded-full border border-emerald-200/80 bg-white/85 px-3.5 py-1.5 shadow-soft backdrop-blur-sm"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-600" />
              </span>
              <span className="font-mono text-[11px] font-medium tracking-tight text-ink-700">
                {PROFILE.availability}
              </span>
            </motion.div>

            {/* Name & Animated Role */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.06 }}
              className="mt-7 flex flex-wrap items-center gap-3"
            >
              <span className="font-mono text-xs sm:text-[13px] font-semibold tracking-[0.22em] text-ink-900">
                {PROFILE.name}
              </span>
              <span className="h-1 w-1 rounded-full bg-ink-400" aria-hidden="true" />
              <div className="relative h-6 overflow-hidden min-w-[185px]">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={PROFILE.roles[roleIndex]}
                    initial={{ y: 18, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -18, opacity: 0 }}
                    transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                    className="inline-flex items-center font-mono text-xs sm:text-[13px] font-medium text-emerald-700"
                  >
                    {PROFILE.roles[roleIndex]}
                  </motion.span>
                </AnimatePresence>
              </div>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="mt-4 text-[clamp(2.45rem,5.4vw,4.6rem)] font-bold leading-[1.03] tracking-[-0.035em] text-ink-950"
            >
              {PROFILE.headlineLead}{' '}
              <span className="font-serif font-normal italic text-emerald-700 tracking-[-0.01em] whitespace-nowrap sm:whitespace-normal">
                {PROFILE.headlineAccent}
              </span>
            </motion.h1>

            {/* Supporting Paragraph */}
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-6 max-w-2xl text-[16px] sm:text-[18px] leading-[1.65] text-ink-500"
            >
              {PROFILE.heroSummary}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.28 }}
              className="mt-9 flex flex-wrap items-center gap-3.5"
            >
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-2xl bg-ink-950 px-6 py-3.5 text-[14px] font-semibold text-ivory-50 shadow-elevated transition-all duration-200 hover:-translate-y-0.5 hover:bg-emerald-700 hover:shadow-emerald"
              >
                Explore My Work
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              {/* Dual Resume Download */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setResumeMenuOpen((v) => !v)}
                  aria-expanded={resumeMenuOpen}
                  className="inline-flex items-center gap-2 rounded-2xl border border-ivory-300 bg-white px-5 py-3.5 text-[14px] font-semibold text-ink-900 shadow-soft transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-500 hover:text-emerald-700"
                >
                  <Download className="h-4 w-4" />
                  Download Resume
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform ${
                      resumeMenuOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {resumeMenuOpen && (
                    <>
                      <div
                        className="fixed inset-0 z-10"
                        onClick={() => setResumeMenuOpen(false)}
                        aria-hidden="true"
                      />
                      <motion.div
                        initial={{ opacity: 0, y: 8, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 6, scale: 0.97 }}
                        transition={{ duration: 0.16 }}
                        className="absolute left-0 mt-2.5 w-72 rounded-2xl border border-ivory-300 bg-white p-2 shadow-elevated z-20"
                      >
                        {RESUMES.map((resume) => (
                          <a
                            key={resume.id}
                            href={resume.href}
                            download={resume.filename}
                            onClick={() => setResumeMenuOpen(false)}
                            className="flex items-start gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-emerald-50 group"
                          >
                            <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-ivory-200 text-ink-700 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                              <FileText className="h-4 w-4" />
                            </span>
                            <div>
                              <p className="text-[13px] font-semibold text-ink-900">
                                {resume.label}
                              </p>
                              <p className="text-[11px] text-ink-500">{resume.subtitle}</p>
                            </div>
                          </a>
                        ))}
                      </motion.div>
                    </>
                  )}
                </AnimatePresence>
              </div>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-2xl px-4 py-3.5 text-[14px] font-semibold text-ink-700 transition-colors hover:text-emerald-700"
              >
                <Mail className="h-4 w-4" />
                Let’s Connect
              </a>
            </motion.div>

            {/* Social Row */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.36 }}
              className="mt-9 flex flex-wrap items-center gap-3"
            >
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="inline-flex items-center gap-2 rounded-full border border-ivory-300 bg-white/80 px-3.5 py-2 text-[12.5px] font-medium text-ink-700 transition-all hover:border-ink-900 hover:text-ink-950"
              >
                <Github className="h-3.5 w-3.5" />
                GitHub
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="inline-flex items-center gap-2 rounded-full border border-ivory-300 bg-white/80 px-3.5 py-2 text-[12.5px] font-medium text-ink-700 transition-all hover:border-sky-600 hover:text-sky-700"
              >
                <Linkedin className="h-3.5 w-3.5" />
                LinkedIn
              </a>
              <a
                href={PROFILE.leetcodeUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LeetCode profile"
                className="inline-flex items-center gap-2 rounded-full border border-ivory-300 bg-white/80 px-3.5 py-2 text-[12.5px] font-medium text-ink-700 transition-all hover:border-amber-600 hover:text-amber-700"
              >
                <LeetCodeIcon className="h-3.5 w-3.5" />
                LeetCode (300+)
              </a>
            </motion.div>
          </div>

          {/* Right Abstract Developer Triad Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative mx-auto aspect-square w-full max-w-[440px]">
              {/* Crisp background canvas */}
              <div className="absolute inset-0 rounded-[2.25rem] border border-ivory-300/90 bg-white/80 shadow-elevated backdrop-blur-md overflow-hidden">
                <div className="absolute inset-0 bg-line-grid opacity-60" aria-hidden="true" />
                <div
                  className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-emerald-50/80 to-transparent"
                  aria-hidden="true"
                />

                {/* Orbital SVG Geometry connecting Code, Data & AI */}
                <svg
                  viewBox="0 0 400 400"
                  className="h-full w-full"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient id="ringGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#10B981" stopOpacity="0.45" />
                      <stop offset="50%" stopColor="#0284C7" stopOpacity="0.35" />
                      <stop offset="100%" stopColor="#0F172A" stopOpacity="0.18" />
                    </linearGradient>
                    <radialGradient id="coreGlow" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#10B981" stopOpacity="0.22" />
                      <stop offset="100%" stopColor="#10B981" stopOpacity="0" />
                    </radialGradient>
                  </defs>

                  <circle cx="200" cy="200" r="145" fill="url(#coreGlow)" />
                  <circle
                    cx="200"
                    cy="200"
                    r="138"
                    fill="none"
                    stroke="url(#ringGrad)"
                    strokeWidth="1.2"
                    strokeDasharray="4 6"
                  />
                  <circle
                    cx="200"
                    cy="200"
                    r="92"
                    fill="none"
                    stroke="rgba(15,23,42,0.09)"
                    strokeWidth="1"
                  />

                  {/* Connecting triad lines */}
                  <polygon
                    points="200,68 88,268 312,268"
                    fill="rgba(16,185,129,0.035)"
                    stroke="rgba(5,150,105,0.28)"
                    strokeWidth="1.25"
                  />
                  <line x1="200" y1="68" x2="200" y2="200" stroke="rgba(15,23,42,0.08)" strokeDasharray="3 4" />
                  <line x1="88" y1="268" x2="200" y2="200" stroke="rgba(15,23,42,0.08)" strokeDasharray="3 4" />
                  <line x1="312" y1="268" x2="200" y2="200" stroke="rgba(15,23,42,0.08)" strokeDasharray="3 4" />
                </svg>

                {/* Center Monogram Core */}
                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center justify-center">
                  <div className="flex h-24 w-24 flex-col items-center justify-center rounded-3xl bg-ink-950 text-ivory-50 shadow-elevated ring-4 ring-white">
                    <span className="font-serif text-3xl italic leading-none text-emerald-400">
                      IH
                    </span>
                    <span className="mt-1 font-mono text-[9px] uppercase tracking-[0.2em] text-ivory-200/75">
                      B.Tech ’27
                    </span>
                  </div>
                </div>

                {/* Top Node — AI / ML */}
                <motion.div
                  animate={{ y: [0, -6, 0] }}
                  transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute left-1/2 top-7 -translate-x-1/2 flex items-center gap-2.5 rounded-2xl border border-indigo-200/80 bg-white px-3.5 py-2.5 shadow-soft"
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                    <Sparkles className="h-4 w-4" />
                  </span>
                  <div className="leading-tight">
                    <p className="text-[12px] font-bold text-ink-900">AI &amp; ML</p>
                    <p className="font-mono text-[10px] text-ink-500">RAG · GPT · Double ML</p>
                  </div>
                </motion.div>

                {/* Bottom-Left Node — Full-Stack */}
                <motion.div
                  animate={{ y: [0, 6, 0] }}
                  transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
                  className="absolute bottom-14 left-4 sm:left-6 flex items-center gap-2.5 rounded-2xl border border-emerald-200/80 bg-white px-3.5 py-2.5 shadow-soft"
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                    <Code2 className="h-4 w-4" />
                  </span>
                  <div className="leading-tight">
                    <p className="text-[12px] font-bold text-ink-900">Software</p>
                    <p className="font-mono text-[10px] text-ink-500">React · Node · FastAPI</p>
                  </div>
                </motion.div>

                {/* Bottom-Right Node — Data Analytics */}
                <motion.div
                  animate={{ y: [0, -5, 0] }}
                  transition={{ duration: 5.6, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
                  className="absolute bottom-14 right-4 sm:right-6 flex items-center gap-2.5 rounded-2xl border border-sky-200/80 bg-white px-3.5 py-2.5 shadow-soft"
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-sky-50 text-sky-700">
                    <Database className="h-4 w-4" />
                  </span>
                  <div className="leading-tight">
                    <p className="text-[12px] font-bold text-ink-900">Data</p>
                    <p className="font-mono text-[10px] text-ink-500">SQL · Pandas · EDA</p>
                  </div>
                </motion.div>

                {/* Bottom Footer Bar with Real Grounded Facts */}
                <div className="absolute inset-x-0 bottom-0 flex items-center justify-between border-t border-ivory-200/90 bg-ivory-50/90 px-5 py-2.5 font-mono text-[10px] text-ink-500">
                  <span>CGPA 8.2/10</span>
                  <span className="text-emerald-700 font-semibold">300+ LeetCode</span>
                  <span>5 Projects</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.65, duration: 0.5 }}
          className="mt-14 hidden sm:flex items-center justify-between border-t border-ivory-300/70 pt-5"
        >
          <a
            href="#journey"
            className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-ink-500 hover:text-emerald-700 transition-colors"
          >
            <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
            Scroll to explore
          </a>
          <div className="flex items-center gap-6 font-mono text-[11px] text-ink-400">
            <span>ANITS · B.Tech Computer Science</span>
            <span className="hidden md:inline">•</span>
            <span className="hidden md:inline">APSSDC Data Analysis Intern</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
