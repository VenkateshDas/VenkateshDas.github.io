import { useState } from 'react';
import { ArrowLeft, Printer } from 'lucide-react';
import { profile } from '../data/profile';

interface ResumeViewProps {
  onBack: () => void;
}

export function ResumeView({ onBack }: ResumeViewProps) {
  const [includePrivate, setIncludePrivate] = useState(false);
  const [customPhone, setCustomPhone] = useState('');
  const [customAddress, setCustomAddress] = useState('');

  const handlePrint = () => {
    const previousTitle = document.title;
    document.title = 'Venkatesh-Murugadas-Resume';

    const restore = () => {
      document.title = previousTitle;
      window.removeEventListener('afterprint', restore);
    };

    window.addEventListener('afterprint', restore);
    window.print();
    // Safety fallback if a browser does not fire afterprint consistently.
    window.setTimeout(restore, 2000);
  };

  return (
    <div className="resume-shell">
      <div className="resume-toolbar no-print">
        <div className="resume-toolbar__left">
          <button type="button" className="resume-toolbar__back" onClick={onBack}>
            <ArrowLeft size={15} aria-hidden="true" />
            Back to Portfolio
          </button>

          <label className="privacy-toggle">
            <input
              type="checkbox"
              checked={includePrivate}
              onChange={(e) => setIncludePrivate(e.target.checked)}
            />
            Include phone &amp; street address
          </label>
        </div>

        <button type="button" className="btn btn--primary" onClick={handlePrint}>
          <Printer size={15} aria-hidden="true" />
          Download / Print PDF
        </button>
      </div>

      {includePrivate && (
        <div className="privacy-inputs no-print">
          <input
            type="tel"
            placeholder="Phone (local only, never saved)"
            value={customPhone}
            onChange={(e) => setCustomPhone(e.target.value)}
            aria-label="Phone number for PDF export"
          />
          <input
            type="text"
            placeholder="City or street address (local only)"
            value={customAddress}
            onChange={(e) => setCustomAddress(e.target.value)}
            aria-label="Address for PDF export"
          />
        </div>
      )}

      <p className="resume-toolbar__hint no-print">
        Single-column ATS-ready layout generated from <code>src/data/profile.ts</code>. Choose
        “Save as PDF” in the print dialog and disable browser headers/footers.
      </p>

      <article className="resume-sheet" aria-label={`${profile.name} Resume`}>
        <header className="resume-header">
          <h1 className="resume-header__name">{profile.name}</h1>
          <div className="resume-header__role">{profile.headline}</div>
          <div className="resume-header__rows">
            <div className="resume-header__line">
              <span>
                {includePrivate && customAddress.trim()
                  ? customAddress.trim()
                  : profile.publicLocation}
              </span>
              {includePrivate && customPhone.trim() && (
                <a href={`tel:${customPhone.replace(/\s+/g, '')}`}>
                  {customPhone.trim()}
                </a>
              )}
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
            </div>
            <div className="resume-header__line">
              <a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer">
                linkedin.com/in/venkatesh-murugadas
              </a>
              <a href={profile.links.github} target="_blank" rel="noopener noreferrer">
                github.com/VenkateshDas
              </a>
              <a href={profile.links.substack} target="_blank" rel="noopener noreferrer">
                venkateshdas.substack.com
              </a>
            </div>
          </div>
        </header>

        <section className="resume-section">
          <h2 className="resume-section__title">Summary</h2>
          <p className="resume-summary">{profile.resumeSummary}</p>
        </section>

        <section className="resume-section">
          <h2 className="resume-section__title">Experience</h2>
          {profile.experience.map((item) => (
            <div key={item.id} className="resume-entry">
              <div className="resume-entry__head">
                <div>
                  <h3 className="resume-entry__title">
                    {item.role} — {item.company}
                  </h3>
                  <div className="resume-entry__sub">
                    {item.location}
                    {item.employmentNote ? ` · ${item.employmentNote}` : ''}
                  </div>
                </div>
                <span className="resume-entry__date">{item.period}</span>
              </div>

              {item.summary && <p className="resume-entry__summary">{item.summary}</p>}

              {item.highlights.length > 0 && (
                <ul className="resume-bullets">
                  {item.highlights.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </section>

        <section className="resume-section">
          <h2 className="resume-section__title">Research &amp; Projects</h2>
          {profile.projects.map((project) => (
            <div key={project.id} className="resume-entry">
              <div className="resume-entry__head">
                <div>
                  <h3 className="resume-entry__title">{project.title}</h3>
                  <div className="resume-entry__sub">
                    {project.subtitle && <span>{project.subtitle}</span>}
                    {project.subtitle && <span aria-hidden="true"> · </span>}
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ whiteSpace: 'nowrap' }}
                    >
                      github.com/{project.repoLabel}
                    </a>
                  </div>
                </div>
                <span className="resume-entry__date">{project.period}</span>
              </div>

              <ul className="resume-bullets">
                {project.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        <section className="resume-section">
          <h2 className="resume-section__title">Education</h2>
          {profile.education.map((edu) => (
            <div key={edu.degree} className="resume-entry">
              <div className="resume-entry__head">
                <div>
                  <h3 className="resume-entry__title">{edu.degree}</h3>
                  <div className="resume-entry__sub">
                    {edu.institution}, {edu.location}
                    {edu.grade ? ` · ${edu.grade}` : ''}
                  </div>
                </div>
                <span className="resume-entry__date">{edu.period}</span>
              </div>
            </div>
          ))}
        </section>

        <section className="resume-section">
          <h2 className="resume-section__title">Technical Skills</h2>
          <div className="resume-skills">
            {profile.skills.map((group) => (
              <div key={group.category} className="resume-skills__row">
                <strong>{group.category}:</strong> {group.items.join(', ')}
              </div>
            ))}
          </div>
        </section>

        <section className="resume-section">
          <h2 className="resume-section__title">Languages</h2>
          <div className="resume-inline-list">
            {profile.languages.map((lang) => (
              <span key={lang.name}>
                <strong>{lang.name}</strong> ({lang.level})
              </span>
            ))}
          </div>
        </section>
      </article>
    </div>
  );
}
