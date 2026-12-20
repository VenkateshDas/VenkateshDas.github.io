import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { profile } from '../data/profile';

type TimelineOrder = 'growth' | 'latest';

export function CareerTimelineSection() {
  const [order, setOrder] = useState<TimelineOrder>('latest');

  const milestones =
    order === 'growth' ? profile.careerJourney : [...profile.careerJourney].reverse();

  return (
    <div className="band-inner">
      <section id="journey" className="section-band">
        <div className="section-rail">
          <h2 className="section-rail__title">Career Journey</h2>
          <p className="section-rail__note">
            From electrical engineering foundations in Chennai to building production LLMs and AI
            agents in Berlin.
          </p>
        </div>

        <div className="section-content">
          <div className="timeline-bar">
            <p className="timeline-bar__lead">
              {order === 'growth'
                ? 'Reading chronologically — each step compounding engineering depth, research rigor, and ownership.'
                : 'Reading latest first — starting with my current AI Engineer role at Hypatos.'}
            </p>

            <div className="mode-switch" role="tablist" aria-label="Timeline order">
              <button
                type="button"
                role="tab"
                aria-selected={order === 'growth'}
                className={`mode-switch__btn ${order === 'growth' ? 'mode-switch__btn--active' : ''}`}
                onClick={() => setOrder('growth')}
              >
                Growth Story (2013 → Today)
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={order === 'latest'}
                className={`mode-switch__btn ${order === 'latest' ? 'mode-switch__btn--active' : ''}`}
                onClick={() => setOrder('latest')}
              >
                Latest First
              </button>
            </div>
          </div>

          <ol className="timeline-spine" aria-label="Career growth timeline">
            {milestones.map((item) => (
              <li
                key={item.id}
                id={`journey-${item.id}`}
                className={`timeline-item ${item.isCurrent ? 'timeline-item--current' : ''}`}
              >
                <span
                  className={`timeline-node ${item.isCurrent ? 'timeline-node--current' : ''}`}
                  aria-hidden="true"
                />

                <div className="timeline-card">
                  <div className="timeline-card__top">
                    <span className="mono-meta">{item.period}</span>
                    <span
                      className={`timeline-badge ${item.isCurrent ? 'timeline-badge--current' : ''}`}
                    >
                      {item.badge}
                    </span>
                  </div>

                  <div className="timeline-card__heading">
                    <h3 className="timeline-card__chapter">{item.chapter}</h3>
                    <div className="timeline-card__role">
                      <span>{item.role}</span>
                      <span className="timeline-sep" aria-hidden="true">
                        ·
                      </span>
                      {item.organizationUrl ? (
                        <a href={item.organizationUrl} target="_blank" rel="noopener noreferrer">
                          {item.organization}
                          <ArrowUpRight
                            size={12}
                            aria-hidden="true"
                            style={{ display: 'inline', marginLeft: 3, verticalAlign: '-1px' }}
                          />
                        </a>
                      ) : (
                        <span>{item.organization}</span>
                      )}
                      <span className="timeline-sep" aria-hidden="true">
                        ·
                      </span>
                      <span className="timeline-card__location">{item.location}</span>
                    </div>
                  </div>

                  <p className="timeline-card__reflection">“{item.reflection}”</p>
                  <p className="timeline-card__summary">{item.summary}</p>

                  <div className="tag-row">
                    {item.tags.map((tag) => (
                      <span key={tag} className="tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </div>
  );
}
