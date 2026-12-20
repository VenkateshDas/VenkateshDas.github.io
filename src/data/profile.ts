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

export interface JourneyMilestone {
  id: string;
  period: string;
  chapter: string;
  badge: string;
  role: string;
  organization: string;
  organizationUrl?: string;
  location: string;
  reflection: string;
  summary: string;
  tags: string[];
  isCurrent?: boolean;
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

export interface PassionItem {
  title: string;
  description: string;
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
    substack: string;
    topmate: string;
  };
  resumeSummary: string;
  coordinates: DossierCoordinate[];
  valueProps: ValueProp[];
  careerJourney: JourneyMilestone[];
  impactMetrics: ImpactMetric[];
  experience: ExperienceItem[];
  projects: ProjectItem[];
  writing: WritingItem[];
  passions: PassionItem[];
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
    substack: 'https://venkateshdas.substack.com',
    topmate: 'https://topmate.io/venkatesh_murugadas/',
  },
  resumeSummary:
    'AI & Forward Deployed Engineer with 5+ years of production experience shipping 0-to-1 enterprise LLM applications, multi-tenant AI agent platforms (MCP, Temporal, OAuth 2.1, LightRAG), fine-tuning workflows, and NLP pipelines across Azure, GCP, and Kubernetes. Combines embedded customer delivery with applied research, inference optimization (98% OCR cost cut, 85% CPU latency cut), and Responsible AI.',

  engagements: [
    {
      title: 'AI readiness & roadmap',
      description:
        'A sober review of where AI fits your department or company: data you hold, processes worth automating, risks, budget and sequencing.',
      outcome: 'A prioritised, costed roadmap your leadership can approve.',
    },
    {
      title: 'Forward Deployed AI & workflow automation',
      description:
        'Embedded 0-to-1 delivery for document-heavy operations (supplier validation, invoices, applications, case files, legal text) — the same Forward Deployed Engineer model I run in production at Hypatos, where LLM OCR cut document processing costs by 98%.',
      outcome:
        'A live, evaluated pilot shipped with your team and measured against current manual cost and speed.',
    },
    {
      title: 'Responsible AI audit',
      description:
        'Independent testing of models and datasets for hidden bias, shortcuts and failure modes, with explanations a non-technical reviewer can follow. Built on my legal-NLP thesis research.',
      outcome: 'An audit report with findings, risks and fixes.',
    },
    {
      title: 'Tamil & multilingual language AI',
      description:
        'Scoping and evaluating language technology for Tamil-speaking citizens: chat, search, summarisation and translation. I am a native Tamil speaker (C2) trained in NLP.',
      outcome: 'A feasibility and evaluation plan for Tamil-language services.',
    },
    {
      title: 'Training & capacity building',
      description:
        'Practical workshops for officers and engineering teams on LLMs, agents and safe AI use. Drawn from my university teaching and mentoring.',
      outcome: 'A team that can specify, buy and supervise AI work.',
    },
    {
      title: 'Technical advisory & vendor review',
      description:
        'Independent second opinion on AI proposals, tenders and architectures before you commit budget.',
      outcome: 'A written review with clear go / no-go reasoning.',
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
    { term: 'Open to', value: 'AI / FDE roles · Government · Advisory' },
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

  careerJourney: [
    {
      id: 'anna-university',
      period: '2013 – 2017',
      chapter: 'Foundations',
      badge: 'Chennai → Engineering Core',
      role: 'B.E. Electrical & Electronics Engineering',
      organization: 'Anna University',
      location: 'Chennai, India',
      reflection: 'Building analytical and systems engineering fundamentals.',
      summary:
        'Completed my undergraduate engineering degree, building the quantitative and problem-solving base that later led me toward machine learning.',
      tags: ['Systems Thinking', 'Mathematics', 'Engineering Foundations'],
    },
    {
      id: 'ovgu-foundations',
      period: '2018 – 2021',
      chapter: 'The Leap to Germany & Research',
      badge: 'OVGU Magdeburg · Open Source & Teaching',
      role: 'M.Sc. Digital Engineering · Teaching & Research Assistant',
      organization: 'Otto-von-Guericke University Magdeburg',
      location: 'Magdeburg, Germany',
      reflection:
        'Moving abroad to specialize in AI, teach students, and ship open-source research tools.',
      summary:
        'Assisted lectures in Human-Centred AI (NLP, Big Data, Time Series) under Prof. De Luca; built an RDF/SPARQL graph database and web UI for the open-source Open Energy Platform.',
      tags: ['NLP', 'Human-Centred AI', 'SPARQL / RDF', 'Teaching'],
    },
    {
      id: 'insaas',
      period: 'Apr – Dec 2021',
      chapter: 'Research Meets Production',
      badge: '96% faster · 85% lower latency',
      role: 'Data Scientist (Working Student)',
      organization: 'Insaas.ai',
      location: 'Munich, Germany · Remote',
      reflection: 'Learning how to make deep learning fast enough for real businesses.',
      summary:
        'Built a Transformer/LSTM Aspect-Based Sentiment Analysis pipeline that cut analysis time by 96%, reduced CPU inference latency by 85% via ONNX & quantization, and doubled (2x) data annotation efficiency.',
      tags: ['PyTorch', 'ONNX & Quantization', 'GCP', 'BigQuery'],
    },
    {
      id: 'twain',
      period: 'Dec 2021 – Jul 2023',
      chapter: 'Building 0→1 as First Employee',
      badge: 'First Employee · >95% LLM acceptance',
      role: 'Data Scientist (First Employee)',
      organization: 'Twain Technology UG',
      organizationUrl: 'https://www.twain.ai/',
      location: 'Berlin, Germany · Hybrid',
      reflection:
        'Stepping into full ownership — turning early prototypes into a production LLM product.',
      summary:
        "Joined as Twain's first employee; shipped Azure LLM and pattern-detection pipelines (GPT-4, BART) reaching >95% acceptance, curated >90%-accuracy proprietary datasets in AzureML, and built production MLOps.",
      tags: ['GPT-4 / BART', 'AzureML', 'Prompt Engineering', 'MLOps'],
    },
    {
      id: 'thesis',
      period: 'Jul – Dec 2023',
      chapter: 'Deepening Rigor & Mentorship',
      badge: 'M.Sc. 1.9 (German scale) · 15–20% drop uncovered',
      role: "Master's Thesis in Legal AI",
      organization: 'Otto-von-Guericke University Magdeburg',
      location: 'Magdeburg, Germany',
      reflection: 'Questioning why models fail — and mentoring fellow students along the way.',
      summary:
        'Uncovered hidden language artifacts causing 15–20% drops on COLIEE legal entailment, built data-augmentation mitigations and explainability tools, graduated with 1.9 (German scale), and mentored peers.',
      tags: ['Legal NLP', 'Bias Mitigation', 'Explainability', 'Mentorship'],
    },
    {
      id: 'hypatos',
      period: 'Apr 2024 – Present',
      chapter: 'Forward Deployed AI & Agent Platforms',
      badge: 'FDE & Platform · 98% OCR cost cut',
      role: 'AI Engineer (Forward Deployed & Platform)',
      organization: 'Hypatos',
      organizationUrl: 'https://www.hypatos.ai/',
      location: 'Berlin, Germany · Hybrid',
      reflection:
        'Embedding directly with enterprise teams to ship 0-to-1 AI products — then hardening them into multi-tenant platforms.',
      summary:
        'Led the LLM OCR migration cutting document OCR costs by 98%, embedded as Forward Deployed Engineer to ship Hypatos Validate 0-to-1 (cutting manual vendor review by 80%), and architected OAuth 2.1 multi-tenant security, 5x faster enterprise Connectors, and LLM cost optimization in Composer.',
      tags: ['Forward Deployed AI', 'LLM OCR', 'AI Agents & MCP', 'Temporal', 'OAuth 2.1', 'Multi-Tenancy'],
      isCurrent: true,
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
        'Forward Deployed & AI Platform Engineer shipping 0-to-1 enterprise finance products (Hypatos Validate), multi-tenant agent infrastructure (Composer), and LLM cost breakthroughs across EU, US, and China production clusters.',
      highlights: [
        'Led the benchmark study and production migration from Google OCR to LLM-based OCR with hallucination-retry guardrails, cutting document OCR costs by 98% and making high-volume agentic finance workflows economically viable at enterprise scale.',
        // TODO (Venkatesh): replace draft metrics (under 8 weeks, 50,000+ vendor records, 80%) with exact Validate figures
        'Embedded directly with enterprise finance teams as Forward Deployed Engineer to architect and ship Hypatos Validate from 0 to production in under 8 weeks (FastAPI, Temporal, PostgreSQL, React, Agno) — automating VAT, IBAN, LLM + web-search supplier verification, duplicate detection, and human-in-the-loop audit evidence across 50,000+ vendor records, cutting manual master-data review effort by 80% across EU and US data-residency clusters.',
        'Hardened the Composer MCP platform into an OAuth 2.1 protected resource server with strict cross-tenant isolation, eliminating identity-spoofing risk and unblocking enterprise security sign-offs for regulated European finance deployments.',
        // TODO (Venkatesh): replace draft metric (weeks to days / 5x faster) with exact onboarding figure
        "Architected Composer's unified Connectors platform, shared @hypatos/control-hub-ui shell, and production MCP integrations (per-user Microsoft OAuth SharePoint, Account Coding, and automated SharePoint-to-LightRAG Knowledge Base sync) — cutting enterprise integration onboarding from weeks to days (5x faster deployment) while keeping company knowledge continuously synchronized.",
        // TODO (Venkatesh): replace draft metrics (40% spend cut, >92% completion) with exact optimizer figures
        'Authored the Agent Optimization Framework and built a trace-verified workflow optimizer and Goal Mode verifier in Composer — reducing production LLM inference spend by 40% while raising autonomous multi-step workflow completion reliability past 92%.',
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
        'Applied production prompt engineering for GPT-based models achieving an 85%–90% human acceptance rate.',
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
        'Answers questions across complex PDFs with verified page citations and real extracted figure grounding using Docling, Agno, and pgvector.',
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
  ],

  writing: [
    {
      title: 'Dissecting Llama 4',
      platform: 'Substack',
      url: 'https://venkateshdas.substack.com/p/dissecting-llama-4',
      topic: 'Architecture',
      summary:
        'A technical walkthrough of the Llama 4 109B Mixture-of-Experts architecture, design trade-offs, and practical implications for applied AI engineers.',
    },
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

  passions: [
    {
      title: 'Responsible & Robust AI',
      description:
        'Auditing datasets for hidden shortcuts and bias, evaluating models beyond headline accuracy, and making Transformer predictions interpretable in high-trust domains like finance and law.',
    },
    {
      title: 'Applied GenAI & Advisory',
      description:
        'Partnering with startups and SMEs to evaluate AI readiness, scope pragmatic LLM and agent workflows, and optimize inference cost and latency for production.',
    },
    {
      title: 'Mentorship & Technical Writing',
      description:
        'Teaching Human-Centred AI, mentoring university thesis students, and turning dense model papers into clear, engineer-friendly essays on Substack.',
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
        'TensorFlow / Keras',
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
        'R',
        'FastAPI',
        'Temporal Workflows',
        'OAuth 2.1 & Multi-Tenant Security',
        'PostgreSQL / pgvector',
        'Docker',
        'Kubernetes',
        'Helm / CI-CD',
        'ONNX & Quantization',
        'MLOps & Testing',
        'Git',
        'Linux',
        'HTML / CSS / JavaScript',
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
        'Statistics & Data Analysis',
        'Power BI',
        'Applied Research & R&D',
        'Agile Delivery',
        'Cross-functional Collaboration',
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
