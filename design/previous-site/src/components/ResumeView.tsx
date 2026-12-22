import { useState } from 'react';
import { ArrowLeft, Download, Printer } from 'lucide-react';
import { profile } from '../data/profile';

interface ResumeViewProps {
  onBack: () => void;
}

export function ResumeView({ onBack }: ResumeViewProps) {
  const [includePrivate, setIncludePrivate] = useState(false);
  const [customPhone, setCustomPhone] = useState('');
  const [customAddress, setCustomAddress] = useState('');

  const thesis = profile.projects.find((p) => p.id === 'master-thesis-nli');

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

        {includePrivate ? (
          <button type="button" className="btn btn--primary" onClick={handlePrint}>
            <Printer size={15} aria-hidden="true" />
            Print with my details
          </button>
        ) : (
          <a className="btn btn--primary" href="/Venkatesh-Murugadas-Resume.pdf" download>
            <Download size={15} aria-hidden="true" />
            Download PDF
          </a>
        )}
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

      <article className="resume-sheet" aria-label={`${profile.name} Resume`}>
        <header className="resume-header">
          <h1 className="resume-header__name">{profile.name}</h1>
          <div className="resume-header__role">Forward Deployed AI Engineer</div>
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
              <a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer">
                linkedin.com/in/venkatesh-murugadas
              </a>
              <a href={profile.links.github} target="_blank" rel="noopener noreferrer">
                github.com/VenkateshDas
              </a>
              <a href="https://venkateshdas.github.io">venkateshdas.github.io</a>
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
                <div className="resume-entry__line">
                  <h3 className="resume-entry__title">
                    {item.role}, {item.company}
                  </h3>
                  <div className="resume-entry__sub">
                    {item.employmentNote ? `${item.employmentNote} · ` : ''}
                    {item.location}
                  </div>
                </div>
                <span className="resume-entry__date">{item.period}</span>
              </div>

              {item.highlights.length > 0 && (
                <ul className="resume-bullets">
                  {item.highlights.map((bullet) => (
                    <li key={bullet.lead}>
                      <strong>{bullet.lead}:</strong> {bullet.detail}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </section>

        <section className="resume-section">
          <h2 className="resume-section__title">Open-source projects</h2>
          <ul className="resume-bullets resume-bullets--plain">
            {profile.projects
              .filter((project) => project !== thesis)
              .map((project) => (
                <li key={project.id}>
                  <a href={project.repoUrl} target="_blank" rel="noopener noreferrer">
                    <strong>{project.title.split(':')[0]}:</strong>
                  </a>{' '}
                  {project.bullets[0]}
                </li>
              ))}
          </ul>
        </section>

        <section className="resume-section">
          <h2 className="resume-section__title">Education</h2>
          {profile.education.map((edu) => (
            <div key={edu.degree} className="resume-entry">
              <div className="resume-entry__head">
                <div className="resume-entry__line">
                  <h3 className="resume-entry__title">{edu.degree}</h3>
                  <div className="resume-entry__sub">
                    {edu.institution}
                    {edu.institution.includes(edu.location.split(',')[0]) ? '' : `, ${edu.location}`}
                    {edu.grade ? ` · ${edu.grade}` : ''}
                  </div>
                </div>
                <span className="resume-entry__date">{edu.period}</span>
              </div>
              {edu.degree.startsWith('M.Sc.') && thesis && (
                <ul className="resume-bullets">
                  <li>
                    <strong>
                      <a href={thesis.repoUrl} target="_blank" rel="noopener noreferrer">
                        Thesis on language models and legal reasoning:
                      </a>
                    </strong>{' '}
                    {thesis.bullets.join(' ')}
                  </li>
                </ul>
              )}
            </div>
          ))}
        </section>

        <section className="resume-section">
          <h2 className="resume-section__title">Skills and languages</h2>
          <div className="resume-skills">
            {profile.skills.map((group) => (
              <div key={group.category} className="resume-skills__row">
                <strong>{group.category}:</strong> {group.items.join(', ')}
              </div>
            ))}
            <div className="resume-skills__row">
              <strong>Languages:</strong>{' '}
              {profile.languages.map((lang) => `${lang.name} (${lang.level})`).join(', ')}
            </div>
          </div>
        </section>
      </article>
    </div>
  );
}
