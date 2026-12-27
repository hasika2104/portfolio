import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Award,
  BadgeCheck,
  Code2,
  GraduationCap,
  Trophy,
} from 'lucide-react';
import { ACHIEVEMENTS, CERTIFICATIONS, EDUCATION, PROFILE } from '../data/portfolio';

export const Credentials: React.FC = () => {
  return (
    <section id="credentials" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-emerald-700">
            05 · Credentials &amp; Recognition
          </p>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-ink-950">
            Education,{' '}
            <span className="font-serif font-normal italic text-emerald-700">
              certifications
            </span>{' '}
            &amp; achievements
          </h2>
        </div>

        {/* Education Feature Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mt-10 rounded-[2rem] border border-ivory-300 bg-white p-6 sm:p-8 lg:p-10 shadow-soft"
        >
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 font-mono text-[11px] font-semibold text-emerald-800">
                <GraduationCap className="h-3.5 w-3.5" />
                Education · {EDUCATION.timeline}
              </div>
              <h3 className="mt-4 text-2xl sm:text-3xl font-bold tracking-tight text-ink-950">
                {EDUCATION.institution}
              </h3>
              <p className="mt-1.5 text-[16px] text-ink-600 font-medium">
                {EDUCATION.degree} in {EDUCATION.major}
              </p>

              <div className="mt-6">
                <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-ink-400">
                  Core CS Coursework
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {EDUCATION.coursework.map((course) => (
                    <span
                      key={course}
                      className="rounded-xl border border-ivory-300 bg-ivory-50 px-3 py-1.5 text-[12.5px] font-medium text-ink-800"
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 flex lg:justify-end">
              <div className="w-full lg:w-auto rounded-3xl bg-ink-950 p-7 text-ivory-50 text-center min-w-[200px] shadow-elevated">
                <p className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-emerald-400">
                  Current CGPA
                </p>
                <p className="mt-2 font-serif italic text-5xl text-white">
                  {EDUCATION.cgpa.split('/')[0].trim()}
                </p>
                <p className="mt-1 font-mono text-xs text-ivory-200/70">out of 10</p>
                <div className="mt-4 border-t border-white/10 pt-3 font-mono text-[11px] text-ivory-200/80">
                  Class of 2027
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Certifications & Achievements Split */}
        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          {/* Certifications */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 rounded-[2rem] border border-ivory-300 bg-white p-6 sm:p-8 shadow-soft flex flex-col"
          >
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-50 text-sky-700 border border-sky-200/70">
                <BadgeCheck className="h-[18px] w-[18px]" />
              </span>
              <div>
                <h3 className="text-xl font-bold text-ink-950">Certifications</h3>
                <p className="font-mono text-[11px] text-ink-400">Verified on resumes</p>
              </div>
            </div>

            <div className="mt-6 space-y-3.5 flex-1">
              {CERTIFICATIONS.map((cert) => (
                <div
                  key={cert.title}
                  className="rounded-2xl border border-ivory-200 bg-ivory-50/90 p-4 transition-colors hover:border-sky-300 hover:bg-white"
                >
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="text-[14.5px] font-bold text-ink-950 leading-snug">
                      {cert.title}
                    </h4>
                  </div>
                  <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center rounded-md bg-white border border-ivory-300 px-2 py-0.5 font-mono text-[11px] font-semibold text-sky-700">
                      {cert.issuer}
                    </span>
                    <span className="text-[12px] text-ink-500">{cert.focus}</span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Achievements + LeetCode Spotlight */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="lg:col-span-7 rounded-[2rem] border border-ivory-300 bg-white p-6 sm:p-8 shadow-soft"
          >
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-50 text-amber-700 border border-amber-200/70">
                  <Trophy className="h-4 w-4" />
                </span>
                <div>
                  <h3 className="text-xl font-bold text-ink-950">Achievements &amp; Hackathons</h3>
                  <p className="font-mono text-[11px] text-ink-400">
                    DSA consistency &amp; competition experience
                  </p>
                </div>
              </div>

              <a
                href={PROFILE.leetcodeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-amber-300 bg-amber-50 px-3.5 py-2 font-mono text-[11.5px] font-semibold text-amber-800 hover:bg-amber-600 hover:text-white transition-colors"
              >
                <Code2 className="h-3.5 w-3.5" />
                LeetCode Profile
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>

            <div className="mt-6 grid gap-3.5">
              {ACHIEVEMENTS.map((item) => (
                <div
                  key={item.title}
                  className="flex flex-col sm:flex-row sm:items-center gap-4 rounded-2xl border border-ivory-200 bg-ivory-50/85 p-4 sm:p-5 transition-colors hover:border-emerald-300 hover:bg-white"
                >
                  <div className="flex h-14 w-16 shrink-0 items-center justify-center rounded-2xl bg-ink-950 font-mono text-sm font-bold text-emerald-400">
                    {item.metric || <Award className="h-5 w-5" />}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-[10.5px] uppercase tracking-wider text-emerald-700 font-semibold">
                        {item.category}
                      </span>
                    </div>
                    <h4 className="mt-0.5 text-[15.5px] font-bold text-ink-950">
                      {item.title}
                    </h4>
                    <p className="mt-1 text-[13.5px] text-ink-600 leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                  {item.href && (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex shrink-0 items-center gap-1 rounded-xl border border-ivory-300 bg-white px-3 py-2 text-[12px] font-semibold text-ink-800 hover:border-emerald-500 hover:text-emerald-700 transition-colors"
                    >
                      Open
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
