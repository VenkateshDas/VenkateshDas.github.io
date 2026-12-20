import { ArrowUpRight } from 'lucide-react';
import { profile } from '../data/profile';

export function ExperienceSection() {
  return (
    <div className="band-inner">
      <section id="experience" className="section-band">
        <div className="section-rail">
          <h2 className="section-rail__title">Experience</h2>
          <p className="section-rail__note">
            Production LLM systems, applied NLP pipelines, and academic research.
          </p>
        </div>

        <div className="section-content exp-list">
          {profile.experience.map((item) => {
            const isCurrent = item.period.toLowerCase().includes('present');
            return (
              <article key={item.id} id={`exp-${item.id}`} className="exp-item">
                <div className="exp-item__header">
                  <div>
                    <div className="exp-item__role-line">
                      <h3 className="exp-item__role">{item.role}</h3>
                      {isCurrent && <span className="status-pill">Current</span>}
                    </div>
                    <div className="exp-item__org">
                      {item.companyUrl ? (
                        <a href={item.companyUrl} target="_blank" rel="noopener noreferrer">
                          {item.company}
                          <ArrowUpRight
                            size={13}
                            aria-hidden="true"
                            style={{ display: 'inline', marginLeft: 3, verticalAlign: '-1px' }}
                          />
                        </a>
                      ) : (
                        <span>{item.company}</span>
                      )}
                      {item.employmentNote && (
                        <span className="mono-meta"> · {item.employmentNote}</span>
                      )}
                    </div>
                  </div>

                  <div className="exp-item__meta">
                    <div className="mono-meta">{item.period}</div>
                    <div className="exp-item__location">{item.location}</div>
                  </div>
                </div>

                {item.summary && <p className="exp-item__summary">{item.summary}</p>}

                {item.highlights.length > 0 && (
                  <ul className="editorial-list">
                    {item.highlights.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                )}

                <div className="tag-row">
                  {item.tags.map((tag) => (
                    <span key={tag} className="tag">
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
