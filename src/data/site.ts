export interface WorkItem {
  role: string;
  company: string;
  companyUrl?: string;
  period: string;
  summary: string;
  stack: string;
}

export interface ProjectItem {
  name: string;
  summary: string;
  stack: string;
  linkLabel?: string;
  linkUrl?: string;
}

export interface PublicationItem {
  title: string;
  venue: string;
  year: string;
  linkUrl: string;
}

export interface LeadershipItem {
  org: string;
  role: string;
  period: string;
}

export const site = {
  name: 'purandhar reddy',
  tamilGreeting: 'வணக்கம்',
  location: 'bengaluru, india',
  role: 'software engineer · production platforms & ai',
  headline: 'building resilient distributed systems and applied ai.',
  intro:
    'currently engineering 12-microservice Go & NATS platforms and ClickHouse infrastructure at Cyware, while researching applied LLMs and systems in Rust.',
  email: 'purandhar@proton.me',
  resumeUrl: '/resume.pdf',

  nowPlaying: {
    track: 'munbe vaa',
    artist: 'a.r. rahman',
    url: 'https://open.spotify.com/search/munbe%20vaa%20ar%20rahman',
  },

  work: [
    {
      role: 'software engineer',
      company: 'Cyware',
      companyUrl: 'https://www.cyware.com',
      period: 'aug 2025 — present',
      summary:
        'migrated core SOC orchestration into 12 Go & NATS microservices, executed a zero-data-loss ClickHouse 24.8→26.8 migration, and raised SLA from 98% to 99.99%.',
      stack: 'Go · NATS · ClickHouse · PostgreSQL · ArgoCD',
    },
    {
      role: 'ai research intern',
      company: 'WSAI IIT Madras',
      companyUrl: 'https://wsai.iitm.ac.in',
      period: 'may — jul 2025',
      summary:
        'architected an agentic hybrid annotation system (36,000+ biomedical entities) and a 7-model Mixture-of-Experts PubMedBERT pipeline.',
      stack: 'Python · GPT-4o-mini · PubMedBERT · Optuna',
    },
    {
      role: 'junior associate intern',
      company: 'Virtusa',
      companyUrl: 'https://www.virtusa.com',
      period: 'dec 2024 — feb 2025',
      summary:
        'deployed FastAPI OCR & NER pipelines into client workflows, improving extraction accuracy by 21% and throughput by 17%.',
      stack: 'Python · FastAPI · OpenCV · NLP',
    },
    {
      role: 'data & ai analyst intern',
      company: 'Bintix',
      companyUrl: 'https://www.bintix.com',
      period: 'may — jul 2024',
      summary:
        'benchmarked 8 multimodal LLMs for enterprise data extraction, raising classification accuracy from 64% to 82%.',
      stack: 'PyTorch · RAG · Multimodal LLMs',
    },
  ] as WorkItem[],

  projects: [
    {
      name: 'bifrost',
      summary:
        'async, protocol-aware TCP failover proxy pooling warm connections across 3-replica ClickHouse and PostgreSQL clusters.',
      stack: 'Rust · Tokio · Deadpool · PostgreSQL · ClickHouse',
      linkLabel: 'github',
      linkUrl: 'https://github.com/kol-mikaelson/Bifrost',
    },
    {
      name: 'valence',
      summary:
        'multi-threaded, Redis-compatible RESP in-memory cache engine with zero-copy buffers, sharded DashMap storage, and async TTL reaping.',
      stack: 'Rust · Tokio · DashMap · RESP',
      linkLabel: 'github',
      linkUrl: 'https://github.com/kol-mikaelson/valence',
    },
    {
      name: 'pixelbridge',
      summary:
        'zero-cloud E2EE macOS–Android ecosystem bridge over Bonjour/mDNS and USB-C with P-256 ECDHE & AES-256-GCM.',
      stack: 'Swift 6 · Kotlin · Jetpack Compose · AES-256-GCM',
      linkLabel: 'github',
      linkUrl: 'https://github.com/kol-mikaelson/pixelbridge',
    },
    {
      name: 'twill',
      summary:
        'browser-based code editor powered by Tree-sitter WebAssembly for incremental AST parsing and syntax highlighting.',
      stack: 'TypeScript · WebAssembly · Tree-sitter',
      linkLabel: 'github',
      linkUrl: 'https://github.com/kol-mikaelson/twill',
    },
    {
      name: 'biomedical ner slm',
      summary:
        'fine-tuned Qwen2.5-3B-Instruct on BioRED using SFT + GRPO, lifting strict F1 from 17.72% zero-shot to 80.00%.',
      stack: 'Python · PyTorch · Unsloth · TRL · GRPO',
    },
  ] as ProjectItem[],

  publications: [
    {
      title: 'Does Hate Transfer? Cross-Lingual Generalisation of Offensive Content Detection Across Indic Languages',
      venue: 'ACL Anthology · NLPAICS',
      year: '2026',
      linkUrl: 'https://aclanthology.org/2026.nlpaics-1.24/',
    },
    {
      title: 'Multimodal Transformer Architectures for Solar Flare Prediction: A Systematic Comparative Study',
      venue: 'Springer LNEE · PEIS',
      year: '2026',
      linkUrl: 'https://www.scrs.in/conference/peis2026',
    },
  ] as PublicationItem[],

  leadership: [
    {
      org: 'OWASP Student Chapter, IIIT Kottayam',
      role: 'chapter lead — regional CTFs & secure-dev workshops (100+ attendees)',
      period: '2024 — 2025',
    },
    {
      org: 'Google Developer Student Club, IIIT Kottayam',
      role: 'sub-lead — developer events & outreach for 350+ participants',
      period: '2023 — 2024',
    },
    {
      org: 'LitSoc Debate Club, IIIT Kottayam',
      role: 'club lead — parliamentary debate tournaments & mentorship',
      period: '2024 — 2025',
    },
  ] as LeadershipItem[],

  about: {
    facts: [
      { label: 'based in', value: 'Bengaluru, India' },
      { label: 'currently', value: 'Software Engineer at Cyware' },
      { label: 'education', value: 'B.Tech (Hons) CS, IIIT Kottayam ’26' },
      { label: 'focus', value: 'Distributed Systems, Go, Rust, Applied AI' },
      { label: 'languages', value: 'English, Telugu, Hindi, Tamil' },
    ],
    paragraphs: [
      'I’m a software engineer working on production platforms and distributed infrastructure at Cyware, where I build Go microservices, manage ClickHouse and PostgreSQL workloads, and focus on keeping high-throughput systems calm and resilient.',
      'Beyond backend and systems engineering in Go and Rust, I spend time on applied AI — designing agentic workflows, fine-tuning small language models with SFT and GRPO, and publishing peer-reviewed work in multilingual NLP and multimodal ML.',
      'I graduated with a B.Tech (Honors) in Computer Science from IIIT Kottayam, where I led the OWASP Student Chapter, co-organized GDSC events, and ran the parliamentary debate society.',
    ],
  },

  socials: [
    { label: 'github', href: 'https://github.com/kol-mikaelson' },
    { label: 'linkedin', href: 'https://linkedin.com/in/purandhar-reddy' },
    { label: 'email', href: 'mailto:purandhar@proton.me' },
  ],
};
