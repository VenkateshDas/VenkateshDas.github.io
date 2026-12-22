import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import {
  ArrowUpRight,
  BookOpen,
  Bot,
  Cloud,
  Cpu,
  Database,
  FileScan,
  FlaskConical,
  Server,
  ShieldCheck,
} from 'lucide-react';
import {
  siClickhouse,
  siDocker,
  siFastapi,
  siGithubactions,
  siGooglecloud,
  siHelm,
  siHuggingface,
  siKubernetes,
  siModelcontextprotocol,
  siOnnx,
  siPostgresql,
  siPython,
  siPytorch,
  siSpacy,
  siTemporal,
  siTypescript,
  type SimpleIcon,
} from 'simple-icons';
import { profile } from '../data/profile';

const GITHUB = profile.links.github;
const THESIS = `${GITHUB}/nli_artefacts_detection`;
const LINKEDIN_RECS = `${profile.links.linkedin}details/recommendations/`;

const NAV = [
  ['work', 'Work'],
  ['stack', 'Stack'],
  ['research', 'Research'],
  ['projects', 'Open source'],
  ['writing', 'Writing'],
  ['contact', 'Contact'],
] as const;

export function Portfolio() {
  const [active, setActive] = useState('');

  useEffect(() => {
    const spy = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-40% 0px -50% 0px' },
    );
    document.querySelectorAll('.site main > section[id]').forEach((s) => spy.observe(s));
    return () => spy.disconnect();
  }, []);

  return (
    <div className="site" id="top">
      <nav className="topnav" aria-label="Primary">
        <div className="topnav__inner">
          <a className="topnav__brand" href="#top">
            {profile.name}
          </a>
          <div className="topnav__links">
            {NAV.map(([id, label]) => (
              <a
                key={id}
                href={`#${id}`}
                className={active === id ? 'is-active' : undefined}
                aria-current={active === id ? 'true' : undefined}
              >
                {label}
              </a>
            ))}
            <a className="topnav__resume" href="#resume">
              Resume
            </a>
          </div>
        </div>
      </nav>
      <main>
        <Hero />
        <Work />
        <Stack />
        <People />
        <Research />
        <Projects />
        <Writing />
        <Contact />
      </main>
    </div>
  );
}

/* ---------- Hero: career on a true time scale ---------- */

const FROM = 2013;
const currentDecimalYear = () => {
  const now = new Date();
  return Math.max(2026.5, Number((now.getFullYear() + (now.getMonth() + 1) / 12).toFixed(2)));
};
const NOW = currentDecimalYear();
const pct = (year: number) => ((year - FROM) / (NOW - FROM)) * 100;

const CAREER = [
  {
    name: 'Hypatos',
    role: 'Forward Deployed AI',
    location: 'Berlin',
    start: 2024.25,
    end: NOW,
    dates: '2024–now',
    story:
      'I build AI agents for Global Business Services (GBS)—automating repetitive finance and back-office operations so companies reclaim time, reduce manual work, and protect margins.',
  },
  {
    name: 'Legal AI thesis',
    role: 'M.Sc. Research',
    location: 'Magdeburg',
    start: 2023.5,
    end: 2024,
    dates: '2023',
    story:
      'I tested whether five language models genuinely reason about law or rely on surface wording shortcuts. Four of them dropped below 50% accuracy when shortcuts pointed to the wrong answer.',
  },
  {
    name: 'Twain',
    role: 'Founding Data Scientist',
    location: 'Berlin',
    start: 2021.92,
    end: 2023.58,
    dates: '2021–2023',
    story:
      'As one of the founding data scientists at Twain (an AI communication assistant for B2B sales outreach), I built the LLM pipelines, proprietary training datasets, and automated evals behind the email drafting and rewrite engine.',
  },
  {
    name: 'Insaas.ai',
    role: 'Data Scientist',
    location: 'Munich',
    start: 2021.25,
    end: 2022,
    dates: '2021',
    story: 'Compressed production Transformer models with quantization and ONNX so they ran 85% faster on standard CPUs.',
  },
  {
    name: 'Otto von Guericke University, Magdeburg',
    role: 'M.Sc. Digital Engineering',
    location: 'Magdeburg',
    start: 2018.75,
    end: 2024,
    dates: '2018–2023',
    story:
      'Focused on NLP, Legal AI, and Knowledge Engineering. Built a research knowledge graph for the Open Energy Platform and tutored graduate courses.',
  },
  {
    name: 'Anna University',
    role: 'B.E. Electrical & Electronics',
    location: 'Chennai',
    start: 2013.25,
    end: 2017.33,
    dates: '2013–2017',
    story: 'Bachelor of Engineering in Electrical and Electronics Engineering, Chennai.',
  },
];

function Hero() {
  const [picked, setPicked] = useState(0);
  const job = CAREER[picked];

  return (
    <section className="hero">
      <div className="hero__intro">
        <header className="identity">
          <picture>
            <source srcSet={profile.portrait.webp} type="image/webp" />
            <img src={profile.portrait.jpg} alt={profile.portrait.alt} width={56} height={56} />
          </picture>
          <div>
            <strong>{profile.name}</strong>
            <span>Forward deployed AI engineer at Hypatos, Berlin</span>
          </div>
        </header>

        <div className="hero__copy">
          <h1>I build AI agents that hold up in production.</h1>
          <p className="lead">
            I take AI from a customer’s problem to a running system—combining agent architecture, automated testing, and
            human review.
          </p>
          <div className="actions">
            <a className="btn k" href="#work">
              See my work
            </a>
            <a className="btn" href="#contact">
              Work with me
            </a>
          </div>
        </div>

        <p className="hero__links">
          <a href={GITHUB}>GitHub</a>
          <a href={profile.links.linkedin}>LinkedIn</a>
          <a href="#resume">Resume (PDF)</a>
        </p>
      </div>

      <div className="timeline-panel">
        <div className="timeline-panel__head">
          <span className="timeline-panel__title">Career timeline</span>
          <span className="timeline-panel__hint">Select a row for details</span>
        </div>

        <div className="timeline-axis" aria-hidden="true">
          <div className="timeline-axis__track">
            {[2014, 2018, 2022, NOW].map((y) => (
              <span key={y} style={{ left: `${pct(y)}%` }}>
                {y === NOW ? 'Now' : y}
              </span>
            ))}
          </div>
        </div>

        <ol className="timeline-list">
          {CAREER.map((c, i) => {
            const bar: CSSProperties = {
              left: `${pct(c.start)}%`,
              width: `${Math.max(4, pct(c.end) - pct(c.start))}%`,
              animationDelay: `${(CAREER.length - 1 - i) * 80}ms`,
            };
            const isSelected = i === picked;
            return (
              <li key={c.name}>
                <button
                  type="button"
                  className={isSelected ? 'timeline-row is-selected' : 'timeline-row'}
                  aria-pressed={isSelected}
                  onClick={() => setPicked(i)}
                >
                  <div className="timeline-row__meta">
                    <span className="timeline-row__name">{c.name}</span>
                    <span className="timeline-row__sub">
                      {c.role} · {c.location} · <span className="mono">{c.dates}</span>
                    </span>
                  </div>
                  <div className="timeline-row__track" aria-hidden="true">
                    <span className="timeline-row__bar" style={bar} />
                  </div>
                </button>
              </li>
            );
          })}
        </ol>

        <div className="timeline-detail" aria-live="polite">
          <div className="timeline-detail__head">
            <strong>
              {job.name} <span className="timeline-detail__loc">· {job.location}</span>
            </strong>
            <span className="mono">{job.dates}</span>
          </div>
          <p>{job.story}</p>
        </div>
      </div>
    </section>
  );
}

/* ---------- Work: production outcomes ---------- */

function Work() {
  return (
    <section id="work" className="section">
      <h2>Production outcomes</h2>

      <div className="case-highlight">
        <div className="case-highlight__metric">
          <div className="kpi-hero mono">−98%</div>
          <span className="case-highlight__tag mono">Hypatos · Document AI</span>
        </div>
        <div className="case-highlight__body">
          <h3>Document OCR cost cut by 98% with accuracy held</h3>
          <p className="muted">
            Benchmarked legacy OCR against multimodal language models on enterprise finance documents, then led the
            production migration from Google OCR to LLM-based extraction. Automated verification checks catch invented
            text and trigger retries before data reaches downstream accounting systems.
          </p>
          <div className="pipeline-strip mono" aria-label="Migration architecture">
            <span className="pipeline-node is-muted">Google OCR (100% cost)</span>
            <span className="pipeline-arrow" aria-hidden="true">→</span>
            <span className="pipeline-node is-accent">LLM OCR + Hallucination Retry (2% cost)</span>
          </div>
        </div>
      </div>

      <h3 className="group-heading">Also built at Hypatos</h3>
      <div className="ruled-list">
        <div className="ruled-row">
          <h3>Hypatos Validate</h3>
          <p className="muted">
            Verifies suppliers automatically using tax numbers, bank details, web search, and duplicate checks—routing
            only ambiguous cases to a human reviewer. Taken from first idea to production for enterprise finance teams.
          </p>
        </div>
        <div className="ruled-row">
          <h3>Connectors for Composer</h3>
          <p className="muted">
            Lets AI agents read and act directly inside a company’s ERP and back-office tools while keeping every
            customer’s data strictly isolated. Built with MCP, OAuth 2.1, and tenant-level guardrails.
          </p>
        </div>
        <div className="ruled-row">
          <h3>Agent Optimization Framework</h3>
          <p className="muted">
            An automated testing and tuning loop for multi-step AI agents. It replays real failure cases across prompts,
            models, and tool calls so agents finish complex workflows reliably instead of breaking silently in
            production.
          </p>
        </div>
      </div>

      <h3 className="group-heading">Before Hypatos</h3>
      <div className="outcomes-pair">
        <article className="outcome-card">
          <div className="outcome-card__top">
            <span className="kpi-sub mono">&gt;95%</span>
            <span className="mono outcome-card__org">Twain · Founding Data Scientist</span>
          </div>
          <h3>AI-written &amp; corrected outreach emails accepted by users</h3>
          <p className="muted">
            At Twain—a Berlin AI communication assistant for B2B sales outreach—I joined as one of the founding data
            scientists and built the LLM pipelines (GPT-4, BART), proprietary training datasets, and automated evals
            powering real-time email drafting and rewrites.
          </p>
        </article>

        <article className="outcome-card">
          <div className="outcome-card__top">
            <span className="kpi-sub mono">−85%</span>
            <span className="mono outcome-card__org">Insaas.ai · Data Scientist</span>
          </div>
          <h3>CPU inference latency cut on production Transformers</h3>
          <p className="muted">
            Compressed production NLP models using quantization and ONNX Runtime so customer-review analysis ran 6.5×
            faster on standard CPUs without GPU infrastructure costs, alongside a 96% reduction in end-to-end review
            analysis time.
          </p>
        </article>
      </div>
    </section>
  );
}

/* ---------- Technical stack: high-authority capability matrix with brand logos ---------- */

const BRAND_ICONS: Record<string, SimpleIcon> = {
  'MCP / FastMCP': siModelcontextprotocol,
  PyTorch: siPytorch,
  HuggingFace: siHuggingface,
  SpaCy: siSpacy,
  Python: siPython,
  'TypeScript / React': siTypescript,
  FastAPI: siFastapi,
  Temporal: siTemporal,
  'PostgreSQL / pgvector': siPostgresql,
  'GCP / BigQuery': siGooglecloud,
  ClickHouse: siClickhouse,
  Docker: siDocker,
  Kubernetes: siKubernetes,
  Helm: siHelm,
  'CI/CD': siGithubactions,
  ONNX: siOnnx,
};

function TechIcon({ name }: { name: string }) {
  const brand = BRAND_ICONS[name];
  if (brand) {
    return (
      <svg className="chip-icon" viewBox="0 0 24 24" aria-hidden="true">
        <path d={brand.path} fill="currentColor" />
      </svg>
    );
  }
  switch (name) {
    case 'LLM agents':
      return <Bot className="chip-icon" size={14} strokeWidth={1.8} aria-hidden="true" />;
    case 'RAG / LightRAG':
      return <BookOpen className="chip-icon" size={14} strokeWidth={1.8} aria-hidden="true" />;
    case 'Document AI and OCR':
      return <FileScan className="chip-icon" size={14} strokeWidth={1.8} aria-hidden="true" />;
    case 'Agent evaluation':
      return <FlaskConical className="chip-icon" size={14} strokeWidth={1.8} aria-hidden="true" />;
    case 'SQL':
      return <Database className="chip-icon" size={14} strokeWidth={1.8} aria-hidden="true" />;
    case 'OAuth 2.1':
      return <ShieldCheck className="chip-icon" size={14} strokeWidth={1.8} aria-hidden="true" />;
    default:
      return <Cloud className="chip-icon" size={14} strokeWidth={1.8} aria-hidden="true" />;
  }
}

const STACK_LAYERS = [
  {
    icon: Cpu,
    title: 'Agentic AI & NLP',
    summary: 'Multi-step agents, citation-verified RAG, document extraction, and adversarial evaluation suites.',
    items: profile.skills[0].items,
  },
  {
    icon: Server,
    title: 'Backend & Data Systems',
    summary: 'Multi-tenant enterprise services, durable workflow orchestration, and hybrid vector/SQL storage.',
    items: profile.skills[1].items,
  },
  {
    icon: Cloud,
    title: 'Cloud, Infra & MLOps',
    summary: 'Production deployment, CPU/ONNX model optimization, containerized workloads, and CI/CD.',
    items: profile.skills[2].items,
  },
];

function Stack() {
  return (
    <section id="stack" className="section section--tight-top">
      <div className="section-head">
        <h2>Production tech stack</h2>
        <p className="muted">
          Tools I ship with daily—from agent orchestration and evaluation harnesses to multi-tenant cloud infrastructure.
        </p>
      </div>

      <div className="stack-cards">
        {STACK_LAYERS.map((layer) => {
          const Icon = layer.icon;
          return (
            <article key={layer.title} className="stack-card">
              <div className="stack-card__head">
                <span className="stack-card__icon" aria-hidden="true">
                  <Icon size={18} strokeWidth={1.75} />
                </span>
                <h3>{layer.title}</h3>
              </div>
              <p className="muted stack-card__desc">{layer.summary}</p>
              <ul className="chip-list" aria-label={layer.title}>
                {layer.items.map((item) => (
                  <li key={item} className="chip mono">
                    <TechIcon name={item} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          );
        })}
      </div>
    </section>
  );
}

/* ---------- People: all 3 verified LinkedIn recommendations ---------- */

const TESTIMONIALS = [
  {
    quote:
      'Venkatesh is a standout professional, combining a high degree of technical expertise with a remarkable collaborative spirit. His work consistently demonstrated a deep understanding of real-world application requirements—solving technical problems in ways that directly benefit business objectives.',
    author: 'Dara Dehghan',
    role: 'Principal Data Scientist & AI/ML Engineer',
    context: 'Managed me directly at Insaas.ai',
    linkedInUrl: 'https://www.linkedin.com/in/daradehghan/',
  },
  {
    quote:
      'Mr. Murugadas has acquired in-depth knowledge of language artifact identification and mitigation in his thesis, which I think is an important skill for developing robust NLP systems. Because of his systematic way of working and his results, I have recommended him to several other students as a mentor.',
    author: 'Sabine Wehnert',
    role: 'Postdoc in Legal AI & Human-Centered Design',
    context: 'Master’s thesis advisor, OVGU Magdeburg',
    linkedInUrl: 'https://www.linkedin.com/in/sabine-wehnert/',
  },
  {
    quote:
      'We collaborated on numerous tasks and he was always very communicative and efficient. The datasets he sent to me were well organised and easy to navigate, even for me as a non-technical team member.',
    author: 'Madeleine Ralph',
    role: 'Colleague at Twain Technology UG',
    context: 'Collaborated on datasets & product workflows',
    linkedInUrl: LINKEDIN_RECS,
  },
];

function People() {
  return (
    <section id="people" className="section section--soft">
      <div className="section-head section-head--row">
        <div>
          <h2>What it’s like to work with me</h2>
          <p className="muted">Verified recommendations from managers, advisors, and teammates.</p>
        </div>
        <a className="btn" href={LINKEDIN_RECS} target="_blank" rel="noreferrer">
          Verify on LinkedIn
          <ArrowUpRight size={15} strokeWidth={1.8} aria-hidden="true" />
        </a>
      </div>

      <div className="testimonial-grid">
        {TESTIMONIALS.map((t) => (
          <figure key={t.author} className="testimonial-card">
            <blockquote>“{t.quote}”</blockquote>
            <figcaption>
              <a className="testimonial-author" href={t.linkedInUrl} target="_blank" rel="noreferrer">
                <strong>{t.author}</strong>
                <ArrowUpRight size={14} strokeWidth={1.8} aria-hidden="true" />
              </a>
              <span className="testimonial-role">{t.role}</span>
              <span className="testimonial-context">{t.context}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

/* ---------- Research: dual-line graph (shortcuts help vs mislead) ---------- */

// Thesis tables 6.11 to 6.15, COLIEE 2022, mean of 3 runs (42 questions: 20 helpful, 22 misleading).
const MODELS = [
  { name: 'BERT', helps: 61.7, misleads: 7.6 },
  { name: 'LegalBERT', helps: 68.3, misleads: 22.7 },
  { name: 'RoBERTa', helps: 61.7, misleads: 39.4 },
  { name: 'ELECTRA', helps: 70.0, misleads: 42.4 },
  { name: 'DeBERTa V3', helps: 70.0, misleads: 59.1 },
];

function ResearchChart() {
  const W = 580;
  const H = 300;
  const padL = 48;
  const padR = 32;
  const padT = 28;
  const padB = 46;
  const plotStart = padL + 22;
  const plotEnd = W - padR;
  const plotW = plotEnd - plotStart;
  const plotH = H - padT - padB;
  const maxY = 80;

  const xAt = (i: number) => plotStart + (i / (MODELS.length - 1)) * plotW;
  const yAt = (val: number) => padT + plotH - (val / maxY) * plotH;

  const helpsLine = MODELS.map((m, i) => `${i === 0 ? 'M' : 'L'} ${xAt(i)} ${yAt(m.helps)}`).join(' ');
  const misleadsLine = MODELS.map((m, i) => `${i === 0 ? 'M' : 'L'} ${xAt(i)} ${yAt(m.misleads)}`).join(' ');

  const areaPath = [
    ...MODELS.map((m, i) => `${i === 0 ? 'M' : 'L'} ${xAt(i)} ${yAt(m.helps)}`),
    ...[...MODELS].reverse().map((m, revIdx) => `L ${xAt(MODELS.length - 1 - revIdx)} ${yAt(m.misleads)}`),
    'Z',
  ].join(' ');

  return (
    <div className="research-panel">
      <div className="chart-legend">
        <span className="legend-item">
          <i className="legend-swatch is-helps" />
          With wording shortcuts (standard test)
        </span>
        <span className="legend-item">
          <i className="legend-swatch is-misleads" />
          Without shortcuts (misleading wording)
        </span>
      </div>

      <svg
        className="line-chart"
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-label="Line graph comparing five language models with wording shortcuts versus without shortcuts: BERT drops from 61.7% to 7.6%, LegalBERT from 68.3% to 22.7%, RoBERTa from 61.7% to 39.4%, ELECTRA from 70.0% to 42.4%, and DeBERTa V3 from 70.0% to 59.1%."
      >
        {/* Y-axis gridlines */}
        {[0, 20, 40, 60, 80].map((tick) => {
          const y = yAt(tick);
          return (
            <g key={tick}>
              <line x1={padL} x2={W - padR} y1={y} y2={y} className="chart-grid" />
              <text x={padL - 10} y={y + 4} textAnchor="end" className="chart-axis-text">
                {tick}%
              </text>
            </g>
          );
        })}

        {/* Shaded accuracy drop zone */}
        <path d={areaPath} className="chart-gap-area" />

        {/* Vertical drop connectors */}
        {MODELS.map((m, i) => (
          <line
            key={`drop-${m.name}`}
            x1={xAt(i)}
            x2={xAt(i)}
            y1={yAt(m.helps)}
            y2={yAt(m.misleads)}
            className="chart-drop-line"
          />
        ))}

        {/* Two data series lines */}
        <path d={helpsLine} className="chart-line is-helps" />
        <path d={misleadsLine} className="chart-line is-misleads" />

        {/* Data points, value labels, and model names */}
        {MODELS.map((m, i) => {
          const x = xAt(i);
          const yH = yAt(m.helps);
          const yM = yAt(m.misleads);
          return (
            <g key={m.name}>
              <circle cx={x} cy={yH} r={4.5} className="chart-dot is-helps" />
              <text x={x} y={yH - 10} textAnchor="middle" className="chart-val is-helps">
                {m.helps.toFixed(1)}%
              </text>

              <circle cx={x} cy={yM} r={4.5} className="chart-dot is-misleads" />
              <text
                x={x}
                y={yM + (m.misleads < 15 ? -10 : 18)}
                textAnchor="middle"
                className="chart-val is-misleads"
              >
                {m.misleads.toFixed(1)}%
              </text>

              <text x={x} y={H - 14} textAnchor="middle" className="chart-model-label">
                {m.name}
              </text>
            </g>
          );
        })}
      </svg>

      <p className="research-footnote">
        COLIEE 2022 Legal NLI benchmark (mean of 3 runs, 42 adversarial test pairs: 20 shortcut-aligned, 22 misleading).{' '}
        <a href={`${THESIS}/blob/main/Thesis.pdf`}>Read the thesis</a> or <a href={THESIS}>see the code</a>.
      </p>
    </div>
  );
}

function Research() {
  return (
    <section id="research" className="section section--band">
      <div className="research-grid">
        <div className="research-copy">
          <h2>Your AI looks smart—until you change the wording.</h2>
          <p>
            In my master’s thesis on legal AI, I tested whether five language models actually reason about legal rules or
            simply latch onto familiar phrasing shortcuts.
          </p>
          <p>
            When shortcuts pointed to the right answer, every model scored 62–70%. When I flipped the wording so
            shortcuts misled them, BERT collapsed to 7.6%—and only DeBERTa V3 held up.
          </p>
          <p className="research-takeaway">
            That finding shapes how I build production AI today: I write adversarial tests to break an agent before
            customers ever see it.
          </p>
        </div>

        <ResearchChart />
      </div>
    </section>
  );
}

/* ---------- Open source: unified text + button + visual cards ---------- */

function DocuAssistCard() {
  return (
    <article className="project-row-card">
      <div className="project-row-card__copy">
        <span className="mono project-card__meta">Multimodal Agentic RAG · pgvector · Agno</span>
        <h3>
          <a href={`${GITHUB}/multimodal_agentic_rag`}>DocuAssist: RAG that refuses to invent citations</a>
        </h3>
        <p className="muted">
          Standard PDF RAG tools sound confident even when they fabricate quotes. DocuAssist extracts text, tables, and
          figures, then runs a deterministic verification gate that checks every cited passage against the raw document
          before returning an answer.
        </p>
        <a className="btn k project-row-card__cta" href={`${GITHUB}/multimodal_agentic_rag`}>
          Inspect the pipeline on GitHub
          <ArrowUpRight size={15} strokeWidth={1.8} aria-hidden="true" />
        </a>
      </div>

      <a
        className="project-row-card__visual is-diagram"
        href={`${GITHUB}/multimodal_agentic_rag`}
        aria-label="DocuAssist verification architecture diagram — click to view repository on GitHub"
      >
        <svg className="docu-diagram" viewBox="0 0 560 264" role="img" aria-hidden="true">
          <rect x="12" y="20" width="164" height="66" rx="8" className="diag-box" />
          <text x="94" y="48" textAnchor="middle" className="diag-title">1. PDF Ingestion</text>
          <text x="94" y="68" textAnchor="middle" className="diag-sub">Text · Tables · Figures</text>

          <line x1="176" y1="53" x2="202" y2="53" className="diag-arrow" />
          <polygon points="200,48 209,53 200,58" className="diag-arrowhead" />

          <rect x="210" y="20" width="144" height="66" rx="8" className="diag-box" />
          <text x="282" y="48" textAnchor="middle" className="diag-title">2. Agentic RAG</text>
          <text x="282" y="68" textAnchor="middle" className="diag-sub">pgvector · Agno</text>

          <line x1="354" y1="53" x2="380" y2="53" className="diag-arrow" />
          <polygon points="378,48 387,53 378,58" className="diag-arrowhead" />

          <rect x="388" y="20" width="160" height="66" rx="8" className="diag-box" />
          <text x="468" y="48" textAnchor="middle" className="diag-title">3. Draft Answer</text>
          <text x="468" y="68" textAnchor="middle" className="diag-sub">+ Quoted Spans</text>

          <path d="M 468 86 L 468 118 L 280 118 L 280 134" className="diag-arrow" fill="none" />
          <polygon points="275,132 280,141 285,132" className="diag-arrowhead" />

          <rect x="130" y="142" width="300" height="54" rx="8" className="diag-box is-gate" />
          <text x="280" y="166" textAnchor="middle" className="diag-title is-accent">4. Exact-Match Quote Verifier</text>
          <text x="280" y="184" textAnchor="middle" className="diag-sub">Matches every quote against raw PDF</text>

          <path d="M 210 196 L 210 226 L 176 226" className="diag-arrow is-pass" fill="none" />
          <rect x="12" y="208" width="164" height="36" rx="6" className="diag-pill is-pass" />
          <text x="94" y="230" textAnchor="middle" className="diag-pill-text is-pass">✓ Verified + Cited</text>

          <path d="M 350 196 L 350 226 L 384 226" className="diag-arrow is-fail" fill="none" />
          <rect x="384" y="208" width="164" height="36" rx="6" className="diag-pill is-fail" />
          <text x="466" y="230" textAnchor="middle" className="diag-pill-text is-fail">✗ Flagged &amp; Retried</text>
        </svg>
      </a>
    </article>
  );
}

function DeepResearchCard() {
  return (
    <article className="project-row-card">
      <div className="project-row-card__copy">
        <span className="mono project-card__meta">Multi-agent pipeline · Agno · 20-query eval set</span>
        <h3>
          <a href={`${GITHUB}/deep-research-agent`}>Deep Research Agent: parallel web synthesis</a>
        </h3>
        <p className="muted">
          Instead of running one slow search loop, a planner splits a complex question into parallel sub-queries, spawns
          the right number of web-research agents, and merges their findings into a cited report—verified by a
          20-question routing benchmark.
        </p>
        <a className="btn k project-row-card__cta" href={`${GITHUB}/deep-research-agent`}>
          Explore the architecture on GitHub
          <ArrowUpRight size={15} strokeWidth={1.8} aria-hidden="true" />
        </a>
      </div>

      <a
        className="project-row-card__visual is-diagram"
        href={`${GITHUB}/deep-research-agent`}
        aria-label="Deep Research Agent multi-agent flow diagram — click to view repository on GitHub"
      >
        <svg className="docu-diagram" viewBox="0 0 560 264" role="img" aria-hidden="true">
          {/* Step 1: Query & Router */}
          <rect x="12" y="96" width="144" height="72" rx="8" className="diag-box is-gate" />
          <text x="84" y="124" textAnchor="middle" className="diag-title is-accent">1. Planner Agent</text>
          <text x="84" y="143" textAnchor="middle" className="diag-sub">Decomposes query</text>
          <text x="84" y="157" textAnchor="middle" className="diag-sub">&amp; picks agent count</text>

          {/* Fan-out connectors */}
          <path d="M 156 132 L 182 132 L 182 48 L 204 48" className="diag-arrow" fill="none" />
          <polygon points="202,43 211,48 202,53" className="diag-arrowhead" />

          <line x1="156" y1="132" x2="204" y2="132" className="diag-arrow" />
          <polygon points="202,127 211,132 202,137" className="diag-arrowhead" />

          <path d="M 156 132 L 182 132 L 182 216 L 204 216" className="diag-arrow" fill="none" />
          <polygon points="202,211 211,216 202,221" className="diag-arrowhead" />

          {/* Step 2: Parallel Search Agents */}
          <rect x="212" y="20" width="148" height="56" rx="8" className="diag-box" />
          <text x="286" y="44" textAnchor="middle" className="diag-title">Search Agent A</text>
          <text x="286" y="62" textAnchor="middle" className="diag-sub">Sub-topic 1 · Web</text>

          <rect x="212" y="104" width="148" height="56" rx="8" className="diag-box" />
          <text x="286" y="128" textAnchor="middle" className="diag-title">Search Agent B</text>
          <text x="286" y="146" textAnchor="middle" className="diag-sub">Sub-topic 2 · Web</text>

          <rect x="212" y="188" width="148" height="56" rx="8" className="diag-box" />
          <text x="286" y="212" textAnchor="middle" className="diag-title">Search Agent N</text>
          <text x="286" y="230" textAnchor="middle" className="diag-sub">Dynamic fan-out</text>

          {/* Fan-in connectors */}
          <path d="M 360 48 L 386 48 L 386 132 L 406 132" className="diag-arrow is-pass" fill="none" />
          <line x1="360" y1="132" x2="406" y2="132" className="diag-arrow is-pass" />
          <path d="M 360 216 L 386 216 L 386 132 L 406 132" className="diag-arrow is-pass" fill="none" />
          <polygon points="404,127 413,132 404,137" className="diag-arrowhead" />

          {/* Step 3: Synthesis + Eval */}
          <rect x="414" y="68" width="134" height="68" rx="8" className="diag-box" />
          <text x="481" y="96" textAnchor="middle" className="diag-title">3. Synthesizer</text>
          <text x="481" y="115" textAnchor="middle" className="diag-sub">Structured report</text>
          <text x="481" y="128" textAnchor="middle" className="diag-sub">+ source links</text>

          <line x1="481" y1="136" x2="481" y2="162" className="diag-arrow is-pass" />
          <polygon points="476,160 481,169 486,160" className="diag-arrowhead" />

          <rect x="414" y="170" width="134" height="44" rx="6" className="diag-pill is-pass" />
          <text x="481" y="196" textAnchor="middle" className="diag-pill-text is-pass">✓ 20-Query Eval</text>
        </svg>
      </a>
    </article>
  );
}

function Projects() {
  return (
    <section id="projects" className="section">
      <div className="section-head">
        <h2>Open source</h2>
        <p className="muted">Production-minded AI pipelines and native apps built in the open.</p>
      </div>

      <div className="project-rows">
        <DocuAssistCard />
        <DeepResearchCard />

        <article className="project-row-card">
          <div className="project-row-card__copy">
            <span className="mono project-card__meta">SwiftUI · macOS · 340+ commits · 22 releases</span>
            <h3>
              <a href={`${GITHUB}/pulse`}>Pulse: ultra-light native Mac system monitor</a>
            </h3>
            <p className="muted">
              A native macOS menu bar monitor for CPU, memory, disk, thermal, network, and battery—engineered to stay
              out of the way at ~0.1% CPU usage on Apple Silicon. In beta, shown with sample data.
            </p>
            <a className="btn k project-row-card__cta" href={`${GITHUB}/pulse`}>
              View Pulse on GitHub
              <ArrowUpRight size={15} strokeWidth={1.8} aria-hidden="true" />
            </a>
          </div>

          <a className="project-row-card__visual is-media" href={`${GITHUB}/pulse`} aria-label="Pulse macOS screenshots">
            <img
              src="/projects/pulse-cards.webp"
              width={2240}
              height={722}
              alt="Five Pulse cards: processor and graphics, memory, disk, heat and network"
              loading="lazy"
            />
          </a>
        </article>

        <article className="project-row-card">
          <div className="project-row-card__copy">
            <span className="mono project-card__meta">Kotlin · Android · LLM Knowledge Capture</span>
            <h3>
              <a href={`${GITHUB}/sparkbox`}>Sparkbox: capture links &amp; voice notes into recall cards</a>
            </h3>
            <p className="muted">
              An Android app that turns saved articles, files, and voice notes into linked Obsidian markdown notes, then
              generates active-recall quizzes so what you read actually sticks.
            </p>
            <a className="btn k project-row-card__cta" href={`${GITHUB}/sparkbox`}>
              View Sparkbox on GitHub
              <ArrowUpRight size={15} strokeWidth={1.8} aria-hidden="true" />
            </a>
          </div>

          <a
            className="project-row-card__visual is-phones"
            href={`${GITHUB}/sparkbox`}
            aria-label="Sparkbox Android app screenshots: Feed, Source note, and Spark recall card"
          >
            <img
              src="/projects/sparkbox-feed-dark.webp"
              width={454}
              height={1000}
              alt="Sparkbox feed showing saved articles and due recall cards"
              loading="lazy"
            />
            <img
              src="/projects/sparkbox-source-dark.webp"
              width={454}
              height={1000}
              alt="Sparkbox source note with a summary and key notes from a saved article"
              loading="lazy"
            />
            <img
              src="/projects/sparkbox-spark-dark.webp"
              width={454}
              height={1000}
              alt="Sparkbox recall card asking a question"
              loading="lazy"
            />
          </a>
        </article>
      </div>
    </section>
  );
}

/* ---------- Writing and contact ---------- */

function Essay({ href, title, children }: { href: string; title: string; children: ReactNode }) {
  return (
    <a className="essay-row" href={href}>
      <strong>{title}</strong>
      <span className="muted">{children}</span>
      <ArrowUpRight size={20} strokeWidth={1.8} aria-hidden="true" />
    </a>
  );
}

function Writing() {
  return (
    <section id="writing" className="section section--tight-top">
      <h2>Writing</h2>
      <p className="muted writing-lead">
        When an agent fails, I look at what surrounds the model before I change the model.
      </p>
      <div className="essay-list">
        <Essay
          title="The Harness Is the Product"
          href="https://venkateshdas.github.io/BeCurious/Technology/The-Harness-Is-the-Product"
        >
          Why a bigger model rarely fixes an agent, and what does.
        </Essay>
        <Essay
          title="The Anatomy of a Good Question"
          href="https://venkateshdas.github.io/BeCurious/Writing--and--Thinking/The-Anatomy-of-a-Good-Question"
        >
          Five steps from a vague curiosity to a question worth answering.
        </Essay>
      </div>
    </section>
  );
}

function Contact() {
  const [label, setLabel] = useState('Copy email');
  const mail = useRef<HTMLAnchorElement>(null);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setLabel('Copied');
    } catch {
      window.getSelection()?.selectAllChildren(mail.current!);
      setLabel('Address selected');
    }
    window.setTimeout(() => setLabel('Copy email'), 3000);
  };

  return (
    <section id="contact" className="section section--band section--contact">
      <div className="contact-body">
        <h2>What are you trying to make work?</h2>
        <p>
          I’m open to advisory work, architecture reviews, and selected AI engineering projects. A few lines about the
          problem is enough.
        </p>
        <a ref={mail} className="contact-mail" href={`mailto:${profile.email}`}>
          {profile.email}
        </a>
        <div className="actions">
          <button type="button" className="btn btn--on-band-primary" aria-live="polite" onClick={copy}>
            {label}
          </button>
          <a className="btn btn--on-band" href={profile.links.linkedin}>
            LinkedIn
          </a>
          <a className="btn btn--on-band" href={GITHUB}>
            GitHub
          </a>
          <a className="btn btn--on-band" href="#resume">
            Resume
          </a>
        </div>
      </div>

      <footer className="site-footer">
        <span>Berlin, Germany</span>
        <span className="mono">{profile.languages.map((l) => `${l.name} (${l.level})`).join(' · ')}</span>
      </footer>
    </section>
  );
}
