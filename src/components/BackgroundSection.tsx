import { ArrowUpRight } from 'lucide-react';
import { profile } from '../data/profile';

export function BackgroundSection() {
  return (
    <div className="band-inner">
      <section id="background" className="section-band">
        <div className="section-rail">
          <h2 className="section-rail__title">Background</h2>
          <p className="section-rail__note">
            Education, technical stack, spoken languages, and colleague endorsements.
          </p>
        </div>

        <div className="section-content">
          <h3 className="sub-heading">Education</h3>
          <div className="edu-list">
            {profile.education.map((edu) => (
              <div key={edu.degree} className="edu-item">
                <div>
                  <div className="edu-item__degree">{edu.degree}</div>
                  <div className="edu-item__school">{edu.institution}</div>
                  {edu.focus && <div className="edu-item__focus">{edu.focus}</div>}
                </div>
                <div className="edu-item__meta">
                  <div className="mono-meta">{edu.period}</div>
                  <div className="exp-item__location">{edu.location}</div>
                  {edu.grade && <div className="edu-item__grade">{edu.grade}</div>}
                </div>
              </div>
            ))}
          </div>

          <h3 className="sub-heading">Technical Stack</h3>
          <div className="skills-grid">
            {profile.skills.map((group) => (
              <div key={group.category}>
                <div className="skill-group__title">{group.category}</div>
                <p className="skill-group__list">{group.items.join(' · ')}</p>
              </div>
            ))}
          </div>

          <div className="languages-bar">
            <strong>Languages</strong>
            {profile.languages.map((lang) => (
              <span key={lang.name}>
                {lang.name} <span className="mono-meta">({lang.level})</span>
              </span>
            ))}
          </div>

          <h3 className="sub-heading">Endorsements</h3>
          <div className="quotes-list">
            {profile.recommendations.map((rec) => (
              <blockquote key={rec.author} className="quote-card">
                <span className="quote-card__mark" aria-hidden="true">
                  “
                </span>
                <p className="quote-card__text">{rec.quote}</p>
                <footer className="quote-card__cite">
                  <strong>
                    {rec.linkedInUrl ? (
                      <a href={rec.linkedInUrl} target="_blank" rel="noopener noreferrer">
                        {rec.author}
                        <ArrowUpRight
                          size={12}
                          aria-hidden="true"
                          style={{ display: 'inline', marginLeft: 2, verticalAlign: '-1px' }}
                        />
                      </a>
                    ) : (
                      rec.author
                    )}
                  </strong>{' '}
                  — {rec.role} · {rec.relationship}
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
