import { ArrowUpRight, FileText } from 'lucide-react';
import { profile } from '../data/profile';

export type ViewMode = 'portfolio' | 'resume';

interface NavbarProps {
  mode: ViewMode;
  activeSection: string;
  scrollProgress: number;
  onModeChange: (next: ViewMode) => void;
}

const navItems = [
  { id: 'experience', label: 'Experience' },
  { id: 'research', label: 'Projects' },
  { id: 'engage', label: 'Work with me' },
  { id: 'writing', label: 'Writing' },
  { id: 'background', label: 'Background' },
];

export function Navbar({ mode, activeSection, scrollProgress, onModeChange }: NavbarProps) {
  return (
    <header className="site-nav no-print">
      {mode === 'portfolio' && (
        <div
          className="site-nav__progress"
          style={{ width: `${Math.min(100, Math.max(0, scrollProgress))}%` }}
          aria-hidden="true"
        />
      )}

      <div className="site-nav__inner">
        <a
          href="#top"
          className="site-nav__brand"
          onClick={(e) => {
            if (mode === 'resume') {
              e.preventDefault();
              onModeChange('portfolio');
            }
          }}
        >
          <picture className="site-nav__avatar-wrap" aria-hidden="true">
            <source srcSet={profile.portrait.webp} type="image/webp" />
            <img
              src={profile.portrait.jpg}
              alt=""
              width={28}
              height={28}
              className="site-nav__avatar"
            />
          </picture>
          <span className="site-nav__brand-full">{profile.name}</span>
          <span className="site-nav__brand-short">Venkatesh</span>
        </a>

        {mode === 'portfolio' && (
          <nav className="site-nav__center" aria-label="Primary sections">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`site-nav__link ${activeSection === item.id ? 'site-nav__link--active' : ''}`}
              >
                {item.label}
              </a>
            ))}
          </nav>
        )}

        <div className="site-nav__actions">
          <div className="mode-switch" role="tablist" aria-label="View mode">
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'portfolio'}
              className={`mode-switch__btn ${mode === 'portfolio' ? 'mode-switch__btn--active' : ''}`}
              onClick={() => onModeChange('portfolio')}
            >
              Portfolio
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'resume'}
              className={`mode-switch__btn ${mode === 'resume' ? 'mode-switch__btn--active' : ''}`}
              onClick={() => onModeChange('resume')}
            >
              <FileText size={13} aria-hidden="true" />
              <span>
                Resume<span className="mode-switch__desktop-label"> · PDF</span>
              </span>
            </button>
          </div>

          <a
            href={profile.links.topmate}
            target="_blank"
            rel="noopener noreferrer"
            className="site-nav__cta"
          >
            Book a Call
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </div>
      </div>
    </header>
  );
}
