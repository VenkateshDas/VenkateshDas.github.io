import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { profile } from '../data/profile';

const GITHUB = profile.links.github;
const THESIS = `${GITHUB}/nli_artefacts_detection`;
const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const NAV = [
  ['work', 'Work'],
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
      { rootMargin: '-45% 0px -50% 0px' },
    );
    document.querySelectorAll('.site main > section').forEach((s) => spy.observe(s));
    return () => spy.disconnect();
  }, []);

  return (
    <div className="site">
      <main>
        <Hero />
        <nav aria-label="Sections">
          {NAV.map(([id, label]) => (
            <a
              key={id}
              href={`#${id}`}
              className={active === id ? 'on' : undefined}
              aria-current={active === id ? 'true' : undefined}
            >
              {label}
            </a>
          ))}
        </nav>
        <Work />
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
const NOW = 2027;
const pct = (year: number) => ((year - FROM) / (NOW - FROM)) * 100;

// Newest first. Start and end are decimal years.
const CAREER = [
  {
    name: 'Hypatos', role: 'Forward deployed AI', start: 2024.25, end: NOW, dates: '2024 to now',
    story: 'I work directly with finance teams, and build the platform that connects AI agents to company systems.',
  },
  {
    name: 'Legal AI thesis', role: 'Research', start: 2023.5, end: 2024, dates: 'Jul to Dec 2023',
    story: 'I tested whether five language models reason about law or follow familiar wording. Four of them got fewer than half right when the wording misled them.',
  },
  {
    name: 'Twain', role: 'First employee', start: 2021.92, end: 2023.58, dates: '2021 to 2023',
    story: 'I took early language model prototypes to a product customers used, and owned the pipelines, training data and tests.',
  },
  {
    name: 'Insaas.ai', role: 'Working student', start: 2021.25, end: 2022, dates: 'Apr to Dec 2021',
    story: 'I made language models fast enough to run on standard CPUs in production.',
  },
  {
    name: 'Magdeburg', role: 'Master’s degree', start: 2018.75, end: 2024, dates: '2018 to 2023',
    story: 'Digital Engineering. I also built a knowledge graph for open energy research and tutored graduate courses.',
  },
  {
    name: 'Anna University', role: 'Bachelor’s degree', start: 2013.25, end: 2017.33, dates: '2013 to 2017',
    story: 'Electrical and electronics engineering, in Chennai.',
  },
];

function Hero() {
  const [picked, setPicked] = useState(0);
  const job = CAREER[picked];

  return (
    <section className="hero">
      <div className="say">
        <header>
          <picture>
            <source srcSet={profile.portrait.webp} type="image/webp" />
            <img src={profile.portrait.jpg} alt={profile.portrait.alt} width={56} height={56} />
          </picture>
          <div>
            <b>{profile.name}</b>
            <span>Forward deployed AI engineer at Hypatos, Berlin</span>
          </div>
        </header>
        <div className="mid">
          <h1>I build AI agents that hold up in production.</h1>
          <p>I take AI from a customer’s problem to a running system, with testing and human review along the way.</p>
          <div className="go">
            <a className="btn k" href="#work">See my work</a>
            <a className="btn" href="#contact">Contact me</a>
          </div>
        </div>
        <p className="links">
          <a href={GITHUB}>GitHub</a>
          <a href={profile.links.linkedin}>LinkedIn</a>
          <a href="#resume">Resume</a>
        </p>
      </div>

      <div className="life blue">
        <p>My career so far. Pick a row for the story.</p>
        <div className="axis" aria-hidden="true">
          <div>
            {[2014, 2018, 2022, NOW].map((y) => (
              <span key={y} style={{ left: `${pct(y)}%` }}>{y === NOW ? 'Now' : y}</span>
            ))}
          </div>
        </div>
        <ol className="career">
          {CAREER.map((c, i) => {
            const bar: CSSProperties = {
              left: `${pct(c.start)}%`,
              width: `${pct(c.end) - pct(c.start)}%`,
              animationDelay: `${(CAREER.length - 1 - i) * 150}ms`,
            };
            return (
              <li key={c.name}>
                <button type="button" aria-pressed={i === picked} onClick={() => setPicked(i)}>
                  <div>
                    <b>{c.name}</b>
                    <small>{c.role}</small>
                  </div>
                  <span>
                    <i style={bar} />
                    <i className="f" style={bar} />
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
        <div className="card" aria-live="polite">
          <b>{job.name}, {job.dates}</b>
          <p>{job.story}</p>
        </div>
      </div>
    </section>
  );
}

/* ---------- Work: every chart drawn to scale ---------- */

const HUNDRED = Array.from({ length: 100 }, (_, i) => i);

function Work() {
  const ticks = useRef<HTMLDivElement>(null);
  const [collapsed, setCollapsed] = useState(false);

  useEffect(() => {
    let timer = 0;
    const seen = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        seen.disconnect();
        timer = window.setTimeout(() => setCollapsed(true), reducedMotion() ? 0 : 500);
      },
      { threshold: 0.7 },
    );
    seen.observe(ticks.current!);
    return () => {
      seen.disconnect();
      window.clearTimeout(timer);
    };
  }, []);

  return (
    <section id="work">
      <h2>Results from three teams</h2>
      <div className="r1">
        <div className="big">−98%</div>
        <div>
          <h3>Document OCR cost, Hypatos</h3>
          <p className="m">
            I compared accuracy and price, then led the move from Google OCR to language models. Accuracy held.
            Automatic checks look for invented text and retry.
          </p>
        </div>
      </div>
      <div ref={ticks} className={collapsed ? 'ticks go' : 'ticks'} role="img" aria-label="Cost fell from 100 to 2">
        {HUNDRED.map((i) => (
          <i key={i} style={{ transitionDelay: `${(100 - i) * 9}ms` }} />
        ))}
      </div>
      <p className="cap">Each bar is 1% of the old cost. Two are left.</p>

      <h3 className="sub">Also built at Hypatos</h3>
      <div className="rows">
        <div>
          <h3>Hypatos Validate</h3>
          <p className="m">
            Checks suppliers by tax number, bank details, web search and duplicates, and leaves unclear cases to a
            person. I took it from first idea to production.
          </p>
        </div>
        <div>
          <h3>Connectors for Composer</h3>
          <p className="m">
            Agents act inside a company’s own systems, while each customer’s data stays separate. Built with MCP, OAuth
            2.1 and strict tenant isolation.
          </p>
        </div>
        <div>
          <h3>Agent Optimization Framework</h3>
          <p className="m">A method I wrote for testing and improving agents that work in many steps.</p>
        </div>
      </div>

      <h3 className="sub">Before Hypatos</h3>
      <div className="rows">
        <div className="ev">
          <div>
            <div className="n">&gt;95%</div>
            <h3>AI outputs accepted by customers, Twain</h3>
            <p className="m">
              I joined as the first employee and built the language model pipelines, training data and tests.
            </p>
          </div>
          <div className="dots" role="img" aria-label="100 dots, more than 95 filled">
            {HUNDRED.map((i) => (
              <i key={i} className={i > 95 ? 'o' : undefined} />
            ))}
          </div>
        </div>
        <div className="ev">
          <div>
            <div className="n">−85%</div>
            <h3>Model response time, Insaas.ai</h3>
            <p className="m">
              I compressed the production models with quantization and ONNX, so they ran faster on standard CPUs.
            </p>
          </div>
          <div>
            <div className="time" role="img" aria-label="Time per request: after takes 15% of the time it took before">
              <span>Before</span>
              <i />
              <span>After</span>
              <i className="a" />
            </div>
            <p className="cap">Time per request, drawn to scale.</p>
          </div>
        </div>
      </div>
      <p className="stack">
        <b>I work with</b> Python, TypeScript, FastAPI, LLM agents and MCP, RAG, Temporal, PostgreSQL, Kubernetes, Azure
        and GCP.
      </p>
    </section>
  );
}

/* ---------- People: exact extracts from the recommendations ---------- */

function People() {
  return (
    <section id="people">
      <h2>What it’s like to work with me</h2>
      <div className="say2">
        <figure>
          <blockquote>
            “We collaborated on numerous tasks and he was always very communicative and efficient. The datasets he sent to
            me were well organised and easy to navigate, even for me as a non-technical team member.”
          </blockquote>
          <figcaption>
            <b>Madeleine Ralph</b>Colleague at Twain
          </figcaption>
        </figure>
        <figure>
          <blockquote>
            “Because of his systematic way of working and his results, I have recommended him to several other students as
            a mentor.”
          </blockquote>
          <figcaption>
            <b>Sabine Wehnert</b>Master’s thesis advisor, postdoc in legal AI
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

/* ---------- Research ---------- */

// Thesis tables 6.11 to 6.15, COLIEE 2022, no added feature, mean of 3 runs.
// helps: wording points to the right answer. misleads: it points to the wrong one.
const MODELS = [
  { name: 'BERT', helps: 61.7, misleads: 7.6 },
  { name: 'RoBERTa', helps: 61.7, misleads: 39.4 },
  { name: 'LegalBERT', helps: 68.3, misleads: 22.7 },
  { name: 'ELECTRA', helps: 70, misleads: 42.4 },
  { name: 'DeBERTa V3', helps: 70, misleads: 59.1 },
];

function Research() {
  const [misled, setMisled] = useState(false);
  const score = misled ? 'misleads' : 'helps';
  const ranked = [...MODELS].sort((a, b) => b[score] - a[score] || b.misleads - a.misleads);

  return (
    <section id="research" className="blue">
      <div className="th">
        <div>
          <h2>When the wording misleads, BERT gets 8% right.</h2>
          <p>
            For my master’s thesis I built a small legal test. In about half the questions, familiar wording points to the
            right answer. In the rest, to the wrong one.
          </p>
          <button type="button" className="sw" role="switch" aria-checked={misled} onClick={() => setMisled(!misled)}>
            <i />
            <span>Mislead the models</span>
          </button>
          <p>It is why I build tests that try to fool a system before customers rely on it.</p>
        </div>
        <div>
          <div className={misled ? 'bars off' : 'bars'}>
            {MODELS.map((m) => (
              <div key={m.name} className="b" style={{ transform: `translateY(${ranked.indexOf(m) * 86}px)` }}>
                <div>
                  {m.name}
                  <CountTo value={m[score]} />
                </div>
                <span>
                  <u style={{ width: `${m.helps}%` }} />
                  <i style={{ width: `${m[score]}%` }} />
                </span>
              </div>
            ))}
          </div>
          <p className="result" role="status">
            {misled
              ? 'Correct answers when the wording misleads. DeBERTa V3 holds up best.'
              : 'Correct answers when the wording helps.'}
          </p>
          <p className="small">
            COLIEE 2022, average of three training runs. 42 test questions: 20 helpful, 22 misleading. The misleading ones
            are edited training examples. <a href={`${THESIS}/blob/main/Thesis.pdf`}>Read the thesis</a> or{' '}
            <a href={THESIS}>see the code</a>.
          </p>
        </div>
      </div>
    </section>
  );
}

function CountTo({ value }: { value: number }) {
  const [shown, setShown] = useState(value);
  const latest = useRef(value);

  useEffect(() => {
    const from = latest.current;
    const start = performance.now();
    let frame = requestAnimationFrame(function step(now) {
      const t = reducedMotion() ? 1 : Math.min(1, Math.max(0, (now - start) / 900));
      latest.current = from + (value - from) * (1 - (1 - t) ** 3);
      setShown(latest.current);
      if (t < 1) frame = requestAnimationFrame(step);
    });
    return () => cancelAnimationFrame(frame);
  }, [value]);

  return <strong>{shown.toFixed(1)}%</strong>;
}

/* ---------- Open source ---------- */

const SOURCE =
  'His work consistently demonstrated a deep understanding of real-world application requirements — solving technical problems in ways that directly benefit business objectives.';
const QUOTE = 'a deep understanding of real-world application requirements';

// Whole words only, ignoring case, spacing and quote marks around the text.
function findQuote(input: string): { message: string; at: number; length: number } {
  const q = input.trim().replace(/^["“”‘’']+|["“”‘’']+$/g, '').replace(/\s+/g, ' ');
  if (q.length < 8) return { message: 'Enter at least 8 characters.', at: -1, length: 0 };
  const at = SOURCE.toLowerCase().indexOf(q.toLowerCase());
  const insideWord = /\w/.test(SOURCE.charAt(at - 1)) || /\w/.test(SOURCE.charAt(at + q.length));
  if (at < 0 || insideWord) return { message: 'No exact match in the source.', at: -1, length: 0 };
  return { message: 'Found in the source.', at, length: q.length };
}

function QuoteCheck() {
  const [text, setText] = useState(QUOTE);
  const { message, at, length } = findQuote(text);
  const found = at >= 0;

  return (
    <div className="q">
      <div>
        <h3>
          <a href={`${GITHUB}/multimodal_agentic_rag`}>DocuAssist</a> checks its own quotes
        </h3>
        <p className="m">
          It answers questions about PDFs. After each answer, code looks for the quoted passage in the source text and marks
          it verified or not. It catches invented quotes, not wrong conclusions.
        </p>
        <label htmlFor="quote">Try the same kind of check</label>
        <textarea id="quote" rows={2} spellCheck={false} value={text} onChange={(e) => setText(e.target.value)} />
        <div className={found ? 'ver' : 'ver n'} role="status">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d={found ? 'M4 12.500l5 5L20 7' : 'M6 6l12 12M18 6L6 18'} />
          </svg>
          <span>{message}</span>
        </div>
        <div className="go">
          <button type="button" className="btn" onClick={() => setText(QUOTE.replace('deep', 'perfect'))}>
            Try an altered quote
          </button>
          <button
            type="button"
            className="btn"
            onClick={() => setText('solving technical problems in ways that directly benefit business objectives')}
          >
            Try a real quote
          </button>
        </div>
      </div>
      <div>
        <blockquote>
          {found ? (
            <>
              {SOURCE.slice(0, at)}
              <mark>{SOURCE.slice(at, at + length)}</mark>
              {SOURCE.slice(at + length)}
            </>
          ) : (
            SOURCE
          )}
        </blockquote>
        <p className="who">The source: Dara Dehghan, Principal Data Scientist, who managed me at Insaas.ai.</p>
      </div>
    </div>
  );
}

function Projects() {
  return (
    <section id="projects">
      <h2>Open source</h2>
      <QuoteCheck />
      <div className="rows">
        <div>
          <h3>
            <a href={`${GITHUB}/deep-research-agent`}>Deep Research Agent</a>
          </h3>
          <p className="m">
            Several agents search the web at once and combine what they find. Twenty test questions check how many agents it
            sends to each.
          </p>
        </div>
      </div>
      <div className="apps">
        <div>
          <div className="shot p">
            <img
              src="/projects/pulse-cards.webp"
              width={2240}
              height={722}
              alt="Five Pulse cards: processor and graphics, memory, disk, heat and network"
              loading="lazy"
            />
          </div>
          <h3>
            <a href={`${GITHUB}/pulse`}>Pulse</a>
          </h3>
          <p className="m">
            A Mac menu bar app for processor, memory, disk, network and battery. It used about 0.1% of the processor in my
            test on an M2. In beta, shown with sample data.
          </p>
        </div>
        <div>
          <div className="shot s">
            <img
              src="/projects/sparkbox-source.webp"
              width={540}
              height={1127}
              alt="Sparkbox note with a summary of a saved article"
              loading="lazy"
            />
            <img
              src="/projects/sparkbox-spark.webp"
              width={540}
              height={1127}
              alt="Sparkbox recall card asking a question"
              loading="lazy"
            />
          </div>
          <h3>
            <a href={`${GITHUB}/sparkbox`}>Sparkbox</a>
          </h3>
          <p className="m">
            An Android app that turns saved links and voice notes into linked notes, then quizzes you on them.
          </p>
        </div>
      </div>
    </section>
  );
}

/* ---------- Writing and contact ---------- */

function Essay({ href, title, children }: { href: string; title: string; children: ReactNode }) {
  return (
    <a className="es" href={href}>
      <b>{title}</b>
      <span className="m">{children}</span>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M6 18L18 6M8 6h10v10" />
      </svg>
    </a>
  );
}

function Writing() {
  return (
    <section id="writing">
      <h2>Writing</h2>
      <p className="m">When an agent fails, I look at what surrounds the model before I change the model.</p>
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
    <section id="contact" className="blue">
      <h2>What are you trying to make work?</h2>
      <p>
        I’m open to advisory work, architecture reviews and selected collaborations. A few lines about the problem is
        enough.
      </p>
      <a ref={mail} className="mail" href={`mailto:${profile.email}`}>
        {profile.email}
      </a>
      <div className="go">
        <button type="button" className="btn" aria-live="polite" onClick={copy}>
          {label}
        </button>
        <a className="btn" href={profile.links.linkedin}>LinkedIn</a>
        <a className="btn" href={GITHUB}>GitHub</a>
        <a className="btn" href="#resume">Resume</a>
      </div>
      <footer>
        Berlin, Germany. {profile.languages.map((l) => `${l.name} (${l.level})`).join(', ')}.
      </footer>
    </section>
  );
}
