export interface ImpactMetric {
  value: string;
  label: string;
  context: string;
  href: string;
}

export interface DossierCoordinate {
  term: string;
  value: string;
}

export interface ValueProp {
  title: string;
  description: string;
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
  highlights: string[];
  tags: string[];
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

export interface Profile {
  engagements: Engagement[];
  engagementFormats: EngagementFormat[];
  name: string;
  role: string;
  headline: string;
  thesis: string;
  positioning: string;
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
  coordinates: DossierCoordinate[];
  valueProps: ValueProp[];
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
  headline: 'AI & Forward Deployed Engineer — LLMs, AI Agents & Production NLP',
  thesis:
    'From AI pilot to production, without the guesswork: built for finance, law and public services.',
  positioning:
    'AI & Forward Deployed Engineer in Germany shipping 0-to-1 enterprise AI products and multi-tenant agent platforms at Hypatos — including a 98% document OCR cost reduction via LLM OCR. Previously built production Transformer pipelines as first employee at Twain, cut Transformer CPU latency by 85% at Insaas.ai, and researched language artifacts in legal NLI datasets at Otto-von-Guericke University.',
  publicLocation: 'Berlin & Magdeburg, Germany',
  availability: 'Open to technical collaborations, advisory & research discussions',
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
    'AI & Forward Deployed Engineer with 5+ years of production experience shipping 0-to-1 enterprise LLM applications, multi-tenant AI agent platforms (MCP, Temporal, OAuth 2.1, LightRAG), fine-tuning workflows, and NLP pipelines across Azure, GCP, and Kubernetes. Combines embedded customer delivery with applied research, inference optimization (98% OCR cost cut, 85% CPU latency cut), and Responsible AI.',

  engagements: [
    {
      title: 'Forward Deployed AI delivery',
      description:
        'Embedded 0-to-1 delivery for document-heavy work (supplier validation, invoices, applications, case files, legal text), the way I work in production at Hypatos.',
      outcome: 'A live, evaluated pilot measured against your current cost and speed.',
    },
    {
      title: 'Responsible AI audit',
      description:
        'Testing models and datasets for hidden bias, shortcuts and failure modes, with explanations a non-technical reviewer can follow. Built on my legal-NLP thesis research.',
      outcome: 'An audit report with findings, risks and fixes.',
    },
    {
      title: 'Advisory & training',
      description:
        'A second opinion on where AI fits, on proposals and architectures before you commit budget, and practical workshops on LLMs and agents.',
      outcome: 'A clear go / no-go view and a team able to act on it.',
    },
  ],

  engagementFormats: [
    {
      name: 'Discovery call',
      duration: '30 minutes',
      description: 'We discuss your problem. You get an honest view on whether AI helps.',
    },
    {
      name: 'Assessment',
      duration: '2 – 4 weeks',
      description: 'Fixed-scope study with a written report and recommendation.',
    },
    {
      name: 'Pilot or advisory',
      duration: '2 – 6 months',
      description: 'Build and evaluate a pilot, or advise your team on a regular rhythm.',
    },
  ],

  coordinates: [
    { term: 'Location', value: 'Berlin & Magdeburg, Germany' },
    { term: 'Experience', value: '5+ yrs Production AI & FDE' },
    { term: 'Open to', value: 'Collaborations · Advisory · Research' },
  ],

  valueProps: [
    {
      title: 'Production LLMs & Multi-Tenant Agents',
      description:
        'End-to-end LLM pipelines, OAuth 2.1 MCP platforms, and Temporal agent workflows — proven at 98% lower OCR cost at Hypatos and >95% acceptance at Twain.',
    },
    {
      title: 'Fast, Practical NLP',
      description:
        'Models tuned for real latency and cost budgets, not just notebooks — cut review analysis time by 96% and CPU latency by 85%.',
    },
    {
      title: 'Honest Evaluation & Responsible AI',
      description:
        'Systematic testing that catches hidden dataset shortcuts and failure modes before deployment, paired with clear explainability.',
    },
    {
      title: 'Forward Deployed Ownership',
      description:
        'Embedded 0-to-1 delivery directly with enterprise and public-sector teams — iterating on live operational feedback and productizing field wins into durable platforms.',
    },
  ],

  impactMetrics: [
    {
      value: '98%',
      label: 'Lower document OCR cost',
      context: 'Hypatos · LLM OCR migration',
      href: '#exp-hypatos',
    },
    {
      value: '>95%',
      label: 'LLM acceptance rate',
      context: 'Twain · Azure production',
      href: '#exp-twain',
    },
    {
      value: '85%',
      label: 'Lower CPU latency',
      context: 'Insaas.ai · Quantization & ONNX',
      href: '#exp-insaas',
    },
    {
      value: '15–20%',
      label: 'Artifact drop uncovered',
      context: 'MSc Thesis · COLIEE Legal NLI',
      href: '#research',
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
      summary:
        'Shipping enterprise finance AI products and multi-tenant agent infrastructure, from customer problem to production.',
      highlights: [
        'Cut document OCR costs by 98% by benchmarking and leading the migration from Google OCR to LLM-based OCR, with retry guardrails against hallucinations.',
        'Shipped Hypatos Validate from zero to production in under 8 weeks as Forward Deployed Engineer: vendor verification (VAT, IBAN, web search, duplicate detection) with human review across 50,000+ records, cutting manual review effort by 80%.',
        'Hardened the Composer agent platform for regulated European finance with OAuth 2.1 and strict tenant isolation, and built its Connectors and MCP integrations, taking integration onboarding from weeks to days (5x faster).',
        'Authored the Agent Optimization Framework in Composer, reducing LLM inference spend by 40% and raising multi-step workflow completion past 92%.',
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
      highlights: [
        'Engineered and deployed pattern detection and Large Language Model (LLM) pipelines in Azure using Transformer-based models (GPT-4, BART), delivering over a 95% acceptance rate.',
        'Applied production prompt engineering to GPT-based models.',
        'Constructed high-quality proprietary training datasets from user data in AzureML and Azure Data Lake with over 90% accuracy, focused on data quality and cost savings.',
        'Developed robust testing and MLOps pipelines following software engineering best practices for scalable production integration.',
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
      highlights: [
        'Implemented an Aspect-Based Sentiment Analysis (ABSA) pipeline for online customer reviews using LSTMs and Transformer-based models, slashing analysis time by 96% without loss in performance.',
        'Optimized CPU inference latency for the production ABSA pipeline by 85% using quantization and ONNX.',
        'Enhanced data annotation efficiency by 2x by building an internal unsupervised ML tool for customer segmentation, eliminating manual data entry.',
        'Managed GCP-based data pipelines with BigQuery and SQL in collaboration with data engineering and sales teams.',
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
      highlights: [
        'Contributed to the Open Energy Platform open-source community, building an RDF/SPARQL graph database (Apache Jena Fuseki) and web CRUD interface for energy system researchers.',
        'Tutored "Knowledge Engineering and Digital Humanities" (Prof. De Luca) in the Human-Centred AI group, covering NLP, time series forecasting, big data visualization, and interdisciplinary project planning.',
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
          text: 'Hidden language shortcuts in legal NLI datasets caused 15–20% drops in deep learning performance.',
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
        'Researched and detected hidden language artifacts using mathematical models that caused a 15%–20% performance drop in deep learning models on the COLIEE Legal Textual Entailment task.',
        'Conducted large-scale experimentation across Transformer-based language models with systematic model version control.',
        'Implemented data augmentation mitigation strategies alongside model explainability techniques to interpret Transformer predictions.',
      ],
      tags: ['Legal NLP', 'Dataset Artifacts', 'Transformers', 'Explainability', 'Data Augmentation'],
    },
    {
      id: 'docuassist-rag',
      title: 'DocuAssist — Multimodal Agentic PDF RAG',
      subtitle: 'Open-Source AI System',
      period: '2025 – 2026',
      repoUrl: 'https://github.com/VenkateshDas/multimodal_agentic_rag',
      repoLabel: 'VenkateshDas/multimodal_agentic_rag',
      plainSummary:
        'Checks every quoted citation against the retrieved text before showing an answer, and returns the real figures from complex PDFs.',
      bullets: [
        'Built an end-to-end multimodal agentic RAG pipeline over PDFs with Docling layout parsing, pgvector hybrid retrieval, Agno agents, verified citations, and real figure grounding.',
      ],
      tags: ['Docling', 'Agno', 'pgvector', 'Next.js'],
    },
    {
      id: 'deep-research-agent',
      title: 'Deep Research Agent — Multi-Agent Pipeline',
      subtitle: 'Open-Source Agent Architecture',
      period: '2025 – 2026',
      repoUrl: 'https://github.com/VenkateshDas/deep-research-agent',
      repoLabel: 'VenkateshDas/deep-research-agent',
      plainSummary:
        'Runs parallel research subagents over self-hosted SearXNG web search with structured synthesis and a 20-query evaluation suite.',
      bullets: [
        'Engineered a parallel multi-agent web research system combining Agno orchestration, self-hosted SearXNG search, Chainlit streaming UI, and a 20-query automated evaluation suite.',
      ],
      tags: ['Multi-Agent', 'Agno', 'SearXNG', 'Eval Suite'],
    },
    {
      id: 'pulse-macos',
      title: 'Pulse — Native macOS System Monitor',
      subtitle: 'Native Product Engineering',
      period: '2025 – 2026',
      repoUrl: 'https://github.com/VenkateshDas/pulse',
      repoLabel: 'VenkateshDas/pulse',
      plainSummary:
        'Lightweight SwiftUI menu bar monitor tracking CPU, memory, disk, network, and battery in real time (340+ commits, 22 releases).',
      bullets: [
        'Designed and shipped a native macOS SwiftUI system monitor across 340+ commits and 22 automated releases with real-time CPU, memory, disk, network, and battery telemetry.',
      ],
      tags: ['SwiftUI', 'macOS', 'CI/CD', '22 Releases'],
    },
    {
      id: 'sparkbox',
      title: 'Sparkbox — Android Knowledge Capture',
      subtitle: 'Native Product Engineering',
      period: '2026',
      repoUrl: 'https://github.com/VenkateshDas/sparkbox',
      repoLabel: 'VenkateshDas/sparkbox',
      plainSummary:
        'Captures links, voice notes and files on the phone and turns them into a linked Obsidian knowledge base with recall cards.',
      bullets: [
        'Built a native Android app that captures links, voice notes and files offline and uses LLMs to turn them into a linked Obsidian knowledge base with recall cards.',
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
        'Why reliable production AI agents come from orchestration, verification, and evaluation harnesses rather than raw model swaps.',
    },
    {
      title: 'The Anatomy of a Good Question',
      platform: 'Digital Garden',
      url: 'https://venkateshdas.github.io/BeCurious/Writing--and--Thinking/The-Anatomy-of-a-Good-Question',
      topic: 'Systems Thinking',
      summary:
        'Framing the real operational gap before jumping to tools — a field guide for Forward Deployed AI and technical discovery.',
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
      category: 'AI & LLMs',
      items: [
        'Large Language Models (LLMs)',
        'AI Agents',
        'LLM OCR & Document AI',
        'Model Context Protocol (MCP / FastMCP)',
        'LightRAG / RAG',
        'Agent Optimization & Evaluation',
        'Agno',
        'LLM Fine-tuning',
        'Prompt Engineering',
        'Natural Language Processing',
        'Model Explainability',
        'Dataset Curation & Bias Mitigation',
        'PyTorch',
        'HuggingFace',
        'SpaCy',
        'scikit-learn',
      ],
    },
    {
      category: 'Engineering & MLOps',
      items: [
        'Python',
        'TypeScript / React',
        'SQL',
        'FastAPI',
        'Temporal Workflows',
        'OAuth 2.1 & Multi-Tenant Security',
        'PostgreSQL / pgvector',
        'Docker',
        'Kubernetes',
        'Helm / CI-CD',
        'ONNX & Quantization',
        'MLOps & Testing',
        'RDF / SPARQL',
      ],
    },
    {
      category: 'Data, Cloud & Practice',
      items: [
        'Forward Deployed Engineering (FDE)',
        '0-to-1 Product Delivery',
        'Microsoft Azure & AzureML',
        'Azure Data Lake',
        'Google Cloud Platform (GCP)',
        'BigQuery',
        'ClickHouse',
        'ETL & Data Pipelines',
        'Applied Research & R&D',
      ],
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
