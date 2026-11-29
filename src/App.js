import React, { useEffect, useState } from 'react';
import { MotionConfig, motion, useScroll, useSpring } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProjectsSection from './components/ProjectsSection';
import ExperienceSection from './components/ExperienceSection';
import ArchiveSection from './components/ArchiveSection';
import CapabilitiesSection from './components/CapabilitiesSection';
import AboutFooter from './components/AboutFooter';
import ProjectModal from './components/ProjectModal';
import CommandPalette from './components/CommandPalette';

function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[2px] bg-[#141413] origin-left z-[80] pointer-events-none"
      style={{ scaleX }}
    />
  );
}

export default function App() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [techFilter, setTechFilter] = useState(null);
  const [commandOpen, setCommandOpen] = useState(false);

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
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen w-full relative font-sans bg-[#F4F2EC] text-[#141413]">
        <div aria-hidden="true" className="paper-grain" />
        <ScrollProgressBar />
        <Navbar onOpenCommandPalette={() => setCommandOpen(true)} />
        <main className="relative z-10">
          <Hero onFilterByTech={handleFilterByTech} />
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
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
        <CommandPalette
          open={commandOpen}
          onClose={() => setCommandOpen(false)}
          onSelectProject={setSelectedProject}
        />
      </div>
    </MotionConfig>
  );
}
