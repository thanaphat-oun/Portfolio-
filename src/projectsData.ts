export type BadgeType = 'B2C' | 'B2B' | 'INTERNAL' | 'INFRA';

export type ProjectStatusTone = 'shipped' | 'live' | 'mvp';

export interface HeroMetric {
  id: string;
  value: string;
  label: string;
  context: string;
}

export interface CaseStudyMetric {
  value: string;
  label: string;
  detail: string;
}

export interface FlowStep {
  step: string;
  title: string;
  detail: string;
}

export interface ProjectCaseStudy {
  metrics: CaseStudyMetric[];
  flowTitle: string;
  flowSteps: FlowStep[];
  behaviorSignal: string;
  productDecisions: string[];
  outcome: string;
}

export interface FeaturedProject {
  id: string;
  title: string;
  url?: string;
  urlLabel?: string;
  status: string;
  statusTone: ProjectStatusTone;
  role: string;
  summary: string;
  cardMetrics: { value: string; label: string }[];
  highlights: string[];
  recentProgress?: string;
  caseStudy: ProjectCaseStudy;
}

export interface ArchivedProject {
  id: number;
  badge: BadgeType;
  title: string;
  desc: string;
  features: string[];
  techStack: string;
  businessImpact?: string;
  strategy?: string;
  role?: string;
}

export interface CareerRole {
  id: string;
  company: string;
  location?: string;
  role: string;
  period: string;
  note?: string;
  bullets: string[];
}

export interface EarlierRole {
  id: string;
  company: string;
  role: string;
  period: string;
  note?: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  skills: string[];
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  period: string;
}

export const profileInfo = {
  fullName: 'Thanaphat Oungprasertporn (Jay)',
  shortName: 'Thanaphat (Jay)',
  headline: 'AI Product Manager | Business Growth & Conversion',
  location: 'Bangkok, Thailand',
  email: 'Thanaphat.oun@gmail.com',
  phoneDisplay: '(+66) 086-777-2951',
  phoneHref: '+66867772951',
  portfolioUrl: 'https://thanaphat-oun.netlify.app',
  portfolioDisplay: 'thanaphat-oun.netlify.app',
  linkedinUrl: 'https://www.linkedin.com/in/thanaphat-oun/',
  bio: 'AI Product Manager with over 5 years of experience turning AI tools, consumer web products, and FinTech platforms into commercial businesses that convert. I base roadmap, pricing, and UX/UI decisions on real user behavior, search intent, and funnel data rather than gut assumptions, connecting organic acquisition (SEO/AEO) directly to checkout conversion and revenue growth. MBA in Finance from NIDA and BA in Japanese Studies from KMITL.',
};

export const heroMetrics: HeroMetric[] = [
  {
    id: 'rev-growth',
    value: '16.9x',
    label: 'Monthly revenue growth',
    context: 'AstroNeko, Feb - Nov 2026',
  },
  {
    id: 'order-growth',
    value: '24.3x',
    label: 'Monthly order growth',
    context: '31 to 754/mo, 2,338 paid orders',
  },
  {
    id: 'organic-views',
    value: '57,000+',
    label: 'Monthly organic views',
    context: '#1 Google & AI Search, 0 ad spend',
  },
  {
    id: 'price-checks',
    value: '28,000+',
    label: 'Monthly price checks',
    context: 'TabienIndex, 81.5% exact lookups',
  },
];

export const careerTimeline: CareerRole[] = [
  {
    id: 'tabienindex-creator',
    company: 'TabienIndex (tabienindex.com)',
    location: 'Bangkok, Thailand',
    role: 'Creator, AEO/SEO & UX/UI Product Designer',
    period: '2026 - Present',
    bullets: [
      "Built and designed Thailand's #1 license plate price-index platform from 0 to 1, aggregating 21,469+ live listings updated daily from 20 websites.",
      'Achieved Rank #1 on Google Search and AI Search (AEO) using programmatic SEO, generating 57,000+ clean human views/month (99.2% human, 100% organic, zero ad spend) and 10,000+ monthly active users.',
      'Designed end-to-end UX/UI from instant lookup to multi-seller comparison, generating 28,000+ monthly price checks across 6,400+ unique plates (81.5% exact full-plate searches).',
    ],
  },
  {
    id: 'investic-ai-growth',
    company: 'INVESTIC Analytics Studio',
    location: 'Bangkok, Thailand',
    role: 'AI Product Manager (Consumer Growth, SEO & Conversion)',
    period: 'Dec 2025 - Nov 2026 (Completed)',
    bullets: [
      'Led AI product direction, organic search growth, and UX/UI for AstroNeko (mu.astroneko.com), ranking #1 on Google Search across all Thai Chinese fortune-telling keywords and attracting 168,509 total visitors.',
      'Redesigned pricing tiers, paywall placement, and checkout UX flows from funnel drop-off behavior, growing monthly revenue 16.9x and monthly orders 24.3x (from 31 to 754 orders/month; 2,338 total orders from 673 paying customers).',
      'Designed subscription plans, credit rules, and mobile checkout flows for AIS / MMT Direct Carrier Billing (DCB) across a 46-million-subscriber telecom network.',
    ],
  },
  {
    id: 'fynncorp-hop',
    company: 'FYNNCORP',
    role: 'Head of Product',
    period: 'Jul 2025 - Nov 2025',
    note: 'Company closed due to corporate restructuring',
    bullets: [
      'Scoped and designed an LLM-based Investor Relations assistant for SET listed-company filings.',
      'Defined data accuracy rules, prompt test cases, and release specs, shipping a working MVP in 5 months.',
    ],
  },
  {
    id: 'investic-fin',
    company: 'INVESTIC Analytics Studio',
    role: 'Product Manager (Financial Products)',
    period: 'Apr 2023 - Jul 2025',
    bullets: [
      'Led a Thai NLP social sentiment platform tracking retail investor discussions across Thai stock forums and social media.',
      'Conducted discovery and user interviews with 5+ listed companies and securities brokerages to tailor dashboard reports for their research teams.',
    ],
  },
];

export const earlierExperience: EarlierRole[] = [
  {
    id: 'retty',
    company: 'Retty (Thailand)',
    role: 'Business Development',
    period: 'Jun 2021 - Dec 2021',
  },
  {
    id: 'pirsquare',
    company: 'Pi R SQUARE',
    role: 'Software Business Analyst',
    period: 'Apr 2020 - Oct 2020',
  },
  {
    id: 'queueq',
    company: 'Queue Q (Thailand) Co., Ltd.',
    role: 'Business Development Manager (Bangkok & Tokyo)',
    period: 'Nov 2018 - Mar 2020',
    note: 'Supported investor due diligence for a THB 150M Series A+ round',
  },
];

export const featuredProjects: FeaturedProject[] = [
  {
    id: 'astroneko',
    title: 'AstroNeko',
    url: 'https://mu.astroneko.com',
    urlLabel: 'mu.astroneko.com',
    status: 'Shipped & Scaled (Feb - Nov 2026)',
    statusTone: 'shipped',
    role: 'AI Product Manager (Growth & Conversion)',
    summary:
      'Consumer AI astrology product ranked #1 on Google Search across Thai Chinese fortune-telling terms and scaled through behavior-led pricing, paywall, and checkout conversion.',
    cardMetrics: [
      { value: '16.9x', label: 'Monthly rev' },
      { value: '24.3x', label: 'Orders' },
      { value: '168,509', label: 'Visitors' },
    ],
    highlights: [
      'Rank #1 on Google Search across Thai Chinese fortune-telling terms (168,509 total visitors)',
      '16.9x monthly revenue growth and 24.3x monthly order volume growth (31 to 754 orders/month; 2,338 paid orders)',
      'AIS / MMT Direct Carrier Billing checkout across a 46M-subscriber telecom network',
    ],
    caseStudy: {
      metrics: [
        { value: '168,509', label: 'Total Visitors', detail: 'Feb - Nov 2026 (#1 Thai SEO terms)' },
        { value: '16.9x', label: 'Monthly Revenue', detail: 'Growth multiple across 10 months' },
        { value: '24.3x', label: 'Monthly Orders', detail: '31 to 754/mo (2,338 total, 673 buyers)' },
        { value: '46M', label: 'Telco Reach', detail: 'AIS / MMT Direct Carrier Billing flow' },
      ],
      flowTitle: 'Acquisition-to-Conversion Funnel & Checkout Architecture',
      flowSteps: [
        {
          step: '01',
          title: 'Organic SEO Entry',
          detail: 'Ranked #1 across Thai Chinese fortune-telling queries to drive high-intent traffic.',
        },
        {
          step: '02',
          title: 'Drop-Off Paywall UX',
          detail: 'Mapped exact funnel exit points and positioned paywalls around high-intent readings.',
        },
        {
          step: '03',
          title: 'Repeat Packaging',
          detail: 'Shifted from large upfront bundles to smaller repeat purchase options.',
        },
        {
          step: '04',
          title: 'Telco Checkout',
          detail: 'Designed credit rules, plans, and AIS / MMT Direct Carrier Billing flows.',
        },
      ],
      behaviorSignal:
        'Funnel tracking showed strong organic discovery and free AI reading engagement, but steep drop-offs when first-time visitors hit large upfront bundles. Rather than guessing on discounts, cohort and exit-step behavior showed buyers preferred smaller, specific readings they could come back and purchase repeatedly.',
      productDecisions: [
        'Structured Thai search-intent pages to capture organic demand, reaching #1 across target Thai Chinese fortune-telling terms.',
        'Replaced large upfront bundle paywalls with smaller repeat purchase options placed at key engagement and drop-off points.',
        'Designed subscription plans, credit rules, and mobile-first checkout UX for AIS / MMT Direct Carrier Billing across a 46-million-subscriber telecom network.',
        'Validated user flows and checkout copy through clickable prototypes before engineering sprints so teams shipped conversion changes cleanly.',
      ],
      outcome:
        'Scaled from 31 to 754 monthly orders (24.3x order growth, 2,338 total paid orders across 673 paying customers) and grew monthly revenue 16.9x across 168,509 total visitors between Feb and Nov 2026.',
    },
  },
  {
    id: 'tabienindex',
    title: 'TabienIndex',
    url: 'https://www.tabienindex.com',
    urlLabel: 'tabienindex.com',
    status: 'Live & Growing (2026 - Present)',
    statusTone: 'live',
    role: 'Creator, AEO/SEO & UX/UI Product Designer',
    summary:
      "Thailand's #1 vehicle license plate price-index and programmatic SEO/AEO platform, aggregating 21,469+ daily live listings from 20 websites with 100% organic traffic and zero ad spend.",
    cardMetrics: [
      { value: '57,000+', label: 'Views / mo' },
      { value: '28,000+', label: 'Checks / mo' },
      { value: '#1', label: 'Google & AEO' },
    ],
    highlights: [
      'Rank #1 on Google Search and AI Search (AEO) with 57,000+ clean human views/month (99.2% human, 0 ad spend)',
      '28,000+ monthly price checks across 6,400+ unique plates (81.5% exact full-plate searches) and 10,000+ MAU',
      'Aggregates 21,469+ live listings updated daily across 20 websites',
    ],
    recentProgress:
      'Connecting live multi-seller inventory directly to valuation results, refining LINE OA consultation conversion flows, filtering bots via Cloudflare WAF (99.2% human), and running daily GA4-to-Supabase sync via GitHub Actions.',
    caseStudy: {
      metrics: [
        { value: '57,000+', label: 'Clean Views / Mo', detail: '99.2% human, 100% organic, 0 ad spend' },
        { value: '28,000+', label: 'Price Checks / Mo', detail: '6,400+ unique plates (81.5% exact)' },
        { value: '21,469+', label: 'Live Listings', detail: 'Updated daily from 20 Thai websites' },
        { value: '#1', label: 'Google & AI Search', detail: '10,000+ monthly active users' },
      ],
      flowTitle: 'Programmatic SEO/AEO & Multi-Seller Conversion Flow',
      flowSteps: [
        {
          step: '01',
          title: 'Daily Market Sync',
          detail: 'Aggregates 21,469+ live listings daily across 20 sites into structured price ranges.',
        },
        {
          step: '02',
          title: 'SEO & AEO Pages',
          detail: 'Programmatic search-intent pages ranking #1 on Google Search and AI Search.',
        },
        {
          step: '03',
          title: 'Lookup & Compare UX',
          detail: 'Instant exact-plate lookup (81.5% of checks) connected to live seller comparison.',
        },
        {
          step: '04',
          title: 'Clean Data & Leads',
          detail: 'Cloudflare WAF bot filtering, daily GA4-to-Supabase sync, and LINE OA conversion.',
        },
      ],
      behaviorSignal:
        'Search logs and GA4 query behavior showed that 81.5% of visitors typed exact full license plate numbers rather than browsing generic categories, and scraper bots initially inflated traffic numbers. Users who checked a plate price immediately wanted live comparable listings and a fast way to message a dealer.',
      productDecisions: [
        'Built programmatic SEO and Answer Engine Optimization (AEO) page structures tailored to exact Thai license plate search intent.',
        'Designed the end-to-end UX/UI from instant plate lookup directly into live multi-seller comparison across 20 websites.',
        'Deployed Cloudflare WAF rules to filter bots and keep analytics 99.2% clean human traffic, backed by daily GA4-to-Supabase sync via GitHub Actions.',
        'Connected valuation pages directly into LINE OA consultation paths to convert high-intent lookups into commercial inquiries.',
      ],
      outcome:
        'Reached Rank #1 on Google Search and AI Search (AEO) with 57,000+ clean human views/month, 10,000+ monthly active users, and 28,000+ monthly price checks on zero ad spend.',
    },
  },
  {
    id: 'fynncorp-ir',
    title: 'FYNNCORP LLM Investor Relations Assistant',
    status: 'MVP Shipped (2025)',
    statusTone: 'mvp',
    role: 'Head of Product',
    summary:
      'RAG and LLM financial assistant built around SET listed-company filings with strict data accuracy rules and prompt evaluation test cases, shipped in 5 months.',
    cardMetrics: [
      { value: '5 Months', label: 'To MVP' },
      { value: 'SET', label: 'Filings scope' },
      { value: 'RAG+Eval', label: 'Accuracy QA' },
    ],
    highlights: [
      'Scoped and designed around SET listed-company filings for investor inquiries',
      'Defined data accuracy guardrails and repeatable prompt evaluation tests',
      'Delivered a working AI financial assistant MVP in 5 months',
    ],
    caseStudy: {
      metrics: [
        { value: '5 Months', label: 'Delivery Speed', detail: 'From scoping to working MVP' },
        { value: 'SET', label: 'Data Domain', detail: 'Thai listed-company filings' },
        { value: 'RAG', label: 'Architecture', detail: 'Grounded financial retrieval' },
        { value: 'Eval Suite', label: 'Quality Gate', detail: 'Accuracy rules & prompt test cases' },
      ],
      flowTitle: 'Grounded SET Filings RAG & Prompt Evaluation Pipeline',
      flowSteps: [
        {
          step: '01',
          title: 'SET Filings Ingestion',
          detail: 'Indexed official listed-company disclosures and financial reports.',
        },
        {
          step: '02',
          title: 'Accuracy Rules',
          detail: 'Defined strict numeric grounding and citation rules to prevent hallucinated figures.',
        },
        {
          step: '03',
          title: 'Prompt Eval Suite',
          detail: 'Built repeatable test cases covering common investor relations questions.',
        },
        {
          step: '04',
          title: 'IR Assistant MVP',
          detail: 'Shipped a working conversational assistant for financial inquiries in 5 months.',
        },
      ],
      behaviorSignal:
        'In capital markets and Investor Relations, a single inaccurate financial figure breaks user trust immediately. Investors and IR teams needed quick answers from dense SET filings backed by verifiable numbers rather than ungrounded chat output.',
      productDecisions: [
        'Scoped the MVP tightly around verifiable SET listed-company filings to keep retrieval accuracy reliable.',
        'Authored explicit data accuracy rules, edge-case refusal behavior, and structured prompt test cases prior to release.',
        'Led specs and cross-functional milestones to ship a working MVP within 5 months.',
      ],
      outcome:
        'Delivered a working RAG/LLM Investor Relations assistant MVP in 5 months prior to company closure due to corporate restructuring.',
    },
  },
];

export const archivedProjects: ArchivedProject[] = [
  {
    id: 3,
    badge: 'B2B',
    title: 'Crypto Trading Platform',
    desc: 'Multi-exchange automated trading system for active traders with execution, risk controls, copy-trading, and portfolio analytics.',
    features: ['Multi-account execution (CCXT)', 'Hyperliquid native support', 'TP/SL risk management', 'Position tracking', 'Copy-trading', 'Discord trade alerts', 'Trading dashboard', 'Public market data API', 'Privy wallet integration', 'Trader CRM'],
    techStack: 'Python/FastAPI · React/Vite · Go · CCXT · Hyperliquid SDK · PostgreSQL · Recharts',
    businessImpact: 'Built for trading teams, financial analysts, and partner desks.',
    strategy: 'Unified fragmented exchange feeds into consistent trading pipelines.',
    role: 'BA',
  },
  {
    id: 4,
    badge: 'B2B',
    title: 'Commodities Analytics Dashboard',
    desc: 'Real-time commodities dashboard providing gold, silver, and forex market data alongside open interest signals and prediction market feeds.',
    features: ['Live gold / silver prices', 'Open Interest analytics', 'MetaTrader data feed', 'Backtesting notebooks', 'Polymarket integration', 'Price alerts', 'Interactive charting', 'Swagger API docs'],
    techStack: 'Go/Fiber · React/Vite · Tailwind · MetaTrader API · Jupyter notebooks · PostgreSQL',
    businessImpact: 'Supported trading desks needing real-time quantitative market views.',
    strategy: 'Delivered low-latency updates and tailored analytics views by user role.',
    role: 'BA',
  },
  {
    id: 14,
    badge: 'B2B',
    title: 'Stock Analysis Platform',
    desc: 'Market summary and stock alert system providing market-breadth snapshots, top movers, and historical signal reliability.',
    features: ['Market Summary (Daily Overview, Top Movers)', 'Advancer/Decliner Distribution (13-band buckets)', 'Top Turnover Float ranking', 'Stock Alert Detection & Stats (RRR, Expected Return)', 'Alert Plots (Avg return curve, SD bands)', 'Multi-timeframe OHLCV Data'],
    techStack: 'Go/Fiber · GORM · Swagger · MySQL · TimescaleDB · PostgreSQL · Parquet · Python · React/Vite · TypeScript · Recharts',
    businessImpact: 'Gave traders and analysts clear visibility into market breadth and signal performance.',
    strategy: 'Combined OHLCV market feeds and alert history into a fast web dashboard.',
    role: 'PM',
  },
  {
    id: 11,
    badge: 'B2B',
    title: 'Thai NLP & Sentiment Analysis',
    desc: 'Social sentiment tracking platform for Thai capital markets, monitoring retail investor discussions across forums and social channels.',
    features: ['Real-time sentiment tracking', 'Investor insights dashboard', 'Social media aggregation'],
    techStack: 'Python · Thai NLP · React',
    businessImpact: 'Built partnerships and tailored dashboards for 5+ listed companies and securities brokerages.',
    strategy: 'Turned unstructured Thai retail investor chatter into clear research reports.',
    role: 'PM',
  },
  {
    id: 7,
    badge: 'INTERNAL',
    title: 'Chatbot Analytics Dashboard',
    desc: 'Internal review tool for AI chatbot logs, measuring user engagement, intent themes, token spend, and knowledge gaps.',
    features: ['Volume & DAU/MAU metrics', 'Conversation depth analysis', '13-theme intent breakdown', 'Drop-off funnel', 'Token cost calculator', 'Sentiment scoring', 'Knowledge gap detection', 'Thai / EN keyword analysis'],
    techStack: 'Standalone HTML · Inline SVG charts · Node.js scripts · JSON metrics pipeline',
    businessImpact: 'Used by internal ops and product teams to audit chatbot quality and cost.',
    strategy: 'Kept analysis offline-first and lightweight for private log reviews.',
    role: 'PM & Builder',
  },
  {
    id: 8,
    badge: 'INTERNAL',
    title: 'Backoffice & Ops',
    desc: 'Internal management tools providing shared admin, CRM, and web operations across product lines.',
    features: ['User & account management', 'Internal reporting', 'Cross-product CRM', 'Marketing website', 'Leaderboard', 'AI response inspection'],
    techStack: 'Go/Fiber · Next.js · TypeScript · Tailwind',
    businessImpact: 'Used daily by internal operations and business teams.',
    strategy: 'Replaced scattered spreadsheets and separate tools with one shared admin hub.',
    role: 'PM & Builder',
  },
  {
    id: 13,
    badge: 'INTERNAL',
    title: 'Enterprise HR & Ops Tools',
    desc: 'Serverless digital forms and internal operations portal that replaced manual paper-based HR workflows.',
    features: ['Automated Check-ins & Daily Digests', 'KPI Tracking & Org Dashboard', 'Kanban Task & Project Boards', 'HR Requests & Approval Workflows', 'Performance & Role Management', 'Company Announcements & Push Sync'],
    techStack: 'Serverless Functions · React · Document Generation',
    businessImpact: 'Supported HR teams managing high-volume internal requests and approvals.',
    strategy: 'Cut out paper bottlenecks, manual data entry errors, and slow sign-offs.',
    role: 'PM & Builder',
  },
  {
    id: 6,
    badge: 'INFRA',
    title: 'Core Financial Data Layer',
    desc: 'Shared financial data aggregation service that normalizes multi-source market feeds for downstream products.',
    features: ['Multi-source market data ingestion', 'Crypto on-chain data', 'Stock & gold feeds', 'Scheduled cron pipelines', 'Backtesting & strategy analysis', 'TimescaleDB time-series', 'Analytics API', 'Data visualization UI'],
    techStack: 'Go · Python · Jupyter notebooks · MySQL · TimescaleDB · React/Vite',
    businessImpact: 'Provided a consistent data source across trading and analytics apps.',
    strategy: 'Standardized inconsistent formats from multiple market data vendors.',
    role: 'PM',
  },
  {
    id: 9,
    badge: 'INFRA',
    title: 'Agentic AI Layer',
    desc: 'Shared AI workflow layer supporting multi-step prompts and automated tasks across internal and consumer products.',
    features: ['LangGraph workflows', 'Prompt versioning', 'Social signal processing', 'LLM fine-tuning', 'Prototype agent variants'],
    techStack: 'Python · LangGraph · FastAPI · PostgreSQL · Redis',
    businessImpact: 'Let product teams reuse tested prompt flows instead of rebuilding from scratch.',
    strategy: 'Centralized prompt management and multi-step LLM routing in one service.',
    role: 'PM',
  },
  {
    id: 10,
    badge: 'INFRA',
    title: 'Platform Infrastructure',
    desc: 'Shared infrastructure setup handling database migrations, container deployment, and notification routing across products.',
    features: ['DB schema migrations', 'Terraform IaC', 'Event notification routing', 'Load testing', 'Copy-trade infrastructure'],
    techStack: 'HCL / Terraform · PLpgSQL · Go · Docker / Kubernetes · Python',
    businessImpact: 'Kept releases consistent and reliable across multiple engineering teams.',
    strategy: 'Standardized deployment and migration workflows across shared services.',
    role: 'PM',
  },
];

export const skillGroups: SkillGroup[] = [
  {
    id: 'ai-product-conversion',
    title: 'AI Product & Commercial Conversion',
    skills: [
      '0-to-1 AI Product Delivery',
      'LLM & RAG Applications',
      'Thai NLP',
      'Prompt Design & Evaluation',
      'Pricing & Paywall Testing',
      'Unit Economics (ARPU, LTV, CAC, Retention)',
      'Mobile & Telco Checkout (DCB, PromptPay)',
      'Roadmap & Backlog (RICE / MoSCoW)',
      'B2B & Enterprise Stakeholder Management',
      'Agile / Scrum (Jira, Confluence)',
    ],
  },
  {
    id: 'aeo-seo-growth',
    title: 'AEO, SEO & Data-Driven Growth',
    skills: [
      'Answer Engine Optimization (AEO / AI Search)',
      'Programmatic & Technical SEO',
      'Search Intent Architecture',
      'Google Analytics (GA4)',
      'Google Search Console',
      'Conversion Rate Optimization (CRO)',
      'Funnel & Drop-Off Analysis',
      'LINE OA & LIFF Growth Flows',
    ],
  },
  {
    id: 'ux-ui-design',
    title: 'UX/UI & Product Design',
    skills: [
      'End-to-End UX/UI Design',
      'User Flows & Information Architecture',
      'Interactive Wireframing & Clickable Prototyping',
      'Figma',
      'Design Systems',
      'User Interviews & Usability Testing',
    ],
  },
  {
    id: 'web-technical',
    title: 'Web & Technical Fluency',
    skills: [
      'Next.js',
      'React',
      'TypeScript',
      'Tailwind CSS',
      'HTML/CSS',
      'Python',
      'Supabase',
      'SQL',
      'REST APIs',
      'Cloudflare WAF',
      'GitHub Actions',
    ],
  },
];

export const educationList: EducationItem[] = [
  {
    id: 'nida',
    institution: 'National Institute of Development Administration (NIDA)',
    degree: 'MBA in Finance',
    period: '2016 - 2018',
  },
  {
    id: 'kmitl',
    institution: "King Mongkut's Institute of Technology Ladkrabang (KMITL)",
    degree: 'BA in Japanese Studies',
    period: '2009 - 2012',
  },
];
