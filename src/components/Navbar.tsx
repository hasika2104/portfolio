import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { Menu, X, Download, ChevronDown, FileText } from 'lucide-react';
import { NAV_ITEMS, PROFILE, RESUMES } from '../data/portfolio';

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const sectionIds = NAV_ITEMS.map((item) => item.href.replace('#', ''));
      let current = '';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 160 && rect.bottom >= 120) {
            current = `#${id}`;
            break;
          }
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        setResumeOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <header className="fixed top-0 inset-x-0 z-50">
      {/* Subtle top reading progress bar */}
      <motion.div
        style={{ scaleX }}
        className="h-[2px] w-full origin-left bg-gradient-to-r from-emerald-500 via-sky-500 to-emerald-600"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-3">
        <nav
          aria-label="Primary navigation"
          className={`flex items-center justify-between rounded-2xl px-4 sm:px-5 py-2.5 transition-all duration-300 ${
            scrolled
              ? 'bg-white/85 backdrop-blur-xl border border-ivory-300/90 shadow-soft'
              : 'bg-ivory-100/60 backdrop-blur-md border border-transparent'
          }`}
        >
          {/* Brand Monogram */}
          <a
            href="#top"
            className="group flex items-center gap-2.5 focus-visible:outline-none"
            onClick={() => setMobileOpen(false)}
          >
            <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-ink-950 text-xs font-bold tracking-tight text-ivory-50 transition-transform duration-200 group-hover:scale-105">
              {PROFILE.initials}
              <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full bg-emerald-500 ring-2 ring-ivory-100" />
            </span>
            <span className="hidden sm:flex flex-col leading-none">
              <span className="text-[13px] font-bold tracking-tight text-ink-900">
                Ippili Hasika
              </span>
              <span className="font-mono text-[10px] text-ink-500 mt-0.5">
                code · data · ai
              </span>
            </span>
          </a>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-1 rounded-full bg-ivory-200/70 p-1 border border-ivory-300/60">
            {NAV_ITEMS.map((item) => {
              const active = activeSection === item.href;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className={`relative px-3.5 py-1.5 text-[13px] font-medium rounded-full transition-colors ${
                    active ? 'text-ink-900' : 'text-ink-500 hover:text-ink-900'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-white shadow-sm border border-ivory-300/70"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </a>
              );
            })}
          </div>

          {/* Right Resume Dropdown + Mobile Toggle */}
          <div className="flex items-center gap-2">
            <div className="relative hidden sm:block">
              <button
                type="button"
                onClick={() => setResumeOpen((v) => !v)}
                aria-expanded={resumeOpen}
                aria-haspopup="menu"
                className="inline-flex items-center gap-1.5 rounded-xl bg-ink-950 px-3.5 py-2 text-[13px] font-semibold text-ivory-50 transition-all hover:bg-emerald-700 hover:shadow-emerald"
              >
                <Download className="h-3.5 w-3.5" />
                Resume
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                    resumeOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              <AnimatePresence>
                {resumeOpen && (
                  <>
                    <div
                      className="fixed inset-0 z-10"
                      onClick={() => setResumeOpen(false)}
                      aria-hidden="true"
                    />
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 6, scale: 0.97 }}
                      transition={{ duration: 0.16 }}
                      role="menu"
                      className="absolute right-0 mt-2.5 w-72 rounded-2xl border border-ivory-300 bg-white p-2 shadow-elevated z-20"
                    >
                      <p className="px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider text-ink-400">
                        Select Verified Resume PDF
                      </p>
                      {RESUMES.map((resume) => (
                        <a
                          key={resume.id}
                          href={resume.href}
                          download={resume.filename}
                          role="menuitem"
                          onClick={() => setResumeOpen(false)}
                          className="flex items-start gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-emerald-50 group"
                        >
                          <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-ivory-200 text-ink-700 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                            <FileText className="h-4 w-4" />
                          </span>
                          <div className="min-w-0">
                            <div className="text-[13px] font-semibold text-ink-900">
                              {resume.label}
                            </div>
                            <div className="text-[11px] text-ink-500">
                              {resume.subtitle}
                            </div>
                          </div>
                        </a>
                      ))}
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="inline-flex md:hidden h-10 w-10 items-center justify-center rounded-xl border border-ivory-300 bg-white text-ink-900"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18 }}
              className="md:hidden mt-2 rounded-2xl border border-ivory-300 bg-white/95 backdrop-blur-xl p-4 shadow-elevated"
            >
              <div className="flex flex-col gap-1">
                {NAV_ITEMS.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="rounded-xl px-4 py-2.5 text-[15px] font-medium text-ink-800 hover:bg-emerald-50 hover:text-emerald-700 transition-colors"
                  >
                    {item.label}
                  </a>
                ))}
              </div>
              <div className="mt-4 pt-3 border-t border-ivory-200 grid grid-cols-1 gap-2">
                {RESUMES.map((resume) => (
                  <a
                    key={resume.id}
                    href={resume.href}
                    download={resume.filename}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-between rounded-xl bg-ivory-100 border border-ivory-300 px-3.5 py-2.5 text-[13px] font-semibold text-ink-900 hover:border-emerald-500"
                  >
                    <span>{resume.label}</span>
                    <Download className="h-4 w-4 text-emerald-600" />
                  </a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
};
