import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { profile } from '../data/profile';

export type ViewMode = 'portfolio' | 'resume';

interface NavbarProps {
  mode: ViewMode;
  activeSection: string;
  onModeChange: (next: ViewMode) => void;
}

const navItems = [
  { id: 'work', label: 'Work' },
  { id: 'services', label: 'How I help' },
  { id: 'research', label: 'Research' },
  { id: 'experience', label: 'Experience' },
  { id: 'about', label: 'About' },
];

export function Navbar({ mode, activeSection, onModeChange }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [mode]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <header className="site-nav no-print">
      <a className="skip" href="#main">
        Skip to content
      </a>
      <div className="site-nav__inner">
        <a
          href="#top"
          className="site-nav__brand"
          onClick={(e) => {
            setMenuOpen(false);
            if (mode === 'resume') {
              e.preventDefault();
              onModeChange('portfolio');
            }
          }}
        >
          <span className="site-nav__mono" aria-hidden="true">
            VM
          </span>
          <span className="site-nav__name">{profile.name}</span>
        </a>

        {mode === 'portfolio' && (
          <nav className="site-nav__center" aria-label="Sections">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={activeSection === item.id ? 'true' : undefined}
                className={`site-nav__link ${activeSection === item.id ? 'site-nav__link--active' : ''}`}
              >
                {item.label}
              </a>
            ))}
          </nav>
        )}

        <div className="site-nav__actions">
          <button
            type="button"
            className="site-nav__link site-nav__resume-btn"
            onClick={() => onModeChange(mode === 'resume' ? 'portfolio' : 'resume')}
          >
            {mode === 'resume' ? 'Portfolio' : 'Resume'}
          </button>
          <a href={`mailto:${profile.email}`} className="btn btn--primary btn--small">
            Email me
          </a>
          {mode === 'portfolio' && (
            <button
              type="button"
              className="site-nav__menu-btn"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              {menuOpen ? <X size={20} strokeWidth={1.75} aria-hidden="true" /> : <Menu size={20} strokeWidth={1.75} aria-hidden="true" />}
            </button>
          )}
        </div>
      </div>

      {mode === 'portfolio' && menuOpen && (
        <nav
          id="mobile-nav-drawer"
          className="site-nav__drawer"
          aria-label="Mobile navigation"
        >
          <div className="site-nav__drawer-inner">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={activeSection === item.id ? 'true' : undefined}
                className={`site-nav__drawer-link ${activeSection === item.id ? 'site-nav__drawer-link--active' : ''}`}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              className="site-nav__drawer-link site-nav__drawer-btn"
              onClick={() => {
                setMenuOpen(false);
                onModeChange('resume');
              }}
            >
              Resume (PDF)
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
