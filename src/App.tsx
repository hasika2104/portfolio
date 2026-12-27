import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FocusTrack, ProjectItem, PROFILE } from './data/portfolio';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { JourneyLens } from './components/JourneyLens';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { ProjectModal } from './components/ProjectModal';
import { Experience } from './components/Experience';
import { Credentials } from './components/Credentials';
import { Contact } from './components/Contact';
import { BackToTop } from './components/BackToTop';

export function App() {
  const [journeyTrack, setJourneyTrack] = useState<Exclude<FocusTrack, 'all'>>('ai');
  const [projectFilter, setProjectFilter] = useState<FocusTrack>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [booting, setBooting] = useState(true);

  useEffect(() => {
    // Brief tasteful entrance reveal (< 0.48s) so page feels crafted, never blocked
    const t = window.setTimeout(() => setBooting(false), 460);
    return () => window.clearTimeout(t);
  }, []);

  return (
    <div className="min-h-screen bg-ivory-100 text-ink-900">
      {/* Subtle Loading Veil */}
      <AnimatePresence>
        {booting && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-ivory-100"
            aria-hidden="true"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.25 }}
              className="flex h-14 w-14 items-center justify-center rounded-2xl bg-ink-950 text-ivory-50 shadow-elevated"
            >
              <span className="font-serif italic text-2xl text-emerald-400">
                {PROFILE.initials}
              </span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Skip Link for Keyboard Accessibility */}
      <a
        href="#projects"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-xl focus:bg-ink-950 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to projects
      </a>

      <Navbar />

      <main>
        <Hero />
        <JourneyLens
          activeTrack={journeyTrack}
          onSelectTrack={setJourneyTrack}
          onJumpToProjects={(track) => setProjectFilter(track)}
        />
        <About />
        <Skills />
        <Projects
          activeFilter={projectFilter}
          onFilterChange={setProjectFilter}
          onOpenProject={setSelectedProject}
        />
        <Experience />
        <Credentials />
        <Contact />
      </main>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
      <BackToTop />
    </div>
  );
}

export default App;
