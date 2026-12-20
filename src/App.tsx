import { useEffect, useState } from 'react';
import { Navbar, type ViewMode } from './components/Navbar';
import { Hero } from './components/Hero';
import { ExperienceSection } from './components/ExperienceSection';
import { EngagementsSection } from './components/EngagementsSection';
import { CareerTimelineSection } from './components/CareerTimelineSection';
import { ResearchProjectsSection } from './components/ResearchProjectsSection';
import { WritingPassionsSection } from './components/WritingPassionsSection';
import { BackgroundSection } from './components/BackgroundSection';
import { Footer } from './components/Footer';
import { ResumeView } from './components/ResumeView';

function getInitialMode(): ViewMode {
  return window.location.hash === '#resume' ? 'resume' : 'portfolio';
}

export default function App() {
  const [mode, setMode] = useState<ViewMode>(getInitialMode);
  const [activeSection, setActiveSection] = useState('');
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const onHashChange = () => {
      if (window.location.hash === '#resume') {
        setMode('resume');
      } else {
        setMode('portfolio');
      }
    };

    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    if (mode !== 'portfolio') {
      setScrollProgress(0);
      return;
    }

    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(maxScroll > 0 ? (scrollTop / maxScroll) * 100 : 0);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [mode]);

  useEffect(() => {
    if (mode !== 'portfolio') return;

    const sectionIds = ['experience', 'research', 'engage', 'journey', 'writing', 'background'];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: 0 },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [mode]);

  const handleModeChange = (next: ViewMode) => {
    setMode(next);
    if (next === 'resume') {
      if (window.location.hash !== '#resume') {
        window.history.pushState(null, '', '#resume');
      }
    } else if (window.location.hash === '#resume') {
      window.history.pushState(null, '', window.location.pathname + window.location.search);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  return (
    <>
      <Navbar
        mode={mode}
        activeSection={activeSection}
        scrollProgress={scrollProgress}
        onModeChange={handleModeChange}
      />

      {mode === 'resume' ? (
        <main>
          <ResumeView onBack={() => handleModeChange('portfolio')} />
        </main>
      ) : (
        <>
          <main>
            <Hero onOpenResume={() => handleModeChange('resume')} />
            <ExperienceSection />
            <ResearchProjectsSection />
            <EngagementsSection />
            <CareerTimelineSection />
            <WritingPassionsSection />
            <BackgroundSection />
          </main>
          <Footer onOpenResume={() => handleModeChange('resume')} />
        </>
      )}
    </>
  );
}
