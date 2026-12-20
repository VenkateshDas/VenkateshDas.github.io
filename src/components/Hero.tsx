import { useState } from 'react';
import { ArrowUpRight, Check, Copy, FileText, Mail } from 'lucide-react';
import { profile } from '../data/profile';

interface HeroProps {
  onOpenResume: () => void;
}

export function Hero({ onOpenResume }: HeroProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback: leave mailto link clickable if clipboard permission is unavailable.
    }
  };

  return (
    <section id="top" className="hero-section">
      <div className="band-inner hero-grid">
        <div className="hero-primary">
          <p className="hero__eyebrow reveal-hero-1">
            LLMs · Forward Deployed AI · Public sector &amp; enterprise
          </p>
          <h1 className="hero__title reveal-hero-1">
            From AI pilot to production, <em>without the guesswork.</em>
          </h1>

          <p className="hero__lead reveal-hero-2">
            I’m Venkatesh Murugadas. I embed with enterprise and public-sector teams as a Forward
            Deployed AI Engineer — shipping production LLM and agent systems, cutting AI operating
            costs, and auditing models where trust matters.
          </p>

          <dl className="metric-strip reveal-hero-2" aria-label="Results from past work">
            {profile.impactMetrics.map((m) => (
              <a key={m.label} href={m.href} className="metric">
                <dt>{m.label}</dt>
                <dd>{m.value}</dd>
                <span>{m.context}</span>
              </a>
            ))}
          </dl>

          <div className="hero__actions reveal-hero-3">
            <a href="#engage" className="btn btn--primary">
              Work with me
            </a>

            <button type="button" className="btn btn--secondary" onClick={onOpenResume}>
              <FileText size={16} aria-hidden="true" />
              Resume (PDF)
            </button>

            <span className="email-control">
              <a href={`mailto:${profile.email}`} className="btn btn--ghost">
                <Mail size={15} aria-hidden="true" />
                Email
              </a>
              <button
                type="button"
                className={`copy-email-btn ${copied ? 'copy-email-btn--copied' : ''}`}
                onClick={handleCopyEmail}
                aria-label="Copy email address"
              >
                {copied ? <Check size={13} aria-hidden="true" /> : <Copy size={13} aria-hidden="true" />}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
            </span>
          </div>
        </div>

        <aside className="portrait-card reveal-hero-3" aria-label="Portrait and profile summary">
          <div className="portrait-card__frame">
            <picture>
              <source srcSet={profile.portrait.webp} type="image/webp" />
              <img
                src={profile.portrait.jpg}
                alt={profile.portrait.alt}
                width={800}
                height={800}
                className="portrait-card__img"
                loading="eager"
              />
            </picture>
          </div>

          <div className="portrait-card__meta">
            <div className="portrait-card__name">{profile.name}</div>
            <div className="portrait-card__role">{profile.role} · Hypatos</div>

            <dl className="dossier-dl portrait-card__dl">
              {profile.coordinates.map((row) => (
                <div key={row.term} className="dossier-dl__row">
                  <dt>{row.term}</dt>
                  <dd>{row.value}</dd>
                </div>
              ))}
            </dl>

            <div className="portrait-card__links" aria-label="External profiles">
              <a
                href={profile.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-link"
              >
                LinkedIn
                <ArrowUpRight size={13} aria-hidden="true" />
              </a>
              <a
                href={profile.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-link"
              >
                GitHub
                <ArrowUpRight size={13} aria-hidden="true" />
              </a>
              <a
                href={profile.links.substack}
                target="_blank"
                rel="noopener noreferrer"
                className="text-link"
              >
                Substack
                <ArrowUpRight size={13} aria-hidden="true" />
              </a>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
