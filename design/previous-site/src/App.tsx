import { useEffect, useState } from 'react';
import { Navbar, type ViewMode } from './components/Navbar';
import { Hero } from './components/Hero';
import {
  AboutSection,
  ApproachSection,
  CareerSection,
  ContactSection,
  QuotesSection,
  ResearchSection,
  ServicesSection,
  WorkSection,
} from './components/Sections';
import { Footer } from './components/Footer';
import { ResumeView } from './components/ResumeView';

function getInitialMode(): ViewMode {
  return window.location.hash === '#resume' ? 'resume' : 'portfolio';
}

const SECTION_ORDER = ['approach', 'work', 'quotes', 'services', 'research', 'experience', 'about', 'contact'] as const;

export default function App() {
  const [mode, setMode] = useState<ViewMode>(getInitialMode);
  const [activeSection, setActiveSection] = useState('');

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
    if (mode === 'resume') {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
    }
  }, [mode]);

  useEffect(() => {
    if (mode !== 'portfolio') return;

    let rafId = 0;

    const computeActive = () => {
      rafId = 0;
      const offset = 188; // navHeight (68px) + generous 120px threshold
      const scrollY = window.scrollY;
      const firstWork = document.getElementById('work');

      if (!firstWork || scrollY + offset < firstWork.offsetTop) {
        setActiveSection('');
        return;
      }

      let current = 'work';
      for (const id of SECTION_ORDER) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= offset) {
          current = id;
        }
      }

      // Non-nav sections map cleanly or clear active underline.
      if (current === 'approach' || current === 'quotes' || current === 'contact') {
        setActiveSection('');
      } else {
        setActiveSection(current);
      }
    };

    const onScrollOrResize = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(computeActive);
      }
    };

    computeActive();
    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize);
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
    };
  }, [mode]);

  const handleModeChange = (next: ViewMode) => {
    setMode(next);
    if (next === 'resume') {
      if (window.location.hash !== '#resume') {
        window.history.pushState(null, '', '#resume');
      }
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
    } else {
      if (window.location.hash === '#resume') {
        window.history.pushState(null, '', window.location.pathname + window.location.search);
      }
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    }
  };

  return (
    <>
      <Navbar
        mode={mode}
        activeSection={activeSection}
        onModeChange={handleModeChange}
      />

      {mode === 'resume' ? (
        <main id="main">
          <ResumeView onBack={() => handleModeChange('portfolio')} />
        </main>
      ) : (
        <>
          <main id="main">
            <Hero onOpenResume={() => handleModeChange('resume')} />
            <ApproachSection />
            <WorkSection />
            <QuotesSection />
            <ServicesSection />
            <ResearchSection />
            <CareerSection />
            <AboutSection />
            <ContactSection />
          </main>
          <Footer onOpenResume={() => handleModeChange('resume')} />
        </>
      )}
    </>
  );
}
