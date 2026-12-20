import { profile } from '../data/profile';

interface FooterProps {
  onOpenResume: () => void;
}

export function Footer({ onOpenResume }: FooterProps) {
  return (
    <footer className="site-footer no-print">
      <div className="site-footer__inner">
        <div>
          {profile.name} · {profile.publicLocation}
        </div>

        <div className="site-footer__links">
          <a href={`mailto:${profile.email}`}>Email</a>
          <a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <a href={profile.links.github} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a href={profile.links.substack} target="_blank" rel="noopener noreferrer">
            Substack
          </a>
          <a href={profile.links.topmate} target="_blank" rel="noopener noreferrer">
            Topmate
          </a>
          <button type="button" onClick={onOpenResume}>
            ATS Resume (PDF)
          </button>
        </div>
      </div>
    </footer>
  );
}
