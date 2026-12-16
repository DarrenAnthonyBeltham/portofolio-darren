import React, { lazy, Suspense, useEffect, useRef, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProjectsSection from './components/ProjectsSection';
import ExperienceSection from './components/ExperienceSection';
import ArchiveSection from './components/ArchiveSection';
import CapabilitiesSection from './components/CapabilitiesSection';
import AboutFooter from './components/AboutFooter';

const EditorialAcousticCanvas = lazy(() =>
  import('./components/EditorialAcousticCanvas')
);
const ProjectModal = lazy(() => import('./components/ProjectModal'));
const CommandPalette = lazy(() => import('./components/CommandPalette'));

function ScrollProgressBar() {
  const barRef = useRef(null);

  useEffect(() => {
    if (
      typeof CSS !== 'undefined' &&
      typeof CSS.supports === 'function' &&
      CSS.supports('animation-timeline', 'scroll()')
    ) {
      return undefined;
    }

    let rafId = null;
    const update = () => {
      rafId = null;
      const el = barRef.current;
      if (!el) return;
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      const ratio =
        maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
      el.style.transform = `scaleX(${ratio})`;
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(update);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      ref={barRef}
      aria-hidden="true"
      className="scroll-progress-bar fixed top-0 left-0 right-0 h-[2px] bg-ink z-[80] pointer-events-none"
    />
  );
}

export default function App() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [techFilter, setTechFilter] = useState(null);
  const [commandOpen, setCommandOpen] = useState(false);
  const [bgReady, setBgReady] = useState(false);
  const [motionPaused, setMotionPaused] = useState(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });
  const [soundEnabled, setSoundEnabled] = useState(false);

  useEffect(() => {
    const activate = () => setBgReady(true);
    if ('requestIdleCallback' in window) {
      const id = window.requestIdleCallback(activate, { timeout: 600 });
      return () => window.cancelIdleCallback(id);
    }
    const timer = window.setTimeout(activate, 200);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleFilterByTech = (techNode) => {
    setTechFilter(techNode);
    const el = document.getElementById('work');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div
      data-motion-paused={motionPaused ? 'true' : undefined}
      className="min-h-screen w-full relative font-sans bg-paper text-ink"
    >
      {bgReady && (
        <Suspense fallback={null}>
          <EditorialAcousticCanvas motionPaused={motionPaused} />
        </Suspense>
      )}
      <div aria-hidden="true" className="paper-grain" />
      <ScrollProgressBar />
      <Navbar
        onOpenCommandPalette={() => setCommandOpen(true)}
        motionPaused={motionPaused}
        onToggleMotion={() => setMotionPaused((prev) => !prev)}
        soundEnabled={soundEnabled}
        onToggleSound={() => setSoundEnabled((prev) => !prev)}
      />
      <main className="relative z-10">
        <Hero
          onFilterByTech={handleFilterByTech}
          onSelectProject={setSelectedProject}
          motionPaused={motionPaused}
          soundEnabled={soundEnabled}
        />
        <ProjectsSection
          techFilter={techFilter}
          onClearTechFilter={() => setTechFilter(null)}
          onSelectProject={setSelectedProject}
        />
        <ExperienceSection />
        <ArchiveSection />
        <CapabilitiesSection />
      </main>
      <AboutFooter />
      {selectedProject && (
        <Suspense fallback={null}>
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        </Suspense>
      )}
      {commandOpen && (
        <Suspense fallback={null}>
          <CommandPalette
            open={commandOpen}
            onClose={() => setCommandOpen(false)}
            onSelectProject={setSelectedProject}
          />
        </Suspense>
      )}
    </div>
  );
}
