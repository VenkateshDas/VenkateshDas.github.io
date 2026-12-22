import { useState } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { profile, type ImpactMetric } from '../data/profile';

interface HeroProps {
  onOpenResume: () => void;
}

const offers = [
  ['Diagnose', 'find the operational bottleneck where AI actually moves cost, speed, or risk.'],
  ['Architect', 'build agent harnesses inside your existing systems, with clear tenant and audit boundaries.'],
  ['Verify', 'stress-test models and workflows for silent failures, shortcuts, and runaway spend.'],
];

// State is a drawn mark, not a colour: filled = in production, half = platform work, ring = code public.
export function StatusMark({ status }: { status: ImpactMetric['status'] }) {
  return (
    <svg className="mark" width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
      {status === 'production' && (
        <>
          <circle cx="8" cy="8" r="7.5" fill="currentColor" />
          <path d="M4.6 8.3 7 10.6l4.4-5" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </>
      )}
      {status === 'built' && (
        <>
          <circle cx="8" cy="8" r="6.75" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <path d="M8 1.25a6.75 6.75 0 0 1 0 13.5Z" fill="currentColor" />
        </>
      )}
      {status === 'research' && (
        <circle cx="8" cy="8" r="6.75" fill="none" stroke="currentColor" strokeWidth="1.5" />
      )}
    </svg>
  );
}

export function CopyEmailButton({
  email,
  variant = 'light',
}: {
  email: string;
  variant?: 'light' | 'dark';
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = email;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button
      type="button"
      className={`btn btn--copy ${variant === 'dark' ? 'btn--copy-dark' : ''}`}
      onClick={handleCopy}
    >
      {copied ? (
        <Check size={16} strokeWidth={1.75} aria-hidden="true" />
      ) : (
        <Copy size={16} strokeWidth={1.75} aria-hidden="true" />
      )}
      <span aria-live="polite">{copied ? 'Copied' : 'Copy email'}</span>
    </button>
  );
}

export function Hero({ onOpenResume }: HeroProps) {
  return (
    <section id="top" className="page hero" aria-labelledby="hero-title">
      <div className="hero__grid">
        <div className="hero__main">
          <p className="hero__meta">
            <span className="hero__dot" aria-hidden="true" />
            Berlin · Forward Deployed AI Engineer &amp; Systems Advisor
          </p>
          <h1 id="hero-title" className="hero__title">
            I turn enterprise AI ambition into systems that hold up in production
          </h1>
          <p className="hero__role">
            Forward Deployed AI Engineer at Hypatos in Berlin, shipping production NLP and LLM
            systems since 2021. I work where business economics, governance, and agent architecture
            meet.
          </p>
          <dl className="hero__offers">
            {offers.map(([verb, rest]) => (
              <div key={verb}>
                <dt>{verb}</dt>
                <dd>{rest}</dd>
              </div>
            ))}
          </dl>
          <div className="hero__actions">
            <a href={`mailto:${profile.email}`} className="btn btn--primary">
              Email me
            </a>
            <button type="button" className="btn btn--secondary" onClick={onOpenResume}>
              Resume (PDF)
            </button>
            <CopyEmailButton email={profile.email} />
          </div>
        </div>

        <figure className="hero__person">
          <div className="hero__portrait-frame">
            <picture>
              <source srcSet={profile.portrait.webp} type="image/webp" />
              <img src={profile.portrait.jpg} alt={profile.portrait.alt} width={800} height={800} />
            </picture>
          </div>
          <figcaption className="hero__person-meta">
            <div>
              <strong>{profile.name}</strong>
              <span>Berlin, Germany</span>
            </div>
            <div className="hero__person-links">
              <a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer">
                LinkedIn
                <ArrowUpRight size={14} strokeWidth={1.75} aria-hidden="true" />
              </a>
              <a href={profile.links.github} target="_blank" rel="noopener noreferrer">
                GitHub
                <ArrowUpRight size={14} strokeWidth={1.75} aria-hidden="true" />
              </a>
            </div>
          </figcaption>
        </figure>
      </div>

      <div className="proof-ledger" aria-label="Results on record, with where each came from">
        {profile.impactMetrics.map((m) => (
          <a key={m.label} href={m.href} className="proof-cell">
            <span className="proof-cell__value tabular-nums">{m.value}</span>
            <span className="proof-cell__label">{m.label}</span>
            <span className="proof-cell__context">{m.context}</span>
            <span className="proof-cell__status">
              <StatusMark status={m.status} />
              {m.statusLabel}
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}
