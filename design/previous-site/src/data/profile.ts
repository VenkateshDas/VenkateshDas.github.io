export interface ImpactMetric {
  value: string;
  label: string;
  context: string;
  status: 'production' | 'built' | 'research';
  statusLabel: string;
  href: string;
}

export interface CaseStudy {
  id: string;
  figure: string;
  figureLabel: string;
  title: string;
  where: string;
  task: string;
  did: string;
  result: string;
  flow: string[];
  flowDetails?: string[];
}

export interface Highlight {
  lead: string;
  detail: string;
}

export interface MonographBreakdownItem {
  label: string;
  text: string;
}

export interface ExperienceItem {
  id: string;
  company: string;
  companyUrl?: string;
  role: string;
  employmentNote?: string;
  period: string;
  location: string;
  summary?: string;
  highlights: Highlight[];
  portfolioHighlights?: Highlight[];
  tags: string[];
}

export interface JourneyMilestone {
  id: string;
  anchorId: string;
  period: string;
  shortYear: string;
  shortLabel: string;
  scopeLevel: number; // 1..6 for the visual growth ladder
  kind: 'industry' | 'research' | 'foundation';
  chapter: string;
  badge: string;
  metricCallout?: string;
  role: string;
  employmentNote?: string;
  organization: string;
  organizationUrl?: string;
  location: string;
  reflection: string;
  summary: string;
  highlights?: Highlight[];
  tags: string[];
  isCurrent?: boolean;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle?: string;
  period: string;
  badge?: string;
  featured?: boolean;
  repoUrl: string;
  repoLabel: string;
  contextUrl?: string;
  contextLabel?: string;
  plainSummary?: string;
  monographBreakdown?: MonographBreakdownItem[];
  bullets: string[];
  tags: string[];
}

export interface WritingItem {
  title: string;
  platform: string;
  url: string;
  summary: string;
  topic: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  location: string;
  grade?: string;
  focus?: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface LanguageItem {
  name: string;
  level: string;
}

export interface RecommendationItem {
  quote: string;
  author: string;
  role: string;
  relationship: string;
  linkedInUrl?: string;
}

export interface Engagement {
  title: string;
  description: string;
  outcome: string;
}

export interface EngagementFormat {
  name: string;
  duration: string;
  description: string;
}

export interface OperatingPrinciple {
  number: string;
  title: string;
  summary: string;
  tieIn: string;
}

export interface Profile {
  engagements: Engagement[];
  engagementFormats: EngagementFormat[];
  principles: OperatingPrinciple[];
  name: string;
  role: string;
  headline: string;
  publicLocation: string;
  availability: string;
  email: string;
  portrait: {
    webp: string;
    jpg: string;
    alt: string;
  };
  privateContact: {
    phone: string;
    address: string;
  };
  links: {
    linkedin: string;
    github: string;
  };
  resumeSummary: string;
  coreStack: string;
  cases: CaseStudy[];
  careerJourney: JourneyMilestone[];
  impactMetrics: ImpactMetric[];
  experience: ExperienceItem[];
  projects: ProjectItem[];
  writing: WritingItem[];
  education: EducationItem[];
  skills: SkillGroup[];
  languages: LanguageItem[];
  recommendations: RecommendationItem[];
  references: Array<{
    name: string;
    role: string;
    email?: string;
    linkedInUrl: string;
  }>;
}

export const profile: Profile = {
  name: 'Venkatesh Murugadas',
  role: 'AI & Forward Deployed Engineer',
  headline: 'Forward Deployed AI Engineer — Enterprise AI Systems, Architecture & Evaluation',
  publicLocation: 'Berlin & Magdeburg, Germany',
  availability: 'Available for advisory, architecture audits & select technical collaborations',
  email: 'venkatesh.murugadass@outlook.com',
  portrait: {
    webp: '/venkatesh-portrait.webp',
    jpg: '/venkatesh-portrait.jpg',
    alt: 'Venkatesh Murugadas smiling in glasses and dark overshirt',
  },
  privateContact: {
    // Kept empty in public source; optional local-only inputs appear in Resume view when toggled on.
    phone: '',
    address: '',
  },
  links: {
    linkedin: 'https://www.linkedin.com/in/venkatesh-murugadas/',
    github: 'https://github.com/VenkateshDas',
  },
  resumeSummary:
    'I take AI agents and LLM products from a customer’s problem to production, working directly with the people who use them. In industry since 2021: first employee at Twain, now building the enterprise agent platform at Hypatos. My master’s research was on why language models pass tests for the wrong reasons.',
  coreStack:
    'Python · TypeScript · FastAPI · LLM agents and MCP · RAG · Temporal · PostgreSQL · Kubernetes · Azure · GCP',

  principles: [
    {
      number: '01',
      title: 'Name the operational gap before touching a model',
      summary:
        'Most AI projects fail before the first prompt because teams automate a vague symptom. I start by mapping where time, margin, or judgment actually breaks, and whether AI changes the business outcome at all.',
      tieIn: 'From "The Anatomy of a Good Question"',
    },
    {
      number: '02',
      title: 'The model is a component. The harness is the product.',
      summary:
        'Upgrading to a bigger model and hoping the agent performs is a reflex, not a strategy. Production reliability and unit economics come from tight context, clear tool boundaries, memory, and observability.',
      tieIn: 'From "The Harness Is the Product"',
    },
    {
      number: '03',
      title: 'Demos persuade. Evaluation and guardrails decide.',
      summary:
        'Models routinely pass casual demos by exploiting wording shortcuts, then fail silently under real load. I design human checkpoints, programmatic verification, and adversarial tests before any workflow reaches customers.',
      tieIn: 'Rooted in Legal AI MSc research',
    },
  ],

  engagements: [
    {
      title: 'Zero-to-one AI delivery',
      description:
        'I embed with your domain and engineering teams to scope one real operational bottleneck, architect the agent harness inside your existing systems, and prove it against your current baseline.',
      outcome: 'A production-grade pilot with measured unit economics, latency, and error boundaries.',
    },
    {
      title: 'AI reliability & harness audit',
      description:
        'If your pilot looks good in demos but breaks in real use, I audit context design, tool sprawl, failure modes, and dataset shortcuts, then explain the risks plainly to leadership and engineers alike.',
      outcome: 'An executive risk report with prioritized architectural fixes your team can ship immediately.',
    },
    {
      title: 'Executive advisory & team enablement',
      description:
        'An honest technical partner before you commit budget: build-vs-buy judgment, architecture reviews, and hands-on sessions that shift teams from prompt tinkering to disciplined harness engineering.',
      outcome: 'Clear go/no-go decisions and an engineering team that knows how to evaluate AI on merit.',
    },
  ],

  engagementFormats: [
    {
      name: 'Diagnostic call',
      duration: '30 minutes',
      description: 'Walk through the operational bottleneck. You leave with an honest view on whether AI is the right lever.',
    },
    {
      name: 'Architecture & risk sprint',
      duration: '2 – 4 weeks',
      description: 'Fixed-scope audit or blueprint covering unit economics, failure modes, governance, and a concrete build plan.',
    },
    {
      name: 'Embedded delivery or advisory',
      duration: '2 – 6 months',
      description: 'Forward-deployed zero-to-one execution alongside your team, or ongoing technical leadership on a steady cadence.',
    },
  ],

  impactMetrics: [
    {
      value: '98%',
      label: 'lower document extraction cost',
      context: 'Hypatos. Replaced legacy OCR with guarded LLM extraction so high-volume finance automation pencils out.',
      status: 'production',
      statusLabel: 'Unit economics',
      href: '#case-ocr',
    },
    {
      value: '>95%',
      label: 'production output acceptance',
      context: 'Twain. First employee owning zero-to-one LLM and Transformer products in Azure.',
      status: 'production',
      statusLabel: 'Product adoption',
      href: '#exp-twain',
    },
    {
      value: '85%',
      label: 'lower CPU inference latency',
      context: 'Insaas.ai. Cut review analysis time 96% and optimized production Transformers via ONNX quantization.',
      status: 'production',
      statusLabel: 'Runtime speed',
      href: '#exp-insaas',
    },
    {
      value: '5–26',
      label: 'accuracy points lost to shortcuts',
      context: 'MSc thesis. Exposed hidden dataset shortcuts across five Transformers on legal reasoning benchmarks.',
      status: 'research',
      statusLabel: 'Risk & rigor',
      href: '#research',
    },
  ],

  cases: [
    {
      id: 'case-agents',
      figure: 'Enterprise',
      figureLabel: 'multi-tenant governance',
      title: 'Making enterprise agents safe enough for regulated European finance',
      where: 'Hypatos Composer · Platform Architecture',
      task: 'Enterprise finance teams want AI agents operating across live business systems, but security reviews stall the moment one customer’s data could cross into another tenant.',
      did: 'Designed the Connectors and MCP integration layer, hardened the platform around OAuth 2.1 and strict tenant isolation, and authored its Agent Optimization Framework so workflows stay predictable under real customer load.',
      result: 'Agents act on live enterprise systems inside verifiable tenant and permission boundaries.',
      flow: ['Customer systems', 'Governed connectors', 'Tenant isolation', 'Agent orchestration', 'Systematic evaluation'],
      flowDetails: [
        'Existing finance and enterprise systems remain the source of truth without forcing a platform rewrite.',
        'Standardized Connectors and MCP integrations expose only scoped, auditable capabilities to agents.',
        'OAuth 2.1 enforcement guarantees strict tenant isolation so customer data never crosses boundaries.',
        'Multi-step agent workflows execute inside controlled business logic tailored to regulated European finance.',
        'The Agent Optimization Framework measures workflow quality and cost before changes reach production.',
      ],
    },
    {
      id: 'case-validate',
      figure: '0→1',
      figureLabel: 'embedded product delivery',
      title: 'Automating supplier due diligence without surrendering human judgment',
      where: 'Hypatos Validate · Forward Deployed Delivery',
      task: 'Unverified vendor master data exposes finance teams to duplicate payouts and compliance risk, yet checking every supplier by hand creates a permanent bottleneck.',
      did: 'Embedded directly with enterprise finance workflows to ship an end-to-end verification product combining VAT, IBAN, external web checks, and duplicate detection with structured human-in-the-loop review.',
      result: 'Running in production, letting automation handle routine checks while people decide the edge cases.',
      flow: ['Supplier intake', 'Registry checks', 'External signals', 'Duplicate detection', 'Human sign-off'],
      flowDetails: [
        'Vendor records enter structured verification before downstream finance operations depend on them.',
        'Automated VAT and IBAN validation catches formatting and registry mismatches immediately.',
        'Targeted web verification surfaces external evidence without manual browser research.',
        'Duplicate detection flags overlapping supplier entries before they pollute master data.',
        'Exceptions route to human reviewers with clear evidence so final accountability stays with the team.',
      ],
    },
    {
      id: 'case-ocr',
      figure: '98%',
      figureLabel: 'unit-cost reduction',
      title: 'Fixing the unit economics of high-volume document intelligence',
      where: 'Hypatos · Enterprise Finance Economics',
      task: 'Legacy OCR pricing made high-volume document automation too expensive to scale, but naive LLM extraction introduces hallucinations that finance teams cannot accept.',
      did: 'Benchmarked accuracy and cost across extraction approaches, then led the production migration from Google OCR to LLM-based extraction backed by deterministic retry guardrails.',
      result: 'Document extraction cost dropped 98%, making high-volume agentic finance workflows economically viable.',
      flow: ['Finance document', 'LLM extraction', 'Output guardrail', 'Targeted retry', 'Verified output'],
      flowDetails: [
        'High-volume enterprise finance documents enter extraction previously gated by legacy OCR licensing.',
        'LLM-based extraction reads complex layouts at a tiny fraction of the previous unit cost.',
        'Output guardrails inspect every extraction to catch invented text or malformed fields.',
        'Only flagged outputs trigger an automated retry pass, keeping latency and token spend tight.',
        'Verified text flows cleanly into downstream financial reasoning and audit trails.',
      ],
    },
  ],

  careerJourney: [
    {
      id: 'anna-university',
      anchorId: 'exp-anna-university',
      period: '2013 – 2017',
      shortYear: '2013–17',
      shortLabel: 'Foundations',
      scopeLevel: 1,
      kind: 'foundation',
      chapter: 'Foundations',
      badge: 'Chennai → Engineering Core',
      role: 'B.E. Electrical & Electronics Engineering',
      organization: 'Anna University',
      location: 'Chennai, India',
      reflection: 'Building the analytical and systems engineering base that later carried into machine learning.',
      summary:
        'Completed undergraduate engineering in Chennai, grounding my work in quantitative modeling, circuits, and structured problem solving.',
      highlights: [],
      tags: ['Systems Thinking', 'Mathematics', 'Engineering Foundations'],
    },
    {
      id: 'ovgu-foundations',
      anchorId: 'exp-ovgu',
      period: '2018 – 2021',
      shortYear: '2018–21',
      shortLabel: 'Research & TA',
      scopeLevel: 2,
      kind: 'research',
      chapter: 'The Leap to Germany & Research',
      badge: 'OVGU Magdeburg · Open Source & Teaching',
      role: 'M.Sc. Digital Engineering · Research & Teaching Assistant',
      employmentNote: 'Part-time',
      organization: 'Otto-von-Guericke University Magdeburg',
      location: 'Magdeburg, Germany',
      reflection: 'Moving to Germany to specialize in AI, teach peers, and build open-source research infrastructure.',
      summary:
        'Built an energy-systems knowledge graph for the Open Energy Platform and tutored graduate courses in the Human-Centred AI group.',
      highlights: [
        { lead: 'Built a graph database and web interface for the Open Energy Platform', detail: 'RDF/SPARQL with Apache Jena Fuseki for energy system researchers.' },
        { lead: 'Tutored Knowledge Engineering and Digital Humanities', detail: 'covered NLP, time series forecasting, big data visualization, and project planning.' },
      ],
      tags: ['SPARQL / RDF', 'Apache Jena Fuseki', 'NLP', 'Human-Centred AI', 'Teaching'],
    },
    {
      id: 'insaas',
      anchorId: 'exp-insaas',
      period: 'Apr 2021 – Dec 2021',
      shortYear: '2021',
      shortLabel: 'Production ML',
      scopeLevel: 3,
      kind: 'industry',
      chapter: 'Research Meets Production',
      badge: '96% faster · 85% lower latency',
      metricCallout: '−85% latency',
      role: 'Data Scientist',
      employmentNote: 'Working Student',
      organization: 'Insaas.ai',
      location: 'Munich, Germany · Remote',
      reflection: 'Learning how to make deep learning fast, cheap, and practical for real business budgets.',
      summary:
        'Turned a slow manual review-analysis workflow into an optimized production Transformer and LSTM pipeline on GCP.',
      highlights: [
        { lead: 'Cut review analysis time 96% with no loss in performance', detail: 'aspect-based sentiment pipeline with LSTMs and Transformers.' },
        { lead: 'Cut CPU inference latency 85%', detail: 'optimized production Transformer serving with quantization and ONNX.' },
        { lead: 'Doubled annotation efficiency', detail: 'built an internal unsupervised customer-segmentation tool to reduce manual tagging.' },
      ],
      tags: ['Python', 'PyTorch', 'ONNX', 'Quantization', 'GCP', 'BigQuery', 'SQL'],
    },
    {
      id: 'twain',
      anchorId: 'exp-twain',
      period: 'Dec 2021 – Jul 2023',
      shortYear: '2021–23',
      shortLabel: '0→1 Startup',
      scopeLevel: 4,
      kind: 'industry',
      chapter: 'Building 0→1 as First Employee',
      badge: 'First Employee · >95% LLM acceptance',
      metricCallout: '>95% accepted',
      role: 'Data Scientist',
      employmentNote: 'First Employee · Full-time',
      organization: 'Twain Technology UG',
      organizationUrl: 'https://www.twain.ai/',
      location: 'Berlin, Germany · Hybrid',
      reflection: 'Stepping into full ownership: turning early language-model prototypes into a product customers adopted.',
      summary:
        'Joined as Twain’s first employee and owned the Azure LLM pipelines, proprietary training datasets, and testing infrastructure.',
      highlights: [
        { lead: 'Reached over 95% output acceptance', detail: 'built and deployed pattern detection and LLM pipelines (GPT-4, BART) on Azure.' },
        { lead: 'Built proprietary training datasets', detail: 'curated structured datasets from user data in AzureML and Azure Data Lake.' },
        { lead: 'Set up testing and MLOps pipelines', detail: 'introduced engineering discipline for reliable production releases.' },
      ],
      tags: ['Python', 'GPT-4 / BART', 'AzureML', 'Azure Data Lake', 'SpaCy', 'HuggingFace', 'MLOps'],
    },
    {
      id: 'thesis',
      anchorId: 'exp-thesis',
      period: 'Jul 2023 – Dec 2023',
      shortYear: '2023',
      shortLabel: 'Legal AI Rigor',
      scopeLevel: 5,
      kind: 'research',
      chapter: 'Deepening Rigor & Mentorship',
      badge: 'M.Sc. 1.9 (German scale) · 5–26 pts drop',
      metricCallout: '5–26 pts drop',
      role: "Master's Thesis in Legal AI",
      organization: 'Otto-von-Guericke University Magdeburg',
      location: 'Magdeburg, Germany',
      reflection: 'Questioning whether models truly understand or exploit wording shortcuts, and mentoring peers to test the same way.',
      summary:
        'Audited five Transformer models on the COLIEE 2022 legal entailment benchmark, built mitigation pipelines, and graduated with a 1.9 German GPA.',
      highlights: [
        { lead: 'Exposed 5–26 point accuracy drops', detail: 'removed hidden language shortcuts across BERT, RoBERTa, LegalBERT, ELECTRA, and DeBERTa V3.' },
        { lead: 'Mitigated bias and mentored peers', detail: 'applied data augmentation and explainability audits; recommended as a mentor to fellow students by thesis advisor.' },
      ],
      tags: ['Legal NLP', 'Dataset Artifacts', 'Transformers', 'Explainability', 'Data Augmentation'],
    },
    {
      id: 'hypatos',
      anchorId: 'exp-hypatos',
      period: 'Apr 2024 – Present',
      shortYear: '2024–Now',
      shortLabel: 'Enterprise FDE',
      scopeLevel: 6,
      kind: 'industry',
      chapter: 'Forward Deployed AI & Agent Platforms',
      badge: 'FDE & Platform · 98% OCR cost cut',
      metricCallout: '−98% OCR cost',
      role: 'AI Engineer (Forward Deployed & Platform)',
      employmentNote: 'Full-time',
      organization: 'Hypatos',
      organizationUrl: 'https://www.hypatos.ai/',
      location: 'Berlin, Germany · Hybrid',
      reflection: 'Embedding directly with regulated enterprise teams to ship zero-to-one products, then hardening them into multi-tenant platforms.',
      summary:
        'Own both unit economics and governance for enterprise finance AI: document extraction, supplier due diligence, and multi-tenant agent infrastructure.',
      highlights: [
        { lead: 'Cut document OCR cost 98%', detail: 'benchmarked and led the move from Google OCR to LLM-based OCR, with retry guardrails against hallucinations.' },
        { lead: 'Shipped Hypatos Validate from zero to production', detail: 'vendor checks (VAT, IBAN, web search, duplicates) with human review in the loop.' },
        { lead: 'Built Composer’s Connectors and MCP integrations', detail: 'hardened the platform for regulated European finance with OAuth 2.1 and strict tenant isolation.' },
        { lead: 'Authored Composer’s Agent Optimization Framework', detail: 'supporting systematic evaluation and optimization of multi-step enterprise agent workflows.' },
      ],
      tags: ['Forward Deployed AI', 'LLMs & AI Agents', 'LLM OCR', 'MCP / FastMCP', 'Temporal', 'OAuth 2.1', 'LightRAG', 'Agno', 'FastAPI', 'React / TypeScript', 'PostgreSQL', 'Kubernetes'],
      isCurrent: true,
    },
  ],

  experience: [
    {
      id: 'hypatos',
      company: 'Hypatos',
      companyUrl: 'https://www.hypatos.ai/',
      role: 'AI Engineer (Forward Deployed & Platform)',
      employmentNote: 'Full-time',
      period: 'Apr 2024 – Present',
      location: 'Berlin, Germany · Hybrid',
      summary: 'Finance AI products and the agent platform behind them, from customer problem to production.',
      highlights: [
        { lead: 'Cut document OCR cost 98% with accuracy held', detail: 'benchmarked the options, then led the production move from Google OCR to LLM-based OCR, with automatic checks and retries for invented text.' },
        { lead: 'Shipped Hypatos Validate from zero to production in under 8 weeks', detail: 'worked directly with finance teams on vendor checks (VAT, IBAN, web search, duplicates) and human review. 50,000+ records, 80% less manual review.' },
        { lead: 'Made integration onboarding 5x faster', detail: 'built the Connectors and MCP integrations for Composer, the agent platform, and hardened it for regulated European finance with OAuth 2.1 and tenant isolation.' },
        { lead: 'Reduced LLM inference spend 40%', detail: 'wrote Composer’s Agent Optimization Framework for testing and improving multi-step agents; workflow completion rose past 92%.' },
      ],
      portfolioHighlights: [
        { lead: 'Cut document OCR cost 98%', detail: 'benchmarked and led the move from Google OCR to LLM-based OCR, with retry guardrails against hallucinations.' },
        { lead: 'Shipped Hypatos Validate from zero to production', detail: 'vendor checks (VAT, IBAN, web search, duplicates) with human review in the loop.' },
        { lead: 'Built Composer’s Connectors and MCP integrations', detail: 'hardened the platform for regulated European finance with OAuth 2.1 and strict tenant isolation.' },
        { lead: 'Authored Composer’s Agent Optimization Framework', detail: 'supporting systematic evaluation and optimization of multi-step enterprise agent workflows.' },
      ],
      tags: ['Forward Deployed AI', 'LLMs & AI Agents', 'LLM OCR', 'MCP / FastMCP', 'Temporal', 'OAuth 2.1', 'LightRAG', 'Agno', 'FastAPI', 'React / TypeScript', 'PostgreSQL', 'Kubernetes'],
    },
    {
      id: 'twain',
      company: 'Twain Technology UG',
      companyUrl: 'https://www.twain.ai/',
      role: 'Data Scientist',
      employmentNote: 'First Employee · Full-time',
      period: 'Dec 2021 – Jul 2023',
      location: 'Berlin, Germany · Hybrid',
      summary: 'First employee. Built the language-model pipelines, their training data and their tests.',
      highlights: [
        { lead: 'Turned early LLM prototypes into a product customers adopted', detail: 'built and deployed pattern detection and LLM pipelines (GPT-4, BART) on Azure; customers accepted over 95% of outputs.' },
        { lead: 'Owned training data and releases', detail: 'built proprietary datasets from user data in AzureML and Azure Data Lake, and set up the testing and MLOps pipelines.' },
      ],
      tags: ['Python', 'GPT-4 / BART', 'AzureML', 'Azure Data Lake', 'SpaCy', 'HuggingFace', 'MLOps'],
    },
    {
      id: 'insaas',
      company: 'Insaas.ai',
      role: 'Data Scientist',
      employmentNote: 'Working Student',
      period: 'Apr 2021 – Dec 2021',
      location: 'Munich, Germany · Remote',
      summary: 'Made a review-analysis pipeline faster and cheaper to run.',
      highlights: [
        { lead: 'Cut review analysis time 96% with no loss in performance', detail: 'aspect-based sentiment pipeline with LSTMs and Transformers.' },
        { lead: 'Cut CPU inference latency 85%', detail: 'on production Transformers, with quantization and ONNX.' },
        { lead: 'Doubled annotation efficiency', detail: 'with an internal unsupervised customer-segmentation tool.' },
      ],
      tags: ['Python', 'PyTorch', 'ONNX', 'Quantization', 'GCP', 'BigQuery', 'SQL'],
    },
    {
      id: 'ovgu',
      company: 'Otto-von-Guericke University Magdeburg',
      role: 'Research & Teaching Assistant',
      employmentNote: 'Part-time',
      period: 'Apr 2020 – Mar 2021',
      location: 'Magdeburg, Germany',
      summary: 'Built a research knowledge graph and tutored in the Human-Centred AI group.',
      highlights: [
        { lead: 'Built a graph database and web interface for the Open Energy Platform', detail: 'RDF/SPARQL, Apache Jena Fuseki.' },
        { lead: 'Tutored graduate courses', detail: 'Knowledge Engineering and Digital Humanities.' },
      ],
      tags: ['SPARQL / RDF', 'Apache Jena Fuseki', 'NLP', 'Human-Centred AI', 'Teaching'],
    },
  ],

  projects: [
    {
      id: 'master-thesis-nli',
      title: 'Detection, Evaluation & Mitigation of Language Artifacts in Legal Textual Entailment',
      subtitle: "Master's Thesis · Otto-von-Guericke University Magdeburg",
      period: 'Jul 2023 – Dec 2023',
      badge: 'MSc Thesis · Legal AI',
      featured: true,
      repoUrl: 'https://github.com/VenkateshDas/nli_artefacts_detection',
      repoLabel: 'VenkateshDas/nli_artefacts_detection',
      contextUrl: 'https://coliee.org/',
      contextLabel: 'COLIEE Benchmark',
      monographBreakdown: [
        {
          label: 'Problem',
          text: 'Hidden language shortcuts in legal NLI datasets cost five Transformer models 5 to 26 points on adversarial test sets.',
        },
        {
          label: 'Approach',
          text: 'Statistical artifact audits across versioned Transformer runs, followed by data augmentation to rebalance spurious cues.',
        },
        {
          label: 'Result',
          text: 'Identified key failure modes, mitigated dataset bias, and paired predictions with explainability inspection.',
        },
      ],
      bullets: [
        'Built a 42-question adversarial test for legal reasoning. Five Transformers lost 5 to 26 accuracy points against the standard COLIEE 2022 test.',
        'Tested data augmentation as a fix, and used explainability methods to inspect what the models relied on.',
      ],
      tags: ['Legal NLP', 'Dataset Artifacts', 'Transformers', 'Explainability', 'Data Augmentation'],
    },
    {
      id: 'docuassist-rag',
      title: 'DocuAssist: Multimodal Agentic PDF RAG',
      subtitle: 'Open-Source AI System',
      period: '2025 – 2026',
      repoUrl: 'https://github.com/VenkateshDas/multimodal_agentic_rag',
      repoLabel: 'VenkateshDas/multimodal_agentic_rag',
      plainSummary:
        'Answers questions about PDFs, and checks that every quote it cites really appears in the retrieved text.',
      bullets: [
        'Agentic RAG over PDFs that checks its quotes against the retrieved text and shows the source figures. pgvector, Agno.',
      ],
      tags: ['Docling', 'Agno', 'pgvector', 'Next.js'],
    },
    {
      id: 'deep-research-agent',
      title: 'Deep Research Agent: Multi-Agent Pipeline',
      subtitle: 'Open-Source Agent Architecture',
      period: '2025 – 2026',
      repoUrl: 'https://github.com/VenkateshDas/deep-research-agent',
      repoLabel: 'VenkateshDas/deep-research-agent',
      plainSummary:
        'Several agents research the web in parallel and combine what they find, tested with 20 benchmark queries.',
      bullets: [
        'Parallel agents that search the web and combine findings, with a 20-query evaluation set. Agno.',
      ],
      tags: ['Multi-Agent', 'Agno', 'SearXNG', 'Eval Suite'],
    },
    {
      id: 'pulse-macos',
      title: 'Pulse: Native macOS System Monitor',
      subtitle: 'Native Product Engineering',
      period: '2025 – 2026',
      repoUrl: 'https://github.com/VenkateshDas/pulse',
      repoLabel: 'VenkateshDas/pulse',
      plainSummary:
        'A small macOS menu bar monitor for CPU, memory, disk, network and battery. 340+ commits, 22 releases.',
      bullets: [
        'Native Mac system monitor in SwiftUI, in beta. 340+ commits and 22 releases.',
      ],
      tags: ['SwiftUI', 'macOS', 'CI/CD', '22 Releases'],
    },
    {
      id: 'sparkbox',
      title: 'Sparkbox: Android Knowledge Capture',
      subtitle: 'Native Product Engineering',
      period: '2026',
      repoUrl: 'https://github.com/VenkateshDas/sparkbox',
      repoLabel: 'VenkateshDas/sparkbox',
      plainSummary:
        'An Android app that turns saved links, voice notes and files into linked Obsidian notes with recall cards.',
      bullets: [
        'Android app that uses LLMs to turn saved links, voice notes and files into linked notes with recall cards. Kotlin.',
      ],
      tags: ['Android', 'Kotlin', 'LLMs', 'Obsidian'],
    },
  ],

  writing: [
    {
      title: 'The Harness Is the Product',
      platform: 'Digital Garden',
      url: 'https://venkateshdas.github.io/BeCurious/Technology/The-Harness-Is-the-Product',
      topic: 'AI Agents',
      summary:
        'Why upgrading to a bigger model is an expensive reflex, and how context, memory, skills, guardrails, and tracing actually determine whether an agent works in production.',
    },
    {
      title: 'The Anatomy of a Good Question',
      platform: 'Digital Garden',
      url: 'https://venkateshdas.github.io/BeCurious/Writing--and--Thinking/The-Anatomy-of-a-Good-Question',
      topic: 'Systems Thinking',
      summary:
        'Why better problem framing is not a vocabulary exercise: a five-step protocol for spotting the exact operational gap and testing whether solving it changes anything real.',
    },
  ],

  education: [
    {
      degree: 'M.Sc. Digital Engineering',
      institution: 'Otto-von-Guericke University Magdeburg',
      period: 'Oct 2018 – Dec 2023',
      location: 'Magdeburg, Germany',
      grade: '1.9 (German scale)',
      focus: 'Natural Language Processing, Legal AI, Knowledge Engineering',
    },
    {
      degree: 'B.E. Electrical and Electronics Engineering',
      institution: 'Anna University',
      period: 'Apr 2013 – Apr 2017',
      location: 'Chennai, India',
    },
  ],

  skills: [
    {
      category: 'LLM and NLP',
      items: ['LLM agents', 'RAG / LightRAG', 'MCP / FastMCP', 'Document AI and OCR', 'Agent evaluation', 'PyTorch', 'HuggingFace', 'SpaCy'],
    },
    {
      category: 'Engineering',
      items: ['Python', 'TypeScript / React', 'SQL', 'FastAPI', 'Temporal', 'PostgreSQL / pgvector', 'OAuth 2.1'],
    },
    {
      category: 'Cloud and MLOps',
      items: ['Azure / AzureML', 'GCP / BigQuery', 'ClickHouse', 'Docker', 'Kubernetes', 'Helm', 'CI/CD', 'ONNX'],
    },
  ],

  languages: [
    { name: 'English', level: 'C1' },
    { name: 'German', level: 'A2' },
    { name: 'Tamil', level: 'C2' },
  ],

  recommendations: [
    {
      quote:
        'Venkatesh is a standout professional, combining a high degree of technical expertise with a remarkable collaborative spirit. His work consistently demonstrated a deep understanding of real-world application requirements — solving technical problems in ways that directly benefit business objectives.',
      author: 'Dara Dehghan',
      role: 'Principal Data Scientist & AI/ML Engineer',
      relationship: 'Managed Venkatesh directly at Insaas.ai',
      linkedInUrl: 'https://www.linkedin.com/in/daradehghan/',
    },
    {
      quote:
        'Mr. Murugadas has acquired in-depth knowledge of language artifact identification and mitigation in his thesis, which I think is an important skill for developing robust NLP systems. Because of his systematic way of working and his results, I have recommended him to several other students as a mentor.',
      author: 'Sabine Wehnert',
      role: 'Postdoc in Legal AI and Human-Centered Design',
      relationship: "Master's thesis advisor, Otto-von-Guericke University",
      linkedInUrl: 'https://www.linkedin.com/in/sabine-wehnert/',
    },
    {
      quote:
        'Venkatesh joined as the first employee of Twain. We collaborated on numerous tasks and he was always very communicative and efficient. The datasets he sent to me were well organised and easy to navigate, even for me as a non-technical team member.',
      author: 'Madeleine Ralph',
      role: 'Creating carbon-conscious content at Climatiq',
      relationship: 'Colleague at Twain Technology UG',
    },
  ],

  references: [
    {
      name: 'Dara Dehghan',
      role: 'Principal Data Scientist, Insaas.ai',
      linkedInUrl: 'https://www.linkedin.com/in/daradehghan/',
    },
    {
      name: 'Sabine Wehnert',
      role: 'Postdoc in Legal AI, Otto-von-Guericke University Magdeburg',
      linkedInUrl: 'https://www.linkedin.com/in/sabine-wehnert/',
    },
  ],
};
