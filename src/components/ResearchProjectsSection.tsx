import { ArrowUpRight, GitBranch } from 'lucide-react';
import { profile } from '../data/profile';

function ProjectSchematic({ id }: { id: string }) {
  if (id === 'docuassist-rag') {
    return (
      <svg
        className="project-card__svg"
        viewBox="0 0 320 200"
        fill="none"
        role="img"
        aria-label="DocuAssist multimodal agentic RAG pipeline: PDF parsed by Docling into pgvector, returning grounded answers with figure citations"
      >
        <defs>
          <marker
            id="rag-arrow"
            viewBox="0 0 10 10"
            refX="7"
            refY="5"
            markerWidth="5"
            markerHeight="5"
            orient="auto-start-reverse"
          >
            <path d="M 1 1 L 8 5 L 1 9" stroke="#0F4C5C" strokeWidth="1.4" fill="none" />
          </marker>
        </defs>

        {/* Source PDF */}
        <rect x="16" y="48" width="70" height="104" rx="6" fill="#FFFFFF" stroke="#CDC8BC" />
        <text x="51" y="68" textAnchor="middle" fill="#0F4C5C" fontFamily="JetBrains Mono, monospace" fontSize="8.5" fontWeight="500">
          PDF
        </text>
        <rect x="26" y="78" width="50" height="6" rx="2" fill="#E4E1D9" />
        <rect x="26" y="89" width="42" height="5" rx="2" fill="#E4E1D9" />
        <rect x="26" y="102" width="50" height="24" rx="3" fill="#E6F0F2" stroke="#BFD5DA" />
        <rect x="33" y="114" width="6" height="8" fill="#0F4C5C" />
        <rect x="43" y="109" width="6" height="13" fill="#5D8C99" />
        <rect x="53" y="106" width="6" height="16" fill="#0F4C5C" />
        <rect x="63" y="111" width="6" height="11" fill="#5D8C99" />
        <rect x="26" y="133" width="36" height="5" rx="2" fill="#E4E1D9" />

        <path d="M 86 100 L 109 100" stroke="#0F4C5C" strokeWidth="1.2" markerEnd="url(#rag-arrow)" />

        {/* Docling + pgvector */}
        <rect x="113" y="48" width="84" height="46" rx="6" fill="#FFFFFF" stroke="#CDC8BC" />
        <text x="155" y="69" textAnchor="middle" fill="#171717" fontFamily="Spectral, Georgia, serif" fontSize="11.5" fontWeight="600">
          Docling
        </text>
        <text x="155" y="84" textAnchor="middle" fill="#0F4C5C" fontFamily="JetBrains Mono, monospace" fontSize="8">
          layout + figs
        </text>

        <path d="M 155 94 L 155 106" stroke="#0F4C5C" strokeWidth="1.2" markerEnd="url(#rag-arrow)" />

        <rect x="113" y="110" width="84" height="42" rx="6" fill="#FFFFFF" stroke="#CDC8BC" />
        <text x="155" y="129" textAnchor="middle" fill="#171717" fontFamily="Spectral, Georgia, serif" fontSize="11.5" fontWeight="600">
          pgvector
        </text>
        <text x="155" y="143" textAnchor="middle" fill="#0F4C5C" fontFamily="JetBrains Mono, monospace" fontSize="8">
          hybrid index
        </text>

        <path d="M 197 100 L 218 100" stroke="#0F4C5C" strokeWidth="1.2" markerEnd="url(#rag-arrow)" />

        {/* Grounded Answer card */}
        <rect x="222" y="48" width="82" height="104" rx="6" fill="#0E343F" />
        <text x="263" y="67" textAnchor="middle" fill="#7ED0E0" fontFamily="JetBrains Mono, monospace" fontSize="7.6">
          AGNO AGENT
        </text>
        <rect x="232" y="77" width="62" height="5" rx="2" fill="rgba(250,249,246,0.75)" />
        <rect x="232" y="87" width="52" height="5" rx="2" fill="rgba(250,249,246,0.48)" />
        <rect x="232" y="99" width="62" height="22" rx="3" fill="rgba(126,208,224,0.16)" stroke="#7ED0E0" strokeWidth="0.8" />
        <text x="263" y="113" textAnchor="middle" fill="#FAF9F6" fontFamily="JetBrains Mono, monospace" fontSize="7.5">
          p.14 · Fig 3
        </text>
        <rect x="232" y="129" width="62" height="14" rx="3" fill="rgba(126,208,224,0.22)" />
        <text x="263" y="138.5" textAnchor="middle" fill="#7ED0E0" fontFamily="JetBrains Mono, monospace" fontSize="7">
          VERIFIED
        </text>
      </svg>
    );
  }

  if (id === 'deep-research-agent') {
    return (
      <svg
        className="project-card__svg"
        viewBox="0 0 320 200"
        fill="none"
        role="img"
        aria-label="Deep Research Agent running parallel SearXNG subagents into a synthesized brief with a 20-query evaluation suite"
      >
        <defs>
          <marker
            id="dra-arrow"
            viewBox="0 0 10 10"
            refX="7"
            refY="5"
            markerWidth="5"
            markerHeight="5"
            orient="auto-start-reverse"
          >
            <path d="M 1 1 L 8 5 L 1 9" stroke="#0F4C5C" strokeWidth="1.4" fill="none" />
          </marker>
        </defs>

        {/* Query */}
        <rect x="16" y="74" width="68" height="52" rx="6" fill="#FFFFFF" stroke="#CDC8BC" />
        <text x="50" y="97" textAnchor="middle" fill="#171717" fontFamily="Spectral, Georgia, serif" fontSize="11.5" fontWeight="600">
          Query
        </text>
        <text x="50" y="112" textAnchor="middle" fill="#0F4C5C" fontFamily="JetBrains Mono, monospace" fontSize="7.6">
          planner
        </text>

        {/* Fan-out */}
        <path d="M 84 90 L 112 48" stroke="#0F4C5C" strokeWidth="1.15" markerEnd="url(#dra-arrow)" />
        <path d="M 84 100 L 112 100" stroke="#0F4C5C" strokeWidth="1.15" markerEnd="url(#dra-arrow)" />
        <path d="M 84 110 L 112 152" stroke="#0F4C5C" strokeWidth="1.15" markerEnd="url(#dra-arrow)" />

        {/* 3 Parallel Subagents */}
        {[
          { y: 28, label: 'Agent A', sub: 'SearXNG web' },
          { y: 80, label: 'Agent B', sub: 'SearXNG docs' },
          { y: 132, label: 'Agent C', sub: 'cross-check' },
        ].map((item) => (
          <g key={item.label}>
            <rect x="116" y={item.y} width="84" height="40" rx="6" fill="#FFFFFF" stroke="#CDC8BC" />
            <text x="158" y={item.y + 17} textAnchor="middle" fill="#171717" fontFamily="Spectral, Georgia, serif" fontSize="10.8" fontWeight="600">
              {item.label}
            </text>
            <text x="158" y={item.y + 31} textAnchor="middle" fill="#0F4C5C" fontFamily="JetBrains Mono, monospace" fontSize="7.5">
              {item.sub}
            </text>
          </g>
        ))}

        {/* Fan-in */}
        <path d="M 200 48 L 222 86" stroke="#0F4C5C" strokeWidth="1.15" markerEnd="url(#dra-arrow)" />
        <path d="M 200 100 L 222 100" stroke="#0F4C5C" strokeWidth="1.15" markerEnd="url(#dra-arrow)" />
        <path d="M 200 152 L 222 114" stroke="#0F4C5C" strokeWidth="1.15" markerEnd="url(#dra-arrow)" />

        {/* Synthesis + Eval */}
        <rect x="226" y="48" width="78" height="104" rx="6" fill="#0E343F" />
        <text x="265" y="68" textAnchor="middle" fill="#7ED0E0" fontFamily="JetBrains Mono, monospace" fontSize="7.5">
          SYNTHESIS
        </text>
        <rect x="236" y="79" width="58" height="5" rx="2" fill="rgba(250,249,246,0.75)" />
        <rect x="236" y="89" width="48" height="5" rx="2" fill="rgba(250,249,246,0.48)" />
        <rect x="236" y="99" width="54" height="5" rx="2" fill="rgba(250,249,246,0.48)" />
        <rect x="236" y="114" width="58" height="26" rx="3" fill="rgba(126,208,224,0.18)" stroke="#7ED0E0" strokeWidth="0.8" />
        <text x="265" y="126" textAnchor="middle" fill="#FAF9F6" fontFamily="JetBrains Mono, monospace" fontSize="7.4">
          EVAL SUITE
        </text>
        <text x="265" y="136" textAnchor="middle" fill="#7ED0E0" fontFamily="JetBrains Mono, monospace" fontSize="7">
          20 queries
        </text>
      </svg>
    );
  }

  if (id === 'sparkbox') {
    return (
      <svg
        className="project-card__svg"
        viewBox="0 0 320 200"
        fill="none"
        role="img"
        aria-label="Sparkbox: a capture on the phone becomes linked notes in an Obsidian vault"
      >
        {['Link', 'Voice', 'PDF'].map((label, i) => (
          <g key={label}>
            <rect x="24" y={38 + i * 46} width="70" height="32" rx="6" fill="#FFFFFF" stroke="#CDC8BC" />
            <text x="59" y={58 + i * 46} textAnchor="middle" fill="#171717" fontFamily="JetBrains Mono, monospace" fontSize="9">
              {label}
            </text>
            <path d={`M 94 ${54 + i * 46} L 148 100`} stroke="#0F4C5C" strokeWidth="1.15" />
          </g>
        ))}
        <circle cx="160" cy="100" r="13" fill="#0F4C5C" />
        <path d="M 173 100 L 200 100" stroke="#0F4C5C" strokeWidth="1.15" />
        <rect x="200" y="48" width="96" height="104" rx="6" fill="#0E343F" />
        <text x="248" y="72" textAnchor="middle" fill="#7ED0E0" fontFamily="JetBrains Mono, monospace" fontSize="8">
          VAULT
        </text>
        {[86, 100, 114, 128].map((y) => (
          <rect key={y} x="214" y={y} width="68" height="5" rx="2" fill="rgba(250,249,246,0.6)" />
        ))}
      </svg>
    );
  }

  return (
    <svg
      className="project-card__svg"
      viewBox="0 0 320 200"
      fill="none"
      role="img"
      aria-label="Pulse macOS menu bar monitor displaying CPU, memory, network, and battery telemetry"
    >
      {/* Menu bar strip */}
      <rect x="26" y="28" width="268" height="22" rx="5" fill="#0E343F" />
      <circle cx="39" cy="39" r="3" fill="#7ED0E0" />
      <text x="50" y="42" fill="#FAF9F6" fontFamily="JetBrains Mono, monospace" fontSize="8">
        Pulse · macOS Menu Bar
      </text>
      <text x="282" y="42" textAnchor="end" fill="#B6D2D9" fontFamily="JetBrains Mono, monospace" fontSize="7.5">
        v0.2.0
      </text>

      {/* Popover card */}
      <rect x="38" y="58" width="244" height="114" rx="8" fill="#FFFFFF" stroke="#CDC8BC" />

      {[
        { label: 'CPU', val: '18%', w: 46, y: 78, fill: '#0F4C5C' },
        { label: 'MEM', val: '62%', w: 108, y: 101, fill: '#0F4C5C' },
        { label: 'DISK', val: '41%', w: 74, y: 124, fill: '#5D8C99' },
        { label: 'BAT', val: '94%', w: 156, y: 147, fill: '#0E343F' },
      ].map((m) => (
        <g key={m.label}>
          <text x="54" y={m.y + 4} fill="#171717" fontFamily="JetBrains Mono, monospace" fontSize="8.5" fontWeight="500">
            {m.label}
          </text>
          <rect x="88" y={m.y - 3} width="142" height="8" rx="4" fill="#E6F0F2" />
          <rect x="88" y={m.y - 3} width={m.w} height="8" rx="4" fill={m.fill} />
          <text x="266" y={m.y + 4} textAnchor="end" fill="#43434A" fontFamily="JetBrains Mono, monospace" fontSize="8">
            {m.val}
          </text>
        </g>
      ))}
    </svg>
  );
}

export function ResearchProjectsSection() {
  const featured = profile.projects.find((p) => p.featured);
  const others = profile.projects.filter((p) => !p.featured);

  return (
    <div id="research">
      {featured && (
        <section className="monograph-band" aria-labelledby="monograph-heading">
          <div className="band-inner monograph-grid">
            <div>
              <div className="monograph-meta">
                {featured.badge && <span className="monograph-pill">{featured.badge}</span>}
                <span>{featured.period}</span>
              </div>

              <h2 id="monograph-heading" className="monograph-title">
                {featured.title}
              </h2>
              {featured.subtitle && <p className="monograph-subtitle">{featured.subtitle}</p>}

              {featured.monographBreakdown && (
                <dl className="monograph-breakdown">
                  {featured.monographBreakdown.map((item) => (
                    <div key={item.label} className="monograph-breakdown__row">
                      <dt>{item.label}</dt>
                      <dd>{item.text}</dd>
                    </div>
                  ))}
                </dl>
              )}

              <div className="monograph-tags">
                {featured.tags.map((tag) => (
                  <span key={tag} className="monograph-tag">
                    {tag}
                  </span>
                ))}
              </div>

              <div className="monograph-links">
                <a href={featured.repoUrl} target="_blank" rel="noopener noreferrer">
                  <GitBranch size={14} aria-hidden="true" />
                  {featured.repoLabel}
                  <ArrowUpRight size={13} aria-hidden="true" />
                </a>
                {featured.contextUrl && featured.contextLabel && (
                  <a href={featured.contextUrl} target="_blank" rel="noopener noreferrer">
                    {featured.contextLabel}
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>

            <figure className="monograph-figure">
              <svg
                className="monograph-figure__svg"
                viewBox="0 0 380 286"
                fill="none"
                role="img"
                aria-label="Three-stage Legal NLI methodology: artifact detection, data augmentation mitigation, and explainable Transformer evaluation"
              >
                <defs>
                  <marker
                    id="arrow-teal"
                    viewBox="0 0 10 10"
                    refX="7"
                    refY="5"
                    markerWidth="6"
                    markerHeight="6"
                    orient="auto-start-reverse"
                  >
                    <path d="M 1 1 L 8 5 L 1 9" stroke="#7ED0E0" strokeWidth="1.4" fill="none" />
                  </marker>
                </defs>

                <line x1="26" y1="54" x2="26" y2="232" stroke="rgba(182,210,217,0.22)" strokeWidth="1" />
                <circle cx="26" cy="54" r="3.5" fill="#7ED0E0" />
                <circle cx="26" cy="143" r="3.5" fill="#7ED0E0" />
                <circle cx="26" cy="232" r="3.5" fill="#7ED0E0" />

                <rect
                  x="48"
                  y="24"
                  width="310"
                  height="60"
                  rx="6"
                  fill="rgba(250,249,246,0.05)"
                  stroke="rgba(182,210,217,0.34)"
                  strokeWidth="1"
                />
                <text
                  x="64"
                  y="49"
                  fill="#FAF9F6"
                  fontFamily="Spectral, Georgia, serif"
                  fontSize="14.5"
                  fontWeight="500"
                >
                  Artifact Detection
                </text>
                <text
                  x="64"
                  y="69"
                  fill="#B6D2D9"
                  fontFamily="Albert Sans, sans-serif"
                  fontSize="11"
                >
                  COLIEE Legal NLI corpus · statistical cue audits
                </text>
                <text
                  x="344"
                  y="49"
                  textAnchor="end"
                  fill="#7ED0E0"
                  fontFamily="JetBrains Mono, monospace"
                  fontSize="11"
                >
                  -15–20%
                </text>

                <line
                  x1="203"
                  y1="84"
                  x2="203"
                  y2="111"
                  stroke="#7ED0E0"
                  strokeWidth="1.2"
                  markerEnd="url(#arrow-teal)"
                />

                <rect
                  x="48"
                  y="113"
                  width="310"
                  height="60"
                  rx="6"
                  fill="rgba(126,208,224,0.09)"
                  stroke="rgba(126,208,224,0.45)"
                  strokeWidth="1"
                />
                <text
                  x="64"
                  y="138"
                  fill="#FAF9F6"
                  fontFamily="Spectral, Georgia, serif"
                  fontSize="14.5"
                  fontWeight="500"
                >
                  Data Augmentation Mitigation
                </text>
                <text
                  x="64"
                  y="158"
                  fill="#B6D2D9"
                  fontFamily="Albert Sans, sans-serif"
                  fontSize="11"
                >
                  Rebalancing spurious lexical shortcuts in training sets
                </text>

                <line
                  x1="203"
                  y1="173"
                  x2="203"
                  y2="200"
                  stroke="#7ED0E0"
                  strokeWidth="1.2"
                  markerEnd="url(#arrow-teal)"
                />

                <rect
                  x="48"
                  y="202"
                  width="310"
                  height="60"
                  rx="6"
                  fill="rgba(250,249,246,0.05)"
                  stroke="rgba(182,210,217,0.34)"
                  strokeWidth="1"
                />
                <text
                  x="64"
                  y="227"
                  fill="#FAF9F6"
                  fontFamily="Spectral, Georgia, serif"
                  fontSize="14.5"
                  fontWeight="500"
                >
                  Explainable Evaluation
                </text>
                <text
                  x="64"
                  y="247"
                  fill="#B6D2D9"
                  fontFamily="Albert Sans, sans-serif"
                  fontSize="11"
                >
                  Versioned Transformer runs &amp; attribution inspection
                </text>
              </svg>
              <figcaption className="monograph-figure__caption">
                Three-stage thesis workflow: surface hidden shortcuts, rebalance datasets with
                augmentation, and verify predictions with explainability.
              </figcaption>
            </figure>
          </div>
        </section>
      )}

      <div className="band-inner">
        <section className="projects-showcase" aria-labelledby="selected-projects-heading">
          <div className="projects-showcase__head">
            <h2 id="selected-projects-heading" className="section-rail__title">
              Selected Projects
            </h2>
            <p className="projects-showcase__note">
              Open-source systems spanning multimodal RAG, parallel research agents, and native
              product engineering.
            </p>
          </div>

          <div className="project-grid">
            {others.map((project) => (
              <article key={project.id} className="project-card">
                <div className="project-card__visual">
                  <ProjectSchematic id={project.id} />
                </div>

                <div className="project-card__body">
                  <div className="mono-meta">{project.period}</div>
                  <h3 className="project-card__title">{project.title}</h3>
                  <p className="project-card__desc">
                    {project.plainSummary ?? project.bullets[0]}
                  </p>

                  <div className="tag-row">
                    {project.tags.map((tag) => (
                      <span key={tag} className="tag">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-card__link"
                  >
                    <GitBranch size={13} aria-hidden="true" />
                    <span>GitHub</span>
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
