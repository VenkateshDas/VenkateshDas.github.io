export interface Highlight {
  lead: string;
  detail: string;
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
  bullets: string[];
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

export interface Profile {
  name: string;
  publicLocation: string;
  email: string;
  portrait: { webp: string; jpg: string; alt: string };
  links: { linkedin: string; github: string };
  resumeSummary: string;
  experience: ExperienceItem[];
  projects: ProjectItem[];
  education: EducationItem[];
  skills: SkillGroup[];
  languages: LanguageItem[];
}

export const profile: Profile = {
  name: 'Venkatesh Murugadas',
  publicLocation: 'Berlin & Magdeburg, Germany',
  email: 'venkatesh.murugadass@outlook.com',
  portrait: {
    webp: '/venkatesh-portrait.webp',
    jpg: '/venkatesh-portrait.jpg',
    alt: 'Venkatesh Murugadas smiling in glasses and dark overshirt',
  },
  links: {
    linkedin: 'https://www.linkedin.com/in/venkatesh-murugadas/',
    github: 'https://github.com/VenkateshDas',
  },
  resumeSummary:
    'I take AI agents and LLM products from a customer’s problem to production, working directly with the people who use them. In industry since 2021: first employee at Twain, now building the enterprise agent platform at Hypatos. My master’s research was on why language models pass tests for the wrong reasons.',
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
    },
    {
      id: 'twain',
      company: 'Twain Technology UG',
      companyUrl: 'https://www.twain.ai/',
      role: 'Founding Data Scientist',
      employmentNote: 'Full-time',
      period: 'Dec 2021 – Jul 2023',
      location: 'Berlin, Germany · Hybrid',
      summary: 'Founding Data Scientist. Built the language-model pipelines, training datasets, and tests behind AI email drafting.',
      highlights: [
        { lead: 'Turned early LLM prototypes into a product customers adopted', detail: 'built and deployed pattern detection and LLM pipelines (GPT-4, BART) on Azure; customers accepted over 95% of outputs.' },
        { lead: 'Owned training data and releases', detail: 'built proprietary datasets from user data in AzureML and Azure Data Lake, and set up the testing and MLOps pipelines.' },
      ],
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
      bullets: [
        'Built a 42-question adversarial test for legal reasoning. Five Transformers lost 5 to 26 accuracy points against the standard COLIEE 2022 test.',
        'Tested data augmentation as a fix, and used explainability methods to inspect what the models relied on.',
      ],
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
};
