import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from 'react';
import {
  ArrowDownRight,
  ArrowUpRight,
  BookOpen,
  Bot,
  Cloud,
  Compass,
  Database,
  FileScan,
  FlaskConical,
  GitPullRequest,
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
  ['offerings', 'Offerings'],
  ['outcomes', 'Outcomes'],
  ['capabilities', 'Capabilities'],
  ['research', 'Research'],
  ['projects', 'Open source'],
] as const;

export function Portfolio() {
  const [active, setActive] = useState('');
  const [outcomeTab, setOutcomeTab] = useState(0);

  useEffect(() => {
    const spy = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-35% 0px -55% 0px' },
    );
    document.querySelectorAll('.site main > section[id]').forEach((s) => spy.observe(s));
    return () => spy.disconnect();
  }, []);

  const jumpToOutcome = (index: number) => {
    setOutcomeTab(index);
    document.getElementById('outcomes')?.scrollIntoView({ behavior: 'smooth' });
  };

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
          </div>
          <a className="topnav__resume" href="#resume">
            Resume
          </a>
        </div>
      </nav>
      <main>
        <Hero />
        <Offerings onSelectOutcome={jumpToOutcome} />
        <Outcomes activeTab={outcomeTab} onTabChange={setOutcomeTab} />
        <Capabilities onSelectOutcome={jumpToOutcome} />
        <Research />
        <Projects />
        <People />
        <Career />
        <Contact />
      </main>
    </div>
  );
}

/* ---------- Hero: Thesis + Editorial Portrait ---------- */

function Hero() {
  return (
    <section className="hero">
      <div className="hero__copy">
        <h1>Enterprise AI, shipped from problem to production.</h1>
        <p className="lead">
          I’m Venkatesh Murugadas, a Forward Deployed AI Engineer in Berlin. I sit directly with finance, operations,
          and engineering teams to scope, build, and harden production AI agents—currently at Hypatos, previously
          Founding Data Scientist at Twain.
        </p>
        <div className="actions">
          <a className="btn k" href="#offerings">
            What I deliver
          </a>
          <a className="btn" href="#contact">
            Work with me
          </a>
        </div>
        <p className="hero__links">
          <a href="#outcomes">Production outcomes</a>
          <a href={GITHUB}>GitHub</a>
          <a href={profile.links.linkedin}>LinkedIn</a>
          <a href="#resume">Resume (PDF)</a>
        </p>
      </div>

      <figure className="hero__portrait">
        <picture>
          <source srcSet={profile.portrait.webp} type="image/webp" />
          <img src={profile.portrait.jpg} alt={profile.portrait.alt} width={290} height={290} />
        </picture>
        <figcaption className="hero__caption">
          <strong>{profile.name}</strong>
          <span>Forward Deployed &amp; Platform AI · Hypatos, Berlin</span>
        </figcaption>
      </figure>
    </section>
  );
}

/* ---------- Offerings: What you get + 4-step FDE operating loop ---------- */

type OfferingId = 'workflows' | 'economics' | 'connectors' | 'evals';

const OFFERINGS: Array<{
  id: OfferingId;
  title: string;
  problem: string;
  deliverable: string;
  precedentLabel: string;
  targetOutcome: number;
}> = [
  {
    id: 'workflows',
    title: '0 → Production AI Workflows',
    problem:
      'An operations team is buried in manual checks and a generic AI demo is not reliable enough to put in front of customers.',
    deliverable:
      'An end-to-end production agent workflow combining deterministic validation rules with human-in-the-loop review for ambiguous cases.',
    precedentLabel: 'See Hypatos Validate',
    targetOutcome: 1,
  },
  {
    id: 'economics',
    title: 'LLM Cost, Latency & Reliability Engineering',
    problem:
      'Inference bills are eroding margins, OCR or NLP pipelines are too slow, or multi-step agents break silently in production.',
    deliverable:
      'Benchmarked model migrations, automated hallucination verification and retry loops, or ONNX and quantized CPU inference pipelines.',
    precedentLabel: 'See Document OCR & Insaas.ai',
    targetOutcome: 0,
  },
  {
    id: 'connectors',
    title: 'Enterprise Agent Platforms & Secure Connectors',
    problem:
      'Agents need to read and act inside customer ERPs or back-office tools without risking cross-tenant data leakage.',
    deliverable:
      'Production MCP connector architecture, OAuth 2.1 authentication, and strict multi-tenant isolation hardened for regulated European finance.',
    precedentLabel: 'See Composer Connectors',
    targetOutcome: 2,
  },
  {
    id: 'evals',
    title: 'Adversarial Evals & Architecture Reviews',
    problem:
      'Models pass happy-path demos or public benchmarks but fail on real customer wording, edge cases, or source citations.',
    deliverable:
      'Automated evaluation harnesses, failure-case replay suites, citation-verification gates, and a concrete engineering roadmap before scaling spend.',
    precedentLabel: 'See Agent Optimization & Research',
    targetOutcome: 3,
  },
];

function OfferingVisual({ id }: { id: OfferingId }) {
  if (id === 'workflows') {
    return (
      <svg
        className="offering-svg"
        viewBox="0 0 360 92"
        role="img"
        aria-label="Manual ops input routed through agent and deterministic rules to auto-handled or human review"
      >
        <rect x="6" y="24" width="84" height="44" rx="6" className="diag-box is-muted" />
        <text x="48" y="50" textAnchor="middle" className="diag-title">Manual Ops</text>

        <line x1="90" y1="46" x2="108" y2="46" className="diag-arrow" />
        <polygon points="106,42 114,46 106,50" className="diag-arrowhead" />

        <rect x="115" y="20" width="108" height="52" rx="6" className="diag-box is-gate" />
        <text x="169" y="43" textAnchor="middle" className="diag-title is-accent">Agent + Rules</text>
        <text x="169" y="58" textAnchor="middle" className="diag-sub">Deterministic</text>

        <path d="M 223 36 L 234 36 L 234 26 L 240 26" className="diag-arrow is-pass" />
        <polygon points="238,22 246,26 238,30" className="diag-arrowhead is-pass" />
        <rect x="247" y="10" width="107" height="32" rx="5" className="diag-pill is-pass" />
        <text x="300.5" y="30" textAnchor="middle" className="diag-pill-text is-pass">Auto-handled</text>

        <path d="M 223 56 L 234 56 L 234 66 L 240 66" className="diag-arrow is-fail" />
        <polygon points="238,62 246,66 238,70" className="diag-arrowhead is-fail" />
        <rect x="247" y="50" width="107" height="32" rx="5" className="diag-pill is-fail" />
        <text x="300.5" y="70" textAnchor="middle" className="diag-pill-text is-fail">Human review</text>
      </svg>
    );
  }

  if (id === 'economics') {
    return (
      <svg
        className="offering-svg"
        viewBox="0 0 360 92"
        role="img"
        aria-label="Baseline high-cost slow pipeline compared to a smaller optimized bar paired with verified fast output"
      >
        <text x="6" y="30" className="diag-sub">Baseline</text>
        <rect x="78" y="13" width="274" height="26" rx="5" className="diag-box is-muted" />
        <text x="215" y="30" textAnchor="middle" className="diag-sub">High inference cost · slow latency</text>

        <text x="6" y="68" className="diag-pill-text is-pass">Optimized</text>
        <rect x="78" y="51" width="76" height="26" rx="5" className="diag-pill is-pass" />
        <text x="116" y="68" textAnchor="middle" className="diag-pill-text is-pass">Lean</text>

        <line x1="154" y1="64" x2="178" y2="64" className="diag-arrow is-pass" />
        <polygon points="176,60 184,64 176,68" className="diag-arrowhead is-pass" />

        <rect x="185" y="51" width="167" height="26" rx="5" className="diag-box is-gate" />
        <text x="268.5" y="68" textAnchor="middle" className="diag-title is-accent">Verified &amp; Fast</text>
      </svg>
    );
  }

  if (id === 'connectors') {
    return (
      <svg
        className="offering-svg"
        viewBox="0 0 360 92"
        role="img"
        aria-label="AI agent connecting through a tenant-isolated MCP and OAuth 2.1 boundary to ERP, AP/AR, and APIs"
      >
        <rect x="6" y="24" width="76" height="44" rx="6" className="diag-box" />
        <text x="44" y="50" textAnchor="middle" className="diag-title">AI Agent</text>

        <line x1="82" y1="46" x2="108" y2="46" className="diag-arrow is-pass" />
        <polygon points="106,42 114,46 106,50" className="diag-arrowhead is-pass" />

        <rect x="102" y="8" width="142" height="76" rx="8" className="diag-boundary" />
        <rect x="115" y="24" width="116" height="44" rx="6" className="diag-box is-gate" />
        <text x="173" y="43" textAnchor="middle" className="diag-title is-accent">MCP · OAuth 2.1</text>
        <text x="173" y="58" textAnchor="middle" className="diag-sub">Tenant isolated</text>

        <line x1="231" y1="46" x2="256" y2="46" className="diag-arrow is-pass" />
        <polygon points="254,42 262,46 254,50" className="diag-arrowhead is-pass" />

        <rect x="264" y="10" width="90" height="20" rx="4" className="diag-box" />
        <text x="309" y="24" textAnchor="middle" className="diag-sub">ERP</text>

        <rect x="264" y="36" width="90" height="20" rx="4" className="diag-box" />
        <text x="309" y="50" textAnchor="middle" className="diag-sub">AP / AR</text>

        <rect x="264" y="62" width="90" height="20" rx="4" className="diag-box" />
        <text x="309" y="76" textAnchor="middle" className="diag-sub">APIs</text>
      </svg>
    );
  }

  return (
    <svg
      className="offering-svg"
      viewBox="0 0 360 92"
      role="img"
      aria-label="Edge cases, wording flips, and citations tested through an Eval Gate yielding Pass Ship or Fail Catch"
    >
      <rect x="6" y="10" width="98" height="20" rx="4" className="diag-box is-muted" />
      <text x="55" y="24" textAnchor="middle" className="diag-sub">Edge cases</text>

      <rect x="6" y="36" width="98" height="20" rx="4" className="diag-box is-muted" />
      <text x="55" y="50" textAnchor="middle" className="diag-sub">Wording flips</text>

      <rect x="6" y="62" width="98" height="20" rx="4" className="diag-box is-muted" />
      <text x="55" y="76" textAnchor="middle" className="diag-sub">Citations</text>

      <path d="M 104 20 L 114 20 L 114 46 L 122 46" className="diag-arrow" />
      <line x1="104" y1="46" x2="122" y2="46" className="diag-arrow" />
      <path d="M 104 72 L 114 72 L 114 46 L 122 46" className="diag-arrow" />
      <polygon points="120,42 128,46 120,50" className="diag-arrowhead" />

      <rect x="129" y="20" width="92" height="52" rx="6" className="diag-box is-gate" />
      <text x="175" y="44" textAnchor="middle" className="diag-title is-accent">Eval Gate</text>
      <text x="175" y="59" textAnchor="middle" className="diag-sub">Adversarial</text>

      <path d="M 221 36 L 232 36 L 232 26 L 238 26" className="diag-arrow is-pass" />
      <polygon points="236,22 244,26 236,30" className="diag-arrowhead is-pass" />
      <rect x="245" y="10" width="109" height="32" rx="5" className="diag-pill is-pass" />
      <text x="299.5" y="30" textAnchor="middle" className="diag-pill-text is-pass">PASS · Ship</text>

      <path d="M 221 56 L 232 56 L 232 66 L 238 66" className="diag-arrow is-fail" />
      <polygon points="236,62 244,66 236,70" className="diag-arrowhead is-fail" />
      <rect x="245" y="50" width="109" height="32" rx="5" className="diag-pill is-fail" />
      <text x="299.5" y="70" textAnchor="middle" className="diag-pill-text is-fail">FAIL · Catch</text>
    </svg>
  );
}

const OPERATING_LOOP = [
  {
    num: '01',
    icon: Compass,
    title: 'Embedded Discovery',
    desc: 'Shadow finance or ops users, map failure modes, and lock baseline unit economics before coding.',
  },
  {
    num: '02',
    icon: FlaskConical,
    title: 'Eval-First Benchmarking',
    desc: 'Build failure and adversarial test sets to compare models, prompts, and cost ceilings objectively.',
  },
  {
    num: '03',
    icon: ShieldCheck,
    title: 'Guardrailed Cutover',
    desc: 'Ship with deterministic checks, hallucination retries, human-review routing, and tenant isolation.',
  },
  {
    num: '04',
    icon: GitPullRequest,
    title: 'Measurable Handoff',
    desc: 'Leave automated eval gates, CI/CD, and MLOps workflows your engineering team owns independently.',
  },
];

function Offerings({ onSelectOutcome }: { onSelectOutcome: (index: number) => void }) {
  return (
    <section id="offerings" className="section section--soft">
      <div className="section-head">
        <h2>What you get when you work with me</h2>
        <p className="muted">
          Embedded with domain teams, accountable for unit economics, and focused on shipping systems your engineers can
          run after handoff.
        </p>
      </div>

      <div className="offerings-grid">
        {OFFERINGS.map((item) => (
          <article key={item.id} className="offering-cell">
            <h3>{item.title}</h3>
            <div className="offering-visual">
              <OfferingVisual id={item.id} />
            </div>
            <dl className="offering-dl">
              <div>
                <dt>Problem handed to me</dt>
                <dd>{item.problem}</dd>
              </div>
              <div>
                <dt>Deliverable shipped</dt>
                <dd className="is-strong">{item.deliverable}</dd>
              </div>
            </dl>
            <div className="offering-precedent">
              <button
                type="button"
                className="offering-precedent__link"
                onClick={() => onSelectOutcome(item.targetOutcome)}
              >
                <span>{item.precedentLabel}</span>
                <ArrowDownRight size={14} strokeWidth={1.8} aria-hidden="true" />
              </button>
            </div>
          </article>
        ))}
      </div>

      <div className="operating-loop">
        <h3 className="group-heading">How I operate as an FDE</h3>
        <ol className="loop-steps">
          {OPERATING_LOOP.map((step, i) => {
            const StepIcon = step.icon;
            return (
              <li key={step.num} className="loop-step">
                <div className="loop-step__rail" aria-hidden="true">
                  <span className="loop-step__num mono">
                    <StepIcon size={13} strokeWidth={1.8} />
                    <span>{step.num}</span>
                  </span>
                  {i < OPERATING_LOOP.length - 1 && <span className="loop-step__line" />}
                </div>
                <h4>{step.title}</h4>
                <p className="muted">{step.desc}</p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

/* ---------- Outcomes: Interactive 4-System Hypatos Workbench + Before Hypatos ---------- */

const HYPATOS_SYSTEMS = [
  {
    id: 'ocr',
    tabKpi: '−98%',
    tabSub: 'OCR cost · accuracy held',
    tabName: 'Document OCR',
    title: 'Document OCR cost cut 98% with accuracy held',
    metrics: 'Hypatos · Document AI · Google OCR → LLM extraction',
    summary:
      'Benchmarked legacy Google OCR against multimodal language models on enterprise finance documents, then led the production migration to LLM-based extraction. Automated verification checks catch invented text and trigger retries before data enters accounting systems.',
    guardrail: 'Automated hallucination checks & retry loop before downstream accounting.',
    scope: 'Benchmarking, extraction prompts, verifier logic, and production cutover.',
  },
  {
    id: 'validate',
    tabKpi: '<8 wks',
    tabSub: '50k+ records · −80% review',
    tabName: 'Hypatos Validate',
    title: 'Zero to production in under 8 weeks on 50,000+ records',
    metrics: 'Hypatos Validate · −80% manual review · Supplier verification',
    summary:
      'Worked directly with enterprise finance teams to ship automated vendor verification from initial scoping to production in under 8 weeks. Checks VAT/tax IDs, IBAN bank details, web search signals, and duplicates—routing only ambiguous records to human reviewers.',
    guardrail: 'Deterministic check pipeline routing ambiguous records to human review.',
    scope: 'Customer discovery, verification workflow, review routing, and production launch.',
  },
  {
    id: 'connectors',
    tabKpi: '5×',
    tabSub: 'faster setup · OAuth 2.1',
    tabName: 'Composer Connectors',
    title: 'Integration onboarding made 5× faster for regulated finance',
    metrics: 'Hypatos Composer · MCP integrations · Tenant isolation',
    summary:
      'Built the Connectors layer and MCP integrations for Composer so AI agents can read and act directly inside enterprise ERPs and back-office systems. Hardened for regulated European finance with OAuth 2.1 authentication and strict tenant-level isolation.',
    guardrail: 'OAuth 2.1 scoped auth and strict cross-tenant isolation boundary.',
    scope: 'Connector contracts, MCP gateway integration, auth hardening, and onboarding speed.',
  },
  {
    id: 'optimization',
    tabKpi: '−40%',
    tabSub: 'LLM spend · >92% completion',
    tabName: 'Agent Optimization',
    title: 'LLM inference spend cut 40% while completion passed 92%',
    metrics: 'Hypatos Composer · Agent Optimization Framework',
    summary:
      'Wrote Composer’s automated testing and tuning framework for multi-step agents. Replays real production failure cases across prompts, models, and tool calls so agents complete complex finance workflows reliably instead of failing silently.',
    guardrail: 'Failure-case replay suite gating releases on completion and spend.',
    scope: 'Evaluation harness, trace replay loop, model/prompt tuning, and release gates.',
  },
] as const;

function HypatosDiagram({ id }: { id: (typeof HYPATOS_SYSTEMS)[number]['id'] }) {
  if (id === 'ocr') {
    return (
      <svg
        className="arch-diagram"
        viewBox="0 0 500 240"
        role="img"
        aria-label="Document OCR architecture: Google OCR baseline migrated to LLM OCR with 98% lower cost, feeding a hallucination verifier with pass to accounting ERP and fail retry loop"
      >
        {/* Top cost comparison */}
        <rect x="12" y="12" width="190" height="44" rx="7" className="diag-box is-muted" />
        <text x="107" y="31" textAnchor="middle" className="diag-title">Google OCR</text>
        <text x="107" y="47" textAnchor="middle" className="diag-sub">100% baseline cost</text>

        <line x1="202" y1="34" x2="286" y2="34" className="diag-arrow is-pass" />
        <polygon points="284,29 294,34 284,39" className="diag-arrowhead is-pass" />
        <text x="248" y="25" textAnchor="middle" className="diag-pill-text is-pass">−98% cost</text>

        <rect x="296" y="12" width="192" height="44" rx="7" className="diag-box is-gate" />
        <text x="392" y="31" textAnchor="middle" className="diag-title is-accent">LLM OCR</text>
        <text x="392" y="47" textAnchor="middle" className="diag-sub">2% cost · accuracy held</text>

        <line x1="12" y1="70" x2="488" y2="70" className="diag-divider" />

        {/* Verification & retry loop — clean zero-crossing topology */}
        <rect x="12" y="88" width="120" height="56" rx="7" className="diag-box" />
        <text x="72" y="113" textAnchor="middle" className="diag-title">Finance Docs</text>
        <text x="72" y="130" textAnchor="middle" className="diag-sub">Invoices · PDFs</text>

        <line x1="132" y1="116" x2="156" y2="116" className="diag-arrow" />
        <polygon points="154,111 163,116 154,121" className="diag-arrowhead" />

        <rect x="164" y="88" width="146" height="56" rx="7" className="diag-box is-gate" />
        <text x="237" y="113" textAnchor="middle" className="diag-title is-accent">LLM Extraction</text>
        <text x="237" y="130" textAnchor="middle" className="diag-sub">Structured fields</text>

        <line x1="310" y1="116" x2="334" y2="116" className="diag-arrow" />
        <polygon points="332,111 341,116 332,121" className="diag-arrowhead" />

        <rect x="342" y="88" width="146" height="56" rx="7" className="diag-box" />
        <text x="415" y="113" textAnchor="middle" className="diag-title">Verifier Check</text>
        <text x="415" y="130" textAnchor="middle" className="diag-sub">Invented text</text>

        {/* Pass branch straight down */}
        <line x1="415" y1="144" x2="415" y2="176" className="diag-arrow is-pass" />
        <polygon points="410,174 415,183 420,174" className="diag-arrowhead is-pass" />
        <rect x="342" y="184" width="146" height="40" rx="6" className="diag-pill is-pass" />
        <text x="415" y="208" textAnchor="middle" className="diag-pill-text is-pass">PASS · ERP Output</text>

        {/* Fail branch left -> straight up retry loop */}
        <path d="M 374 144 L 374 164 L 270 164 L 270 176" className="diag-arrow is-fail" />
        <polygon points="265,174 270,183 275,174" className="diag-arrowhead is-fail" />
        <rect x="164" y="184" width="146" height="40" rx="6" className="diag-pill is-fail" />
        <text x="237" y="208" textAnchor="middle" className="diag-pill-text is-fail">FAIL · Retry LLM</text>

        <line x1="208" y1="184" x2="208" y2="152" className="diag-arrow is-fail is-loop" />
        <polygon points="203,154 208,145 213,154" className="diag-arrowhead is-fail" />
      </svg>
    );
  }

  if (id === 'validate') {
    const checks = [
      { y: 14, label: 'VAT / Tax IDs' },
      { y: 68, label: 'IBAN / Bank' },
      { y: 122, label: 'Web Search' },
      { y: 176, label: 'Duplicates' },
    ];
    return (
      <svg
        className="arch-diagram"
        viewBox="0 0 500 240"
        role="img"
        aria-label="Hypatos Validate architecture: 50,000+ supplier records checked across VAT, IBAN, web search, and duplicates, entering a Review Gate splitting into Auto-verified and Human review"
      >
        <rect x="10" y="84" width="106" height="72" rx="7" className="diag-box" />
        <text x="63" y="114" textAnchor="middle" className="diag-title">Suppliers</text>
        <text x="63" y="132" textAnchor="middle" className="diag-sub">50k+ records</text>

        {checks.map((c) => {
          const mid = c.y + 21;
          return (
            <g key={c.label}>
              <path d={`M 116 120 L 130 120 L 130 ${mid} L 140 ${mid}`} className="diag-arrow" />
              <rect x="142" y={c.y} width="122" height="42" rx="6" className="diag-box" />
              <text x="203" y={mid + 4} textAnchor="middle" className="diag-title is-sm">{c.label}</text>
              <path d={`M 264 ${mid} L 274 ${mid} L 274 120 L 284 120`} className="diag-arrow" />
            </g>
          );
        })}

        <polygon points="282,115 291,120 282,125" className="diag-arrowhead" />

        <rect x="292" y="80" width="84" height="80" rx="7" className="diag-box is-gate" />
        <text x="334" y="115" textAnchor="middle" className="diag-title is-accent">Review</text>
        <text x="334" y="133" textAnchor="middle" className="diag-title is-accent">Gate</text>

        <path d="M 376 106 L 390 106 L 390 76 L 398 76" className="diag-arrow is-pass" />
        <polygon points="396,71 405,76 396,81" className="diag-arrowhead is-pass" />
        <rect x="406" y="46" width="86" height="60" rx="6" className="diag-pill is-pass" />
        <text x="449" y="72" textAnchor="middle" className="diag-pill-text is-pass">Auto-</text>
        <text x="449" y="86" textAnchor="middle" className="diag-pill-text is-pass">verified</text>
        <text x="449" y="100" textAnchor="middle" className="diag-sub">−80% manual</text>

        <path d="M 376 134 L 390 134 L 390 164 L 398 164" className="diag-arrow is-fail" />
        <polygon points="396,159 405,164 396,169" className="diag-arrowhead is-fail" />
        <rect x="406" y="134" width="86" height="60" rx="6" className="diag-pill is-fail" />
        <text x="449" y="160" textAnchor="middle" className="diag-pill-text is-fail">Human</text>
        <text x="449" y="174" textAnchor="middle" className="diag-pill-text is-fail">review</text>
        <text x="449" y="188" textAnchor="middle" className="diag-sub">Ambiguous</text>
      </svg>
    );
  }

  if (id === 'connectors') {
    return (
      <svg
        className="arch-diagram"
        viewBox="0 0 500 240"
        role="img"
        aria-label="Composer Connectors architecture: Composer Agent connects through an EU Finance tenant isolation boundary with MCP Gateway and OAuth 2.1 to Enterprise ERPs and back-office APIs"
      >
        <rect x="10" y="80" width="96" height="80" rx="7" className="diag-box" />
        <text x="58" y="114" textAnchor="middle" className="diag-title">Composer</text>
        <text x="58" y="132" textAnchor="middle" className="diag-sub">AI Agent</text>

        <line x1="106" y1="120" x2="136" y2="120" className="diag-arrow is-pass" />
        <polygon points="134,115 143,120 134,125" className="diag-arrowhead is-pass" />

        {/* Tenant isolation perimeter */}
        <rect x="128" y="18" width="234" height="204" rx="10" className="diag-boundary" />
        <text x="245" y="38" textAnchor="middle" className="diag-pill-text is-pass">
          Tenant Isolation · EU Finance
        </text>

        <rect x="144" y="80" width="92" height="80" rx="7" className="diag-box is-gate" />
        <text x="190" y="114" textAnchor="middle" className="diag-title is-accent">MCP</text>
        <text x="190" y="132" textAnchor="middle" className="diag-sub">Gateway</text>

        <line x1="236" y1="120" x2="250" y2="120" className="diag-arrow is-pass" />
        <polygon points="248,115 256,120 248,125" className="diag-arrowhead is-pass" />

        <rect x="256" y="80" width="92" height="80" rx="7" className="diag-box is-gate" />
        <text x="302" y="114" textAnchor="middle" className="diag-title is-accent">OAuth 2.1</text>
        <text x="302" y="132" textAnchor="middle" className="diag-sub">Scoped auth</text>

        <rect x="144" y="176" width="204" height="32" rx="6" className="diag-pill is-pass" />
        <text x="246" y="196" textAnchor="middle" className="diag-pill-text is-pass">
          Strict Tenant Guardrails
        </text>

        <line x1="348" y1="120" x2="378" y2="120" className="diag-arrow is-pass" />
        <polygon points="376,115 385,120 376,125" className="diag-arrowhead is-pass" />

        <rect x="386" y="34" width="104" height="48" rx="7" className="diag-box" />
        <text x="438" y="57" textAnchor="middle" className="diag-title is-sm">Enterprise ERPs</text>
        <text x="438" y="72" textAnchor="middle" className="diag-sub">Read &amp; write</text>

        <rect x="386" y="96" width="104" height="48" rx="7" className="diag-box" />
        <text x="438" y="119" textAnchor="middle" className="diag-title is-sm">AP / AR Tools</text>
        <text x="438" y="134" textAnchor="middle" className="diag-sub">Finance suites</text>

        <rect x="386" y="158" width="104" height="48" rx="7" className="diag-box" />
        <text x="438" y="181" textAnchor="middle" className="diag-title is-sm">Back Office</text>
        <text x="438" y="196" textAnchor="middle" className="diag-sub">5× faster setup</text>
      </svg>
    );
  }

  return (
    <svg
      className="arch-diagram"
      viewBox="0 0 500 240"
      role="img"
      aria-label="Agent Optimization Framework: Production telemetry feeds failure replay into a tuning loop and eval gate, releasing runs over 92% completion at 40% lower spend or looping back on failure"
    >
      {/* Top row */}
      <rect x="12" y="24" width="136" height="62" rx="7" className="diag-box" />
      <text x="80" y="51" textAnchor="middle" className="diag-title">Failure Replay</text>
      <text x="80" y="68" textAnchor="middle" className="diag-sub">Real prod traces</text>

      <line x1="148" y1="55" x2="170" y2="55" className="diag-arrow" />
      <polygon points="168,50 177,55 168,60" className="diag-arrowhead" />

      <rect x="178" y="24" width="154" height="62" rx="7" className="diag-box is-gate" />
      <text x="255" y="51" textAnchor="middle" className="diag-title is-accent">Tuning Loop</text>
      <text x="255" y="68" textAnchor="middle" className="diag-sub">Prompts · Models · Tools</text>

      <line x1="332" y1="55" x2="354" y2="55" className="diag-arrow" />
      <polygon points="352,50 361,55 352,60" className="diag-arrowhead" />

      <rect x="362" y="24" width="126" height="62" rx="7" className="diag-box is-gate" />
      <text x="425" y="51" textAnchor="middle" className="diag-title is-accent">Eval Gate</text>
      <text x="425" y="68" textAnchor="middle" className="diag-sub">Quality &amp; cost</text>

      {/* Bottom row */}
      <rect x="12" y="152" width="136" height="62" rx="7" className="diag-box is-muted" />
      <text x="80" y="179" textAnchor="middle" className="diag-title">Prod Telemetry</text>
      <text x="80" y="196" textAnchor="middle" className="diag-sub">Spend · Failures</text>

      <line x1="80" y1="152" x2="80" y2="95" className="diag-arrow" />
      <polygon points="75,97 80,88 85,97" className="diag-arrowhead" />

      <rect x="174" y="152" width="146" height="62" rx="6" className="diag-pill is-fail" />
      <text x="247" y="179" textAnchor="middle" className="diag-pill-text is-fail">FAIL · Iterate</text>
      <text x="247" y="196" textAnchor="middle" className="diag-sub">Regression blocked</text>

      <rect x="342" y="152" width="146" height="62" rx="6" className="diag-pill is-pass" />
      <text x="415" y="179" textAnchor="middle" className="diag-pill-text is-pass">PASS · Release</text>
      <text x="415" y="196" textAnchor="middle" className="diag-sub">&gt;92% · −40% spend</text>

      {/* Pass route */}
      <line x1="425" y1="86" x2="425" y2="144" className="diag-arrow is-pass" />
      <polygon points="420,142 425,151 430,142" className="diag-arrowhead is-pass" />

      {/* Fail route + feedback loop */}
      <path d="M 392 86 L 392 118 L 280 118 L 280 144" className="diag-arrow is-fail" />
      <polygon points="275,142 280,151 285,142" className="diag-arrowhead is-fail" />

      <path d="M 224 152 L 224 94" className="diag-arrow is-fail is-loop" />
      <polygon points="219,96 224,87 229,96" className="diag-arrowhead is-fail" />
    </svg>
  );
}

function Outcomes({ activeTab, onTabChange }: { activeTab: number; onTabChange: (index: number) => void }) {
  const sys = HYPATOS_SYSTEMS[activeTab];

  const onTabKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const last = HYPATOS_SYSTEMS.length - 1;
    let next = activeTab;
    if (e.key === 'ArrowRight') next = activeTab === last ? 0 : activeTab + 1;
    else if (e.key === 'ArrowLeft') next = activeTab === 0 ? last : activeTab - 1;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = last;
    else return;
    e.preventDefault();
    onTabChange(next);
    document.getElementById(`outcome-tab-${HYPATOS_SYSTEMS[next].id}`)?.focus();
  };

  return (
    <section id="outcomes" className="section">
      <div className="section-head">
        <h2>Production track record</h2>
        <p className="muted">
          Enterprise systems shipped at Hypatos—select any system to inspect its production architecture and guardrails.
        </p>
      </div>

      <div className="workbench">
        <div
          className="workbench__tabs"
          role="tablist"
          aria-label="Hypatos production systems"
          onKeyDown={onTabKeyDown}
        >
          {HYPATOS_SYSTEMS.map((item, idx) => {
            const selected = idx === activeTab;
            return (
              <button
                key={item.id}
                id={`outcome-tab-${item.id}`}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls={`outcome-panel-${item.id}`}
                tabIndex={selected ? 0 : -1}
                className={selected ? 'workbench__tab is-active' : 'workbench__tab'}
                onClick={() => onTabChange(idx)}
              >
                <span className="workbench__kpi mono">{item.tabKpi}</span>
                <span className="workbench__sub mono">{item.tabSub}</span>
                <span className="workbench__name">{item.tabName}</span>
              </button>
            );
          })}
        </div>

        <div
          id={`outcome-panel-${sys.id}`}
          className="workbench__stage"
          role="tabpanel"
          aria-labelledby={`outcome-tab-${sys.id}`}
        >
          <div className="workbench__copy">
            <h3>{sys.title}</h3>
            <p className="workbench__metrics mono">{sys.metrics}</p>
            <p className="muted">{sys.summary}</p>
            <dl className="workbench__specs">
              <div>
                <dt>Guardrail</dt>
                <dd>{sys.guardrail}</dd>
              </div>
              <div>
                <dt>Scope</dt>
                <dd>{sys.scope}</dd>
              </div>
            </dl>
          </div>

          <div className="workbench__visual">
            <HypatosDiagram id={sys.id} />
          </div>
        </div>
      </div>

      <h3 className="group-heading">Before Hypatos</h3>
      <div className="outcomes-pair">
        <article className="outcome-card">
          <h3>Twain — &gt;95% user acceptance on AI outreach</h3>
          <p className="outcome-card__meta mono">
            Founding Data Scientist (first employee) · Berlin · 2021–2023
          </p>
          <p className="muted">
            Built and deployed pattern detection and LLM pipelines (GPT-4, BART) on Azure for real-time B2B email
            drafting and rewrites. Constructed proprietary training datasets in AzureML and Azure Data Lake, and owned
            automated testing and MLOps releases.
          </p>
        </article>

        <article className="outcome-card">
          <h3>Insaas.ai — −85% CPU latency on production Transformers</h3>
          <p className="outcome-card__meta mono">
            Data Scientist · Munich · 2021 · −96% analysis time · 2× annotation
          </p>
          <p className="muted">
            Compressed production NLP models with quantization and ONNX Runtime for a 6.5× CPU speedup without GPU
            costs. Cut end-to-end aspect-based sentiment analysis time by 96% and doubled annotation efficiency via an
            internal unsupervised customer-segmentation tool.
          </p>
        </article>
      </div>
    </section>
  );
}

/* ---------- Capabilities: 3 ruled editorial rows aligned 1:1 with profile.skills ---------- */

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
  if (name === 'Azure / AzureML') {
    return (
      <svg className="chip-icon" viewBox="0 0 24 24" aria-hidden="true">
        <path
          d="M13.05 4.24 6.56 18.05a.5.5 0 0 0 .45.71h4.18a.5.5 0 0 0 .45-.28l2.58-5.4 3.41 5.68H8.8l-.84 1.76h12.02a.5.5 0 0 0 .43-.75L13.94 4.24a.5.5 0 0 0-.89 0z"
          fill="currentColor"
        />
      </svg>
    );
  }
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

const CAPABILITY_ROWS: Array<{
  title: string;
  judgment: string;
  anchors: Array<{ label: string; outcomeTab?: number; href?: string }>;
  items: string[];
}> = [
  {
    title: 'Agentic AI, RAG & Evaluation',
    judgment:
      'Treat prompts as untrusted code—pair LLM extraction and agent reasoning with deterministic verification gates and adversarial test suites.',
    anchors: [
      { label: 'Hypatos OCR', outcomeTab: 0 },
      { label: 'Agent Optimization', outcomeTab: 3 },
      { label: 'DocuAssist', href: '#projects' },
      { label: 'COLIEE Thesis', href: '#research' },
    ],
    items: profile.skills[0].items,
  },
  {
    title: 'Enterprise Platform & Connectors',
    judgment:
      'Production agents live inside customer ERPs and databases—design typed schemas, durable execution, and strict OAuth 2.1 tenant isolation from day one.',
    anchors: [
      { label: 'Hypatos Validate', outcomeTab: 1 },
      { label: 'Composer Connectors', outcomeTab: 2 },
      { label: 'DocuAssist', href: '#projects' },
    ],
    items: profile.skills[1].items,
  },
  {
    title: 'Cloud, Inference & MLOps',
    judgment:
      'Optimize unit economics alongside accuracy—compress models for CPU inference, version training datasets, and automate repeatable releases.',
    anchors: [
      { label: 'Twain AzureML', href: '#outcomes' },
      { label: 'Insaas.ai ONNX', href: '#outcomes' },
      { label: 'Hypatos', outcomeTab: 0 },
    ],
    items: profile.skills[2].items,
  },
];

function Capabilities({ onSelectOutcome }: { onSelectOutcome: (index: number) => void }) {
  return (
    <section id="capabilities" className="section section--soft">
      <div className="section-head">
        <h2>Technical capabilities</h2>
        <p className="muted">
          Core stack organized by engineering discipline—paired with the systems where each layer is proven.
        </p>
      </div>

      <div className="cap-matrix">
        {CAPABILITY_ROWS.map((row) => (
          <div key={row.title} className="cap-row">
            <div className="cap-row__domain">
              <h3>{row.title}</h3>
              <p className="muted">{row.judgment}</p>
            </div>
            <div className="cap-row__stack">
              <ul className="chip-list" aria-label={row.title}>
                {row.items.map((item) => (
                  <li key={item} className="chip mono">
                    <TechIcon name={item} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="cap-row__anchor mono">
                <span>Applied in:</span>
                {row.anchors.map((a, idx) => (
                  <span key={a.label} className="cap-row__anchor-item">
                    {idx > 0 && <span aria-hidden="true">·</span>}
                    {a.outcomeTab !== undefined ? (
                      <button type="button" onClick={() => onSelectOutcome(a.outcomeTab!)}>
                        {a.label}
                      </button>
                    ) : (
                      <a href={a.href}>{a.label}</a>
                    )}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------- Research: dual-line graph (shortcuts help vs mislead) ---------- */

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

        <path d={areaPath} className="chart-gap-area" />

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

        <path d={helpsLine} className="chart-line is-helps" />
        <path d={misleadsLine} className="chart-line is-misleads" />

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
        COLIEE 2022 Legal NLI benchmark (mean of 3 runs, 42 adversarial pairs: 20 shortcut-aligned, 22 misleading).{' '}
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
          <h2>Models pass benchmarks for the wrong reasons.</h2>
          <p>
            In my M.Sc. thesis on legal AI, I built a 42-question adversarial test to measure whether five Transformers
            actually reason about law or rely on surface wording shortcuts.
          </p>
          <p>
            With helpful shortcuts, every model scored 62–70%. When wording flipped to mislead them, BERT collapsed to
            7.6%—and only DeBERTa V3 held at 59.1%.
          </p>
          <p className="research-takeaway">
            Happy-path evals hide brittle systems. I build adversarial tests and deterministic gates to break agents
            before customers ever touch them.
          </p>
        </div>

        <ResearchChart />
      </div>
    </section>
  );
}

/* ---------- Open source: Tier 1 AI systems + Tier 2 Native product craft ---------- */

function DocuAssistCard() {
  return (
    <article className="project-row-card">
      <div className="project-row-card__copy">
        <h3>
          <a href={`${GITHUB}/multimodal_agentic_rag`}>DocuAssist: RAG that refuses to invent citations</a>
        </h3>
        <span className="mono project-card__meta">Multimodal Agentic RAG · pgvector · Agno</span>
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
        <svg className="arch-diagram" viewBox="0 0 500 240" role="img" aria-hidden="true">
          <rect x="12" y="18" width="144" height="60" rx="7" className="diag-box" />
          <text x="84" y="44" textAnchor="middle" className="diag-title">1. PDF Ingestion</text>
          <text x="84" y="62" textAnchor="middle" className="diag-sub">Text · Tables · Figures</text>

          <line x1="156" y1="48" x2="174" y2="48" className="diag-arrow" />
          <polygon points="172,43 181,48 172,53" className="diag-arrowhead" />

          <rect x="182" y="18" width="136" height="60" rx="7" className="diag-box" />
          <text x="250" y="44" textAnchor="middle" className="diag-title">2. Agentic RAG</text>
          <text x="250" y="62" textAnchor="middle" className="diag-sub">pgvector · Agno</text>

          <line x1="318" y1="48" x2="336" y2="48" className="diag-arrow" />
          <polygon points="334,43 343,48 334,53" className="diag-arrowhead" />

          <rect x="344" y="18" width="144" height="60" rx="7" className="diag-box" />
          <text x="416" y="44" textAnchor="middle" className="diag-title">3. Draft Answer</text>
          <text x="416" y="62" textAnchor="middle" className="diag-sub">+ Quoted spans</text>

          <path d="M 416 78 L 416 106 L 250 106 L 250 120" className="diag-arrow" />
          <polygon points="245,118 250,127 255,118" className="diag-arrowhead" />

          <rect x="108" y="128" width="284" height="50" rx="7" className="diag-box is-gate" />
          <text x="250" y="150" textAnchor="middle" className="diag-title is-accent">4. Exact-Match Quote Verifier</text>
          <text x="250" y="167" textAnchor="middle" className="diag-sub">Checks quotes against raw PDF</text>

          <path d="M 184 178 L 184 206 L 164 206" className="diag-arrow is-pass" />
          <rect x="12" y="188" width="152" height="36" rx="6" className="diag-pill is-pass" />
          <text x="88" y="210" textAnchor="middle" className="diag-pill-text is-pass">PASS · Cited</text>

          <path d="M 316 178 L 316 206 L 336 206" className="diag-arrow is-fail" />
          <rect x="336" y="188" width="152" height="36" rx="6" className="diag-pill is-fail" />
          <text x="412" y="210" textAnchor="middle" className="diag-pill-text is-fail">FAIL · Retried</text>
        </svg>
      </a>
    </article>
  );
}

function DeepResearchCard() {
  return (
    <article className="project-row-card">
      <div className="project-row-card__copy">
        <h3>
          <a href={`${GITHUB}/deep-research-agent`}>Deep Research Agent: parallel web synthesis</a>
        </h3>
        <span className="mono project-card__meta">Multi-agent pipeline · Agno · 20-query eval set</span>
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
        <svg className="arch-diagram" viewBox="0 0 500 240" role="img" aria-hidden="true">
          <rect x="12" y="84" width="126" height="72" rx="7" className="diag-box is-gate" />
          <text x="75" y="114" textAnchor="middle" className="diag-title is-accent">1. Planner</text>
          <text x="75" y="133" textAnchor="middle" className="diag-sub">Splits query &amp;</text>
          <text x="75" y="147" textAnchor="middle" className="diag-sub">sets fan-out</text>

          <path d="M 138 120 L 158 120 L 158 44 L 176 44" className="diag-arrow" />
          <polygon points="174,39 183,44 174,49" className="diag-arrowhead" />

          <line x1="138" y1="120" x2="176" y2="120" className="diag-arrow" />
          <polygon points="174,115 183,120 174,125" className="diag-arrowhead" />

          <path d="M 138 120 L 158 120 L 158 196 L 176 196" className="diag-arrow" />
          <polygon points="174,191 183,196 174,201" className="diag-arrowhead" />

          <rect x="184" y="18" width="136" height="52" rx="7" className="diag-box" />
          <text x="252" y="41" textAnchor="middle" className="diag-title is-sm">Search Agent A</text>
          <text x="252" y="57" textAnchor="middle" className="diag-sub">Sub-topic 1</text>

          <rect x="184" y="94" width="136" height="52" rx="7" className="diag-box" />
          <text x="252" y="117" textAnchor="middle" className="diag-title is-sm">Search Agent B</text>
          <text x="252" y="133" textAnchor="middle" className="diag-sub">Sub-topic 2</text>

          <rect x="184" y="170" width="136" height="52" rx="7" className="diag-box" />
          <text x="252" y="193" textAnchor="middle" className="diag-title is-sm">Search Agent N</text>
          <text x="252" y="209" textAnchor="middle" className="diag-sub">Dynamic fan-out</text>

          <path d="M 320 44 L 342 44 L 342 120 L 358 120" className="diag-arrow is-pass" />
          <line x1="320" y1="120" x2="358" y2="120" className="diag-arrow is-pass" />
          <path d="M 320 196 L 342 196 L 342 120 L 358 120" className="diag-arrow is-pass" />
          <polygon points="356,115 365,120 356,125" className="diag-arrowhead is-pass" />

          <rect x="366" y="60" width="122" height="62" rx="7" className="diag-box" />
          <text x="427" y="88" textAnchor="middle" className="diag-title is-sm">3. Synthesizer</text>
          <text x="427" y="106" textAnchor="middle" className="diag-sub">Cited report</text>

          <line x1="427" y1="122" x2="427" y2="146" className="diag-arrow is-pass" />
          <polygon points="422,144 427,153 432,144" className="diag-arrowhead is-pass" />

          <rect x="366" y="154" width="122" height="40" rx="6" className="diag-pill is-pass" />
          <text x="427" y="178" textAnchor="middle" className="diag-pill-text is-pass">PASS · 20-Eval</text>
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
        <p className="muted">Public AI pipelines showing verification gates, multi-agent evals, and native product craft.</p>
      </div>

      <div className="project-rows">
        <DocuAssistCard />
        <DeepResearchCard />
      </div>

      <h3 className="group-heading">Native product craft</h3>
      <div className="compact-projects">
        <article className="compact-project-card">
          <a className="compact-project-card__media is-pulse" href={`${GITHUB}/pulse`} aria-label="Pulse macOS screenshots">
            <img
              src="/projects/pulse-cards.webp"
              width={2240}
              height={722}
              alt="Five Pulse cards: processor and graphics, memory, disk, heat and network"
              loading="lazy"
            />
          </a>
          <div className="compact-project-card__body">
            <h4>
              <a href={`${GITHUB}/pulse`}>Pulse: ultra-light native Mac system monitor</a>
            </h4>
            <span className="mono project-card__meta">SwiftUI · macOS · 340+ commits · 22 releases · ~0.1% CPU</span>
            <p className="muted">
              Menu bar monitor for CPU, memory, disk, thermal, network, and battery engineered to stay quiet on Apple
              Silicon. In beta, shown with sample data.
            </p>
            <a className="compact-project-card__link" href={`${GITHUB}/pulse`}>
              <span>View on GitHub</span>
              <ArrowUpRight size={14} strokeWidth={1.8} aria-hidden="true" />
            </a>
          </div>
        </article>

        <article className="compact-project-card">
          <a
            className="compact-project-card__media is-phones"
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
          <div className="compact-project-card__body">
            <h4>
              <a href={`${GITHUB}/sparkbox`}>Sparkbox: capture links &amp; voice notes into recall cards</a>
            </h4>
            <span className="mono project-card__meta">Kotlin · Android · LLM Knowledge Capture</span>
            <p className="muted">
              Turns saved articles, files, and voice notes into linked Obsidian markdown notes with generated
              active-recall quizzes.
            </p>
            <a className="compact-project-card__link" href={`${GITHUB}/sparkbox`}>
              <span>View on GitHub</span>
              <ArrowUpRight size={14} strokeWidth={1.8} aria-hidden="true" />
            </a>
          </div>
        </article>
      </div>
    </section>
  );
}

/* ---------- People: verified LinkedIn recommendations ---------- */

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
          <h2>What managers, advisors, and teammates say</h2>
          <p className="muted">Verified LinkedIn recommendations on business impact, rigor, and collaboration.</p>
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

/* ---------- Career & Education: compact proportional strip ---------- */

const FROM = 2013;
const currentDecimalYear = () => {
  const now = new Date();
  return Math.max(2026.5, Number((now.getFullYear() + (now.getMonth() + 1) / 12).toFixed(2)));
};
const NOW = currentDecimalYear();
const pct = (year: number) => ((year - FROM) / (NOW - FROM)) * 100;

const CAREER = [
  { name: 'Hypatos', role: 'Forward Deployed & Platform AI · Berlin', start: 2024.25, end: NOW, dates: '2024–now', current: true },
  { name: 'Legal AI thesis', role: 'M.Sc. Research · Magdeburg', start: 2023.5, end: 2024, dates: '2023', current: false },
  { name: 'Twain', role: 'Founding Data Scientist (first employee) · Berlin', start: 2021.92, end: 2023.58, dates: '2021–2023', current: false },
  { name: 'Insaas.ai', role: 'Data Scientist · Munich', start: 2021.25, end: 2022, dates: '2021', current: false },
  { name: 'OVGU Magdeburg', role: 'M.Sc. Digital Engineering & RA/TA · Open Energy Platform', start: 2018.75, end: 2024, dates: '2018–2023', current: false },
  { name: 'Anna University', role: 'B.E. Electrical & Electronics · Chennai', start: 2013.25, end: 2017.33, dates: '2013–2017', current: false },
];

function Career() {
  return (
    <section id="career" className="section">
      <div className="section-head">
        <h2>Career &amp; education</h2>
        <p className="muted">
          From electrical engineering foundations and NLP research to founding data science and enterprise Forward
          Deployed AI.
        </p>
      </div>

      <div className="career-grid">
        <div className="timeline-panel">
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
                animationDelay: `${(CAREER.length - 1 - i) * 70}ms`,
              };
              return (
                <li key={c.name} className={c.current ? 'timeline-row is-current' : 'timeline-row'}>
                  <div className="timeline-row__meta">
                    <span className="timeline-row__name">{c.name}</span>
                    <span className="timeline-row__sub">
                      {c.role} · <span className="mono">{c.dates}</span>
                    </span>
                  </div>
                  <div className="timeline-row__track" aria-hidden="true">
                    <span className="timeline-row__bar" style={bar} />
                  </div>
                </li>
              );
            })}
          </ol>
        </div>

        <aside className="edu-panel" aria-label="Academic credentials and languages">
          <h3 className="edu-panel__head">Education</h3>
          <div className="edu-list">
            {profile.education.map((edu) => (
              <div key={edu.degree} className="edu-item">
                <strong>{edu.degree}</strong>
                <span>{edu.institution}</span>
                <span className="mono edu-item__meta">
                  {edu.period}
                  {edu.grade ? ` · ${edu.grade}` : ''}
                </span>
                {edu.focus && <span className="edu-item__focus">{edu.focus}</span>}
              </div>
            ))}
          </div>

          <div className="edu-panel__foot">
            <span className="mono">{profile.languages.map((l) => `${l.name} (${l.level})`).join(' · ')}</span>
            <a className="edu-panel__resume" href="#resume">
              <span>Full 1-page ATS Resume</span>
              <ArrowUpRight size={14} strokeWidth={1.8} aria-hidden="true" />
            </a>
          </div>
        </aside>
      </div>
    </section>
  );
}

/* ---------- Contact ---------- */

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
        <h2>Have an AI system that needs to hold up in production?</h2>
        <p>
          Open to advisory engagements, architecture and evaluation reviews, and selected Forward Deployed AI
          engineering work. Send a few lines on the workflow, constraint, or metric you’re targeting.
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
        <span>Berlin &amp; Magdeburg, Germany</span>
        <span className="mono">{profile.languages.map((l) => `${l.name} (${l.level})`).join(' · ')}</span>
      </footer>
    </section>
  );
}
