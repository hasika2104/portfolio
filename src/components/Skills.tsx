import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Layers, Sparkles } from 'lucide-react';
import { FocusTrack, PROJECTS, SKILL_GROUPS } from '../data/portfolio';

const ACCENT_MAP = {
  emerald: {
    dot: 'bg-emerald-500',
    badgeHover: 'hover:border-emerald-400 hover:bg-emerald-50 hover:text-emerald-800',
    badgeActive: 'border-emerald-500 bg-emerald-600 text-white shadow-sm',
    ring: 'hover:border-emerald-300',
  },
  sky: {
    dot: 'bg-sky-500',
    badgeHover: 'hover:border-sky-400 hover:bg-sky-50 hover:text-sky-800',
    badgeActive: 'border-sky-600 bg-sky-600 text-white shadow-sm',
    ring: 'hover:border-sky-300',
  },
  indigo: {
    dot: 'bg-indigo-500',
    badgeHover: 'hover:border-indigo-400 hover:bg-indigo-50 hover:text-indigo-800',
    badgeActive: 'border-indigo-600 bg-indigo-600 text-white shadow-sm',
    ring: 'hover:border-indigo-300',
  },
  amber: {
    dot: 'bg-amber-500',
    badgeHover: 'hover:border-amber-400 hover:bg-amber-50 hover:text-amber-800',
    badgeActive: 'border-amber-600 bg-amber-600 text-white shadow-sm',
    ring: 'hover:border-amber-300',
  },
  slate: {
    dot: 'bg-ink-500',
    badgeHover: 'hover:border-ink-400 hover:bg-ivory-200 hover:text-ink-950',
    badgeActive: 'border-ink-900 bg-ink-900 text-white shadow-sm',
    ring: 'hover:border-ink-300',
  },
};

const FILTER_TABS: { id: FocusTrack; label: string }[] = [
  { id: 'all', label: 'All Capabilities' },
  { id: 'software', label: 'Software & Full-Stack' },
  { id: 'data', label: 'Data Science & BI' },
  { id: 'ai', label: 'AI & ML' },
];

export const Skills: React.FC = () => {
  const [filter, setFilter] = useState<FocusTrack>('all');
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);

  const visibleGroups = useMemo(() => {
    if (filter === 'all') return SKILL_GROUPS;
    return SKILL_GROUPS.filter((g) => g.tracks.includes(filter));
  }, [filter]);

  // Map a clicked skill to matching resume projects honestly
  const matchedProjects = useMemo(() => {
    if (!selectedSkill) return [];
    const needle = selectedSkill.toLowerCase().replace('.js', '').replace(' dashboards', '');
    return PROJECTS.filter((p) => {
      const haystack = [
        p.title,
        p.summary,
        p.stack.join(' '),
        p.features.join(' '),
        p.architecture.map((a) => `${a.layer} ${a.detail}`).join(' '),
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(needle) || (needle === 'openai gpt' && haystack.includes('gpt'));
    });
  }, [selectedSkill]);

  return (
    <section
      id="skills"
      className="relative py-20 sm:py-28 border-y border-ivory-300/70 bg-white/70"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-emerald-700">
              02 · Technical Toolkit
            </p>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-ink-950">
              Skills organized by{' '}
              <span className="font-serif font-normal italic text-emerald-700">
                what I build
              </span>
            </h2>
            <p className="mt-3 max-w-xl text-[15px] text-ink-500">
              Every skill below is verified from my resumes and hands-on projects. Click any skill
              to see where I’ve applied it.
            </p>
          </div>

          {/* Filter Pills */}
          <div
            role="tablist"
            aria-label="Filter skills by domain"
            className="inline-flex flex-wrap gap-1.5 rounded-2xl bg-ivory-100 p-1.5 border border-ivory-300/80"
          >
            {FILTER_TABS.map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setFilter(tab.id);
                    setSelectedSkill(null);
                  }}
                  className={`relative rounded-xl px-3.5 py-2 text-[12.5px] font-semibold transition-colors ${
                    active ? 'text-ivory-50' : 'text-ink-600 hover:text-ink-950'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="skills-filter-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      className="absolute inset-0 rounded-xl bg-ink-950"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Skill Cross-Reference Strip */}
        {selectedSkill && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-7 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-emerald-200 bg-emerald-50/80 px-5 py-3.5"
          >
            <div className="flex flex-wrap items-center gap-3">
              <Sparkles className="h-4 w-4 text-emerald-700 shrink-0" />
              <span className="text-[13.5px] font-semibold text-ink-900">
                {selectedSkill}:
              </span>
              {matchedProjects.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {matchedProjects.map((p) => (
                    <a
                      key={p.id}
                      href="#projects"
                      className="rounded-lg bg-white px-2.5 py-1 text-[12px] font-medium text-emerald-800 border border-emerald-200 hover:bg-emerald-600 hover:text-white transition-colors"
                    >
                      {p.shortTitle}
                    </a>
                  ))}
                </div>
              ) : (
                <span className="text-[13px] text-ink-600">
                  Listed in technical foundation &amp; coursework/internship toolkit.
                </span>
              )}
            </div>
            <button
              type="button"
              onClick={() => setSelectedSkill(null)}
              className="font-mono text-[11px] font-medium text-ink-500 hover:text-ink-900"
            >
              Clear
            </button>
          </motion.div>
        )}

        {/* Cluster Grid */}
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visibleGroups.map((group, idx) => {
            const accent = ACCENT_MAP[group.accent];
            return (
              <motion.article
                key={group.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: Math.min(idx * 0.04, 0.24) }}
                className={`group rounded-3xl border border-ivory-300 bg-ivory-50/75 p-6 transition-all duration-200 hover:bg-white hover:shadow-soft ${accent.ring}`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className={`h-2 w-2 rounded-full ${accent.dot}`} />
                      <h3 className="text-[16px] font-bold tracking-tight text-ink-950">
                        {group.title}
                      </h3>
                    </div>
                    <p className="mt-1 text-[12.5px] text-ink-500">{group.subtitle}</p>
                  </div>
                  <Layers className="h-4 w-4 text-ink-300 shrink-0 mt-1" />
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {group.skills.map((skill) => {
                    const isSelected = selectedSkill === skill;
                    return (
                      <button
                        key={skill}
                        type="button"
                        onClick={() =>
                          setSelectedSkill((curr) => (curr === skill ? null : skill))
                        }
                        className={`rounded-xl border px-3 py-1.5 font-mono text-[12px] font-medium transition-all duration-150 ${
                          isSelected
                            ? accent.badgeActive
                            : `border-ivory-300 bg-white text-ink-800 ${accent.badgeHover}`
                        }`}
                      >
                        {skill}
                      </button>
                    );
                  })}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
