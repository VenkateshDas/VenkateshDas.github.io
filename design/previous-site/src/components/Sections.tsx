import { useEffect, useState, type ReactNode } from 'react';
import { ArrowUpRight, ChevronDown, ChevronUp } from 'lucide-react';
import { profile, type CaseStudy, type RecommendationItem } from '../data/profile';
import { CopyEmailButton } from './Hero';
import { ThesisFigure } from './ThesisFigure';

// Real material from each repository: screenshots, source code and evaluation queries.
const figures: Record<string, { media: ReactNode; caption: string; meta?: string }> = {
  'docuassist-rag': {
    meta: 'src/agent/verification.py',
    media: (
      <div className="code-window">
        <div className="code-window__bar" aria-hidden="true">
          <span className="code-window__dots">
            <span />
            <span />
            <span />
          </span>
          <span className="code-window__file">src/agent/verification.py</span>
        </div>
        <pre className="excerpt">
          <code>{`"""Citation verification gate.

Programmatic, non-LLM check: does the
"Verbatim source:" quote the agent gave
actually appear in the text returned by
its own knowledge-search tool calls?
"""`}</code>
        </pre>
      </div>
    ),
    caption: 'The check that runs before an answer is shown',
  },
  'deep-research-agent': {
    meta: '20-query eval suite',
    media: (
      <div className="eval-table-wrap">
        <div className="eval-table__head">
          <span>evaluation_dataset.json</span>
          <span className="eval-table__count">Suite: 20 queries</span>
        </div>
        <table className="eval-table">
          <thead>
            <tr>
              <th scope="col">Tier</th>
              <th scope="col">Benchmark query</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="eval-table__tier">Simple</td>
              <td>Who invented the transistor?</td>
            </tr>
            <tr>
              <td className="eval-table__tier">Moderate</td>
              <td>Latest developments in artificial intelligence agents</td>
            </tr>
          </tbody>
        </table>
      </div>
    ),
    caption: 'Two of the 20 benchmark queries used for automated evaluation',
  },
  'pulse-macos': {
    meta: '340+ commits · 22 releases',
    media: <img src="/projects/pulse-home.svg" alt="Pulse home screen with sample data" loading="lazy" />,
    caption: 'Pulse home screen, shown with sample data',
  },
  sparkbox: {
    meta: 'Android · Kotlin · Obsidian',
    media: (
      <div className="phones">
        <img src="/projects/sparkbox-source.webp" alt="Sparkbox source note with summary and key points" loading="lazy" />
        <img src="/projects/sparkbox-spark.webp" alt="Sparkbox recall card asking a question about a saved article" loading="lazy" />
      </div>
    ),
    caption: 'A saved article as a source note, and the recall card made from it',
  },
};

// Short phrases copied word for word from the full quotes below them.
const pullQuotes: Record<string, string> = {
  'Dara Dehghan': 'Solving technical problems in ways that directly benefit business objectives.',
  'Sabine Wehnert': 'His systematic way of working and his results.',
  'Madeleine Ralph': 'Always very communicative and efficient.',
};

const subject = encodeURIComponent('AI systems & advisory discussion');

function External({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a className="link" href={href} target="_blank" rel="noopener noreferrer">
      {children}
      <ArrowUpRight size={18} strokeWidth={1.75} aria-hidden="true" />
    </a>
  );
}

function SectionHead({ id, title, note }: { id: string; title: string; note?: string }) {
  return (
    <header className="section__head">
      <h2 id={id} className="section__title">
        {title}
      </h2>
      {note && <p className="section__note">{note}</p>}
    </header>
  );
}

export function ApproachSection() {
  return (
    <section id="approach" className="page section" aria-labelledby="approach-title">
      <SectionHead
        id="approach-title"
        title="How I think about enterprise AI"
        note="Models improve every quarter. The hard part is choosing the right problem and building the harness that makes them reliable."
      />
      <div className="principles">
        {profile.principles.map((p) => (
          <article key={p.number} className="principle-card">
            <span className="principle-card__num tabular-nums">{p.number}</span>
            <h3 className="principle-card__title">{p.title}</h3>
            <p className="principle-card__summary">{p.summary}</p>
            <a href="#about" className="principle-card__source">
              {p.tieIn}
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}

function LeadCaseCard({ c }: { c: CaseStudy }) {
  const [activeIndex, setActiveIndex] = useState(1);
  const details = c.flowDetails ?? [];
  const activeDetail = details[activeIndex] ?? c.did;
  const activeStage = c.flow[activeIndex] ?? c.flow[0];

  return (
    <article id={c.id} className="case case--lead">
      <div className="case__text">
        <div className="case__header">
          <p className="case__figure">
            <strong>{c.figure}</strong> <span>{c.figureLabel}</span>
          </p>
          <h3 className="case__title">{c.title}</h3>
          <p className="case__where">{c.where}</p>
        </div>
        <dl className="case__facts">
          <div>
            <dt>Business constraint</dt>
            <dd>{c.task}</dd>
          </div>
          <div>
            <dt>Architectural decision</dt>
            <dd>{c.did}</dd>
          </div>
          <div className="case__result">
            <dt>Outcome</dt>
            <dd>{c.result}</dd>
          </div>
        </dl>
      </div>

      <div className="inspector" role="region" aria-label={`Interactive pipeline inspector for ${c.title}`}>
        <div className="inspector__head">
          <span className="inspector__label">Pipeline inspector</span>
          <span className="inspector__hint">Select a stage</span>
        </div>
        <ol className="inspector__list">
          {c.flow.map((step, idx) => {
            const isActive = idx === activeIndex;
            return (
              <li key={step} className="inspector__item">
                <button
                  type="button"
                  className={`inspector__step ${isActive ? 'inspector__step--active' : ''}`}
                  aria-pressed={isActive}
                  onClick={() => setActiveIndex(idx)}
                >
                  <span className="inspector__num tabular-nums">{String(idx + 1).padStart(2, '0')}</span>
                  <span className="inspector__name">{step}</span>
                </button>
              </li>
            );
          })}
        </ol>
        <div className="inspector__detail" aria-live="polite">
          <span className="inspector__detail-tag tabular-nums">
            Stage {String(activeIndex + 1).padStart(2, '0')} · {activeStage}
          </span>
          <p>{activeDetail}</p>
        </div>
      </div>
    </article>
  );
}

export function WorkSection() {
  const [lead, ...rest] = profile.cases;

  return (
    <section id="work" className="page section" aria-labelledby="work-title">
      <SectionHead
        id="work-title"
        title="Where business constraints met production AI"
        note="Selected work at Hypatos in regulated European finance. Each system starts from an economic or operational constraint, not a model demo."
      />
      <div className="cases">
        {lead && <LeadCaseCard c={lead} />}
        {rest.map((c) => (
          <article key={c.id} id={c.id} className="case case--sibling">
            <div className="case__header">
              <p className="case__figure">
                <strong className="tabular-nums">{c.figure}</strong> <span>{c.figureLabel}</span>
              </p>
              <h3 className="case__title">{c.title}</h3>
              <p className="case__where">{c.where}</p>
            </div>
            <div className="case__body">
              <dl className="case__facts">
                <div>
                  <dt>Business constraint</dt>
                  <dd>{c.task}</dd>
                </div>
                <div>
                  <dt>Architectural decision</dt>
                  <dd>{c.did}</dd>
                </div>
                <div className="case__result">
                  <dt>Outcome</dt>
                  <dd>{c.result}</dd>
                </div>
              </dl>
              <ol className="flow" aria-label={`How it runs: ${c.flow.join(', then ')}`}>
                {c.flow.map((step, idx) => (
                  <li key={step}>
                    <span className="flow__num tabular-nums">{String(idx + 1).padStart(2, '0')}</span>
                    <span className="flow__name">{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function QuoteCard({ rec, lead }: { rec: RecommendationItem; lead: boolean }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <figure className={`quote ${lead ? 'quote--lead' : ''}`}>
      <p className="quote__pull">“{pullQuotes[rec.author]}”</p>
      <blockquote className={expanded ? 'quote__full quote__full--open' : 'quote__full'}>
        {rec.quote}
      </blockquote>
      <button
        type="button"
        className="quote__toggle"
        aria-expanded={expanded}
        onClick={() => setExpanded((prev) => !prev)}
      >
        {expanded ? 'Hide full quote' : 'Read full quote'}
        {expanded ? (
          <ChevronUp size={16} strokeWidth={1.75} aria-hidden="true" />
        ) : (
          <ChevronDown size={16} strokeWidth={1.75} aria-hidden="true" />
        )}
      </button>
      <figcaption>
        {rec.linkedInUrl ? (
          <a href={rec.linkedInUrl} target="_blank" rel="noopener noreferrer">
            {rec.author}
          </a>
        ) : (
          <strong>{rec.author}</strong>
        )}
        <span>{rec.relationship}</span>
      </figcaption>
    </figure>
  );
}

export function QuotesSection() {
  const [lead, ...rest] = profile.recommendations;

  return (
    <section id="quotes" className="page section" aria-labelledby="quotes-title">
      <SectionHead id="quotes-title" title="What leaders, researchers, and teammates say" />
      <div className="quotes">
        {lead && <QuoteCard rec={lead} lead />}
        <div className="quotes__rest">
          {rest.map((r) => (
            <QuoteCard key={r.author} rec={r} lead={false} />
          ))}
        </div>
      </div>
    </section>
  );
}

export function ServicesSection() {
  return (
    <div className="band">
      <section id="services" className="page section" aria-labelledby="services-title">
        <SectionHead
          id="services-title"
          title="How we can work together"
          note="From deciding whether an AI initiative deserves budget to shipping and hardening the system with your team."
        />
        <div className="offers">
          {profile.engagements.map((e) => (
            <article key={e.title} className="offer">
              <h3>{e.title}</h3>
              <p className="offer__desc">{e.description}</p>
              <div className="offer__get">
                <span>You get</span>
                <p>{e.outcome}</p>
              </div>
            </article>
          ))}
        </div>

        <h3 className="steps__title">How we would start</h3>
        <ol className="steps">
          {profile.engagementFormats.map((f, i) => (
            <li key={f.name}>
              <span className="steps__n tabular-nums" aria-hidden="true">
                {String(i + 1).padStart(2, '0')}
              </span>
              <div className="steps__content">
                <strong>{f.name}</strong>
                <span className="steps__time">{f.duration}</span>
                <p>{f.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}

export function ResearchSection() {
  const thesis = profile.projects.find((p) => p.featured);
  const others = profile.projects.filter((p) => !p.featured);

  return (
    <div id="research">
      {thesis && (
        <section className="page section thesis" aria-labelledby="thesis-title">
          <div className="thesis__text">
            <h2 id="thesis-title" className="section__title">
              Why I never trust an untested AI demo
            </h2>
            <p>
              In my master’s thesis on legal AI, I tested whether five Transformer models were
              genuinely reasoning about legal text or exploiting statistical shortcuts in the
              wording. The moment those shortcuts were removed, accuracy dropped by 5 to 26 points.
              Data augmentation and explainability audits closed part of that gap.
            </p>
            <p>
              That finding shapes every production system I build today: if you do not test how an
              agent fails under real-world pressure, your demo metrics are lying to you.
            </p>
            <External href={thesis.repoUrl}>Code and full thesis</External>
          </div>
          <ThesisFigure />
        </section>
      )}

      <section className="page section" aria-labelledby="projects-title">
        <SectionHead
          id="projects-title"
          title="Systems built in the open"
          note="Public repositories showing how I approach verification, evaluation harnesses, and end-to-end product craft."
        />
        <div className="projects">
          {others.map((project) => {
            const fig = figures[project.id];
            return (
              <article key={project.id} className="project">
                <figure>
                  <div className="project__media">{fig.media}</div>
                  <figcaption>{fig.caption}</figcaption>
                </figure>
                <div className="project__text">
                  <div className="project__top">
                    <h3>{project.title}</h3>
                    {fig.meta && <span className="project__meta">{fig.meta}</span>}
                  </div>
                  <p>{project.plainSummary}</p>
                  <ul className="project__tags" aria-label={`Technologies used in ${project.title}`}>
                    {project.tags.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                  <External href={project.repoUrl}>View on GitHub</External>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}

type TimelineOrder = 'latest' | 'growth';

export function CareerSection() {
  const [order, setOrder] = useState<TimelineOrder>('latest');
  const [expandedIds, setExpandedIds] = useState<Set<string>>(() => new Set(['hypatos']));
  const [activeId, setActiveId] = useState<string>('hypatos');

  const chronological = profile.careerJourney;
  const milestones = order === 'growth' ? chronological : [...chronological].reverse();
  const expandableIds = chronological.filter((m) => (m.highlights?.length ?? 0) > 0).map((m) => m.id);
  const allExpanded = expandableIds.every((id) => expandedIds.has(id));

  // Auto-expand and highlight a milestone when targeted by URL hash (e.g. #exp-twain, #exp-insaas).
  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash.replace('#', '');
      if (!hash) return;
      const match = profile.careerJourney.find((m) => m.anchorId === hash);
      if (match) {
        setActiveId(match.id);
        setExpandedIds((prev) => {
          const next = new Set(prev);
          next.add(match.id);
          return next;
        });
      }
    };
    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  // Track active milestone in the sticky year rail while scrolling.
  useEffect(() => {
    let rafId = 0;
    const updateActive = () => {
      rafId = 0;
      const triggerY = 260;
      let current = milestones[0]?.id ?? activeId;
      for (const m of milestones) {
        const el = document.getElementById(m.anchorId);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= triggerY) {
          current = m.id;
        }
      }
      if (current !== activeId) setActiveId(current);
    };
    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(updateActive);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
    };
  }, [milestones, activeId]);

  const jumpToMilestone = (id: string, anchorId: string) => {
    setActiveId(id);
    setExpandedIds((prev) => {
      const next = new Set(prev);
      next.add(id);
      return next;
    });
    const el = document.getElementById(anchorId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const toggleAll = () => {
    setExpandedIds(allExpanded ? new Set() : new Set(expandableIds));
  };

  return (
    <section id="experience" className="page section" aria-labelledby="career-title">
      <SectionHead
        id="career-title"
        title="Experience and growth"
        note="From engineering foundations in Chennai to shipping zero-to-one LLM startups and enterprise AI platforms in Berlin."
      />

      {/* Horizontal chronological Growth Arc Strip */}
      <div className="growth-arc" role="region" aria-label="Growth trajectory overview from 2013 to present">
        <div className="growth-arc__header">
          <span className="growth-arc__eyebrow">Compounding scope · 2013 → Present</span>
          <span className="growth-arc__hint">Select a stage to inspect</span>
        </div>
        <div className="growth-arc__track">
          {chronological.map((step) => {
            const isSelected = activeId === step.id;
            const barHeightPct = 20 + step.scopeLevel * 13; // 33% -> 98%
            return (
              <button
                key={step.id}
                type="button"
                className={`growth-step ${isSelected ? 'growth-step--active' : ''} ${step.isCurrent ? 'growth-step--current' : ''}`}
                aria-pressed={isSelected}
                onClick={() => jumpToMilestone(step.id, step.anchorId)}
              >
                <div className="growth-step__bar-wrap" aria-hidden="true">
                  <span className="growth-step__bar" style={{ height: `${barHeightPct}%` }} />
                </div>
                <span className="growth-step__year tabular-nums">{step.shortYear}</span>
                <span className="growth-step__label">{step.shortLabel}</span>
                {step.metricCallout ? (
                  <span className="growth-step__metric tabular-nums">{step.metricCallout}</span>
                ) : (
                  <span className="growth-step__org">
                    {step.id === 'anna-university' ? 'Anna Univ.' : 'OVGU'}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Controls: order switcher + progressive disclosure */}
      <div className="timeline-bar">
        <p className="timeline-bar__lead">
          {order === 'growth'
            ? 'Reading chronologically — each stage compounding technical depth, research rigor, and business ownership.'
            : 'Reading latest first — starting with enterprise agent platforms and forward-deployed delivery at Hypatos.'}
        </p>

        <div className="timeline-controls">
          <div className="timeline-switch" role="tablist" aria-label="Timeline order">
            <button
              type="button"
              role="tab"
              aria-selected={order === 'latest'}
              className={`timeline-switch__btn ${order === 'latest' ? 'timeline-switch__btn--active' : ''}`}
              onClick={() => setOrder('latest')}
            >
              Latest first
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={order === 'growth'}
              className={`timeline-switch__btn ${order === 'growth' ? 'timeline-switch__btn--active' : ''}`}
              onClick={() => setOrder('growth')}
            >
              Growth story (2013 → Today)
            </button>
          </div>

          <button type="button" className="timeline-all-btn" onClick={toggleAll}>
            {allExpanded ? 'Collapse details' : 'Expand all'}
          </button>
        </div>
      </div>

      {/* Split sticky year rail + vertical progressive-disclosure spine */}
      <div className="career-layout">
        <aside className="year-rail" aria-label="Jump to timeline milestone">
          <ol className="year-rail__list">
            {milestones.map((m) => (
              <li key={m.id}>
                <button
                  type="button"
                  className={`year-rail__btn ${activeId === m.id ? 'year-rail__btn--active' : ''}`}
                  onClick={() => jumpToMilestone(m.id, m.anchorId)}
                >
                  <span className="year-rail__year tabular-nums">{m.shortYear}</span>
                  <span className="year-rail__label">{m.shortLabel}</span>
                </button>
              </li>
            ))}
          </ol>
          <div className="year-rail__legend" aria-hidden="true">
            <span><i className="rail-dot rail-dot--current" /> Current role</span>
            <span><i className="rail-dot rail-dot--industry" /> Industry</span>
            <span><i className="rail-dot rail-dot--research" /> Research / Study</span>
          </div>
        </aside>

        <ol className="timeline-spine" aria-label="Unified experience and career timeline">
          {milestones.map((item) => {
            const hasBullets = (item.highlights?.length ?? 0) > 0;
            const isExpanded = expandedIds.has(item.id);
            const nodeClass = item.isCurrent
              ? 'timeline-node--current'
              : item.kind === 'industry'
                ? 'timeline-node--industry'
                : 'timeline-node--research';

            return (
              <li
                key={item.id}
                id={item.anchorId}
                className={`timeline-item ${item.isCurrent ? 'timeline-item--current' : ''}`}
              >
                <span className={`timeline-node ${nodeClass}`} aria-hidden="true" />
                <article className="timeline-card">
                  <div className="timeline-card__top">
                    <span className="timeline-card__period tabular-nums">{item.period}</span>
                    <div className="timeline-card__badges">
                      {item.isCurrent && <span className="timeline-card__badge timeline-card__badge--current">Current</span>}
                      <span className="timeline-card__badge">{item.badge}</span>
                    </div>
                  </div>

                  <p className="timeline-card__chapter">{item.chapter}</p>
                  <h3 className="timeline-card__role">{item.role}</h3>
                  <p className="timeline-card__org">
                    {item.organizationUrl ? (
                      <a href={item.organizationUrl} target="_blank" rel="noopener noreferrer">
                        {item.organization}
                        <ArrowUpRight size={14} strokeWidth={1.75} aria-hidden="true" />
                      </a>
                    ) : (
                      <span>{item.organization}</span>
                    )}
                    {item.employmentNote && (
                      <span className="timeline-card__location"> · {item.employmentNote}</span>
                    )}
                    <span className="timeline-card__location"> · {item.location}</span>
                  </p>

                  <p className="timeline-card__reflection">{item.reflection}</p>
                  <p className="timeline-card__summary">{item.summary}</p>

                  {hasBullets ? (
                    <>
                      <button
                        type="button"
                        className="timeline-expand"
                        aria-expanded={isExpanded}
                        aria-controls={`details-${item.id}`}
                        onClick={() => toggleExpand(item.id)}
                      >
                        <span>
                          {isExpanded ? 'Hide key outcomes & stack' : `Key outcomes & stack (${item.highlights?.length})`}
                        </span>
                        {isExpanded ? (
                          <ChevronUp size={16} strokeWidth={1.75} aria-hidden="true" />
                        ) : (
                          <ChevronDown size={16} strokeWidth={1.75} aria-hidden="true" />
                        )}
                      </button>

                      {isExpanded && (
                        <div id={`details-${item.id}`} className="timeline-details">
                          <ul className="timeline-bullets">
                            {item.highlights?.map((bullet) => (
                              <li key={bullet.lead}>
                                <strong>{bullet.lead}:</strong> {bullet.detail}
                              </li>
                            ))}
                          </ul>
                          <ul className="timeline-card__tags" aria-label={`Technologies used at ${item.organization}`}>
                            {item.tags.map((tag) => (
                              <li key={tag}>{tag}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </>
                  ) : (
                    <ul className="timeline-card__tags" aria-label={`Focus areas for ${item.chapter}`}>
                      {item.tags.map((tag) => (
                        <li key={tag}>{tag}</li>
                      ))}
                    </ul>
                  )}
                </article>
              </li>
            );
          })}
        </ol>
      </div>

      <div className="stack-band" aria-labelledby="stack-title">
        <h3 id="stack-title" className="stack-band__title">
          Core technical stack
        </h3>
        <div className="stack-grid">
          {profile.skills.map((group) => (
            <div key={group.category} className="stack-card">
              <h4 className="stack-card__label">{group.category}</h4>
              <ul className="stack-card__items">
                {group.items.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function AboutSection() {
  return (
    <section id="about" className="page section" aria-labelledby="about-title">
      <SectionHead id="about-title" title="Background and writing" />
      <div className="fields">
        <div className="field field--wide">
          <h3 className="field__label">Education</h3>
          {profile.education.map((edu) => (
            <p key={edu.degree} className="field__entry">
              <strong>{edu.degree}</strong>
              <span>
                {edu.institution}
                {edu.grade ? `, ${edu.grade}` : ''}. {edu.period}
              </span>
            </p>
          ))}
        </div>
        <div className="field">
          <h3 className="field__label">Languages</h3>
          <ul className="field__langs">
            {profile.languages.map((l) => (
              <li key={l.name}>
                <span>{l.name}</span>
                <strong>{l.level}</strong>
              </li>
            ))}
          </ul>
        </div>
        {profile.writing.map((essay) => (
          <a
            key={essay.title}
            href={essay.url}
            target="_blank"
            rel="noopener noreferrer"
            className="field field--half field--essay"
          >
            <div className="field__essay-head">
              <span className="field__label">{essay.platform} · {essay.topic}</span>
              <ArrowUpRight size={18} strokeWidth={1.75} aria-hidden="true" className="field__arrow" />
            </div>
            <strong className="field__essay-title">{essay.title}</strong>
            <p className="field__essay-summary">{essay.summary}</p>
          </a>
        ))}
      </div>
    </section>
  );
}

export function ContactSection() {
  return (
    <div className="band band--close">
      <section id="contact" className="page section contact" aria-labelledby="contact-title">
        <div className="contact__head">
          <h2 id="contact-title" className="contact__title">
            Start with the bottleneck
          </h2>
          <p className="contact__sub">
            Send a few lines on the workflow you want to change, what it costs today, and what
            cannot go wrong. Based in Berlin, working in English.
          </p>
        </div>
        <div className="contact__body">
          <a className="contact__email" href={`mailto:${profile.email}?subject=${subject}`}>
            {profile.email}
          </a>
          <div className="contact__actions">
            <a href={`mailto:${profile.email}?subject=${subject}`} className="btn btn--light">
              Email me
            </a>
            <CopyEmailButton email={profile.email} variant="dark" />
          </div>
        </div>
      </section>
    </div>
  );
}
