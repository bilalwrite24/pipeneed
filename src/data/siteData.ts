export interface HeroNode {
  id: string;
  label: string;
  shortDesc: string;
  detail: string;
  deliverable: string;
  x: number;
  y: number;
  accent: 'gold' | 'blue' | 'cyan';
}

export const HERO_NODES: HeroNode[] = [
  {
    id: 'market-research',
    label: 'Market Research',
    shortDesc: 'ICP mapping & market sizing',
    detail:
      'We define exact firmographics, buyer personas, technology stack signals, and geographic priorities across US, UK, Canadian, Australian, and global markets.',
    deliverable: 'Structured ICP brief & account universe',
    x: 112,
    y: 96,
    accent: 'cyan',
  },
  {
    id: 'ai-intelligence',
    label: 'AI Intelligence',
    shortDesc: 'Signal synthesis & scoring',
    detail:
      'AI-assisted research workflows enrich every target account with hiring triggers, funding shifts, product launches, and leadership changes before human review.',
    deliverable: 'Scored & human-verified account dossier',
    x: 344,
    y: 80,
    accent: 'blue',
  },
  {
    id: 'target-accounts',
    label: 'Target Accounts',
    shortDesc: 'Decision-maker mapping',
    detail:
      'We identify relevant buying committees — VPs, C-suite executives, security leads, and technical buyers — aligned with each account’s operational context.',
    deliverable: 'Verified decision-maker contact sheets',
    x: 228,
    y: 204,
    accent: 'gold',
  },
  {
    id: 'sales-automation',
    label: 'Sales Automation',
    shortDesc: 'Connected GTM workflows',
    detail:
      'Research outputs route directly into CRM fields, outreach sequences, and team review queues so reps spend time selling instead of copying spreadsheets.',
    deliverable: 'Automated CRM & outreach pipelines',
    x: 114,
    y: 318,
    accent: 'blue',
  },
  {
    id: 'pipeline-growth',
    label: 'Pipeline Growth',
    shortDesc: 'Qualified conversations',
    detail:
      'Consistent feedback loops measure reply quality, buyer objections, and segment fit — turning raw market signals into an accountable, scalable growth engine.',
    deliverable: 'Transparent reporting & iteration loop',
    x: 348,
    y: 318,
    accent: 'gold',
  },
];

export const HERO_EDGES: Array<[string, string]> = [
  ['market-research', 'ai-intelligence'],
  ['market-research', 'target-accounts'],
  ['ai-intelligence', 'target-accounts'],
  ['target-accounts', 'sales-automation'],
  ['target-accounts', 'pipeline-growth'],
  ['sales-automation', 'pipeline-growth'],
  ['ai-intelligence', 'pipeline-growth'],
];

export interface ProblemItem {
  number: string;
  title: string;
  summary: string;
  impact: string;
  iconKey: 'target' | 'search' | 'workflow';
}

export const PROBLEM_ITEMS: ProblemItem[] = [
  {
    number: '01',
    title: 'Unfocused Prospecting',
    summary:
      'Outreach built from generic databases wastes sales capacity on accounts outside your ideal buyer profile, lowering relevance and straining domain reputation.',
    impact: 'High volume, low account fit',
    iconKey: 'target',
  },
  {
    number: '02',
    title: 'Incomplete Customer Intelligence',
    summary:
      'Reaching out without context on tech stack, leadership shifts, or active initiatives makes messages read like templates instead of informed business conversations.',
    impact: 'Weak timing & generic messaging',
    iconKey: 'search',
  },
  {
    number: '03',
    title: 'Manual & Disconnected Workflows',
    summary:
      'Research lives in scattered tabs, spreadsheets, and personal notes. Without connected GTM systems, follow-ups slip and insights never feed back into strategy.',
    impact: 'Slow execution & lost pipeline visibility',
    iconKey: 'workflow',
  },
];

export interface WorkflowStage {
  id: string;
  step: string;
  title: string;
  shortLabel: string;
  description: string;
  inputs: string;
  aiRole: string;
  humanCheck: string;
  output: string;
}

export const WORKFLOW_STAGES: WorkflowStage[] = [
  {
    id: 'icp',
    step: '01',
    title: 'ICP Research',
    shortLabel: 'ICP Research',
    description:
      'Translating your positioning, deal profile, and best-fit market segments into crisp inclusion and exclusion criteria.',
    inputs: 'Service positioning, target regions, historical wins',
    aiRole: 'Pattern extraction & segment clustering',
    humanCheck: 'Senior strategist review of target fit rules',
    output: 'Documented ICP matrix & negative filters',
  },
  {
    id: 'account-intel',
    step: '02',
    title: 'Account Intelligence',
    shortLabel: 'Account Intel',
    description:
      'Building structured company profiles covering business model, offerings, growth posture, and technology indicators.',
    inputs: 'Company domains, public web sources, industry listings',
    aiRole: 'Structured summarization & attribute normalization',
    humanCheck: 'Spot-checking nuance and product relevance',
    output: 'Enriched target account database',
  },
  {
    id: 'decision-makers',
    step: '03',
    title: 'Decision-Maker Identification',
    shortLabel: 'Buyers',
    description:
      'Mapping the exact operational champions, technical evaluators, and executive sponsors behind each account.',
    inputs: 'Target accounts, buying committee role criteria',
    aiRole: 'Title classification & seniority mapping',
    humanCheck: 'Manual role verification for high-priority accounts',
    output: 'Multi-threaded contact roster per account',
  },
  {
    id: 'buying-signals',
    step: '04',
    title: 'Buying Signal Research',
    shortLabel: 'Signals',
    description:
      'Tracking observable business events such as leadership hires, compliance initiatives, expansion news, or tool adoption.',
    inputs: 'Public news, career postings, press updates',
    aiRole: 'Signal classification & timing summaries',
    humanCheck: 'Relevance filtering to discard noisy alerts',
    output: 'Context-backed outreach timing hooks',
  },
  {
    id: 'lead-scoring',
    step: '05',
    title: 'AI-Assisted Lead Scoring',
    shortLabel: 'Scoring',
    description:
      'Prioritizing prospects using transparent fit and intent rubrics so teams focus first on the strongest opportunities.',
    inputs: 'Account intel, contact role fit, signal strength',
    aiRole: 'Repeatable rubric scoring & rationale generation',
    humanCheck: 'Calibration reviews against sales feedback',
    output: 'Tiered priority queue with clear reasoning',
  },
  {
    id: 'personalized-outbound',
    step: '06',
    title: 'Personalized Outbound',
    shortLabel: 'Outbound',
    description:
      'Drafting concise, grounded messaging anchored in verified account context rather than superficial mail-merge variables.',
    inputs: 'Tiered accounts, signal briefs, core value proposition',
    aiRole: 'Drafting research-grounded message variations',
    humanCheck: 'Editorial tone, accuracy & compliance review',
    output: 'Ready-to-send multi-channel sequences',
  },
  {
    id: 'workflow-automation',
    step: '07',
    title: 'Sales Workflow Automation',
    shortLabel: 'Automation',
    description:
      'Connecting research, enrichment, scoring, CRM updates, and reporting into a repeatable operational pipeline.',
    inputs: 'Approved contacts, CRM schema, sequencing tools',
    aiRole: 'Automated data routing, formatting & alerts',
    humanCheck: 'Monitoring error logs, data hygiene & quality',
    output: 'End-to-end connected GTM system',
  },
];

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  iconKey: 'users' | 'brain' | 'cpu' | 'send' | 'sliders' | 'barChart';
  deliverables: string[];
  idealFor: string;
  engagementNote: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'lead-generation',
    number: '01',
    title: 'AI-Powered B2B Lead Generation',
    shortDescription:
      'Targeted prospect discovery and verified decision-maker sourcing built strictly around your ideal customer profile.',
    fullDescription:
      'We combine structured market research, Sales Navigator discovery, and AI-assisted enrichment to assemble clean, high-relevance prospect lists aligned with your revenue objectives across US, UK, Canada, Australia, and global markets.',
    iconKey: 'users',
    deliverables: [
      'Custom ICP definition & exclusion criteria',
      'Account sourcing & firmographic enrichment',
      'Senior decision-maker identification',
      'Quality-checked, deduplicated contact spreadsheets',
    ],
    idealFor: 'B2B SaaS, IT services, cybersecurity, and AI firms building targeted outbound pipelines.',
    engagementNote: 'Available as a focused pilot sprint or ongoing monthly research cadence.',
  },
  {
    id: 'sales-intelligence',
    number: '02',
    title: 'AI Sales Intelligence',
    shortDescription:
      'Deep account briefs, technology cues, and buying-signal monitoring so every conversation starts with real context.',
    fullDescription:
      'Before your team writes a single message, we synthesize company offerings, public initiatives, hiring triggers, and executive focus areas into concise briefs your sellers can act on immediately.',
    iconKey: 'brain',
    deliverables: [
      'Account-level executive research briefs',
      'Buying signal & trigger event tracking',
      'Competitor & market landscape snapshots',
      'Structured intelligence fields synced for outreach',
    ],
    idealFor: 'Founders and enterprise sales teams pursuing high-value or complex B2B accounts.',
    engagementNote: 'Delivered in structured tables or mapped directly into your CRM workspace.',
  },
  {
    id: 'gtm-engineering',
    number: '03',
    title: 'GTM Engineering & Automation',
    shortDescription:
      'Custom AI-assisted research and operational workflows that connect data sources, enrichment steps, and CRM routing.',
    fullDescription:
      'We design and assemble repeatable go-to-market systems using automation platforms, structured prompts, and APIs — removing repetitive spreadsheet work while keeping human verification checkpoints intact.',
    iconKey: 'cpu',
    deliverables: [
      'Workflow architecture & data flow mapping',
      'Automated research & enrichment pipelines',
      'CRM field hygiene & lead routing logic',
      'Documentation & team handover guides',
    ],
    idealFor: 'Growing technology companies outgrowing manual prospecting and ad-hoc spreadsheets.',
    engagementNote: 'Scoped around your existing tool stack with transparent ownership of built workflows.',
  },
  {
    id: 'outbound-systems',
    number: '04',
    title: 'Personalized Outbound Systems',
    shortDescription:
      'Research-backed email and LinkedIn outreach frameworks written for clarity, relevance, and respectful B2B engagement.',
    fullDescription:
      'We craft structured messaging angles linked directly to verified account context and buyer pain points, supported by sequence architecture and disciplined follow-up tracking.',
    iconKey: 'send',
    deliverables: [
      'Persona-specific messaging frameworks',
      'Context-anchored opening lines & sequences',
      'LinkedIn & email outreach coordination plan',
      'Reply categorization & iteration playbook',
    ],
    idealFor: 'Teams wanting thoughtful, non-spammy outbound messaging rooted in actual research.',
    engagementNote: 'Human-reviewed before launch; outcomes depend on market response and offer fit.',
  },
  {
    id: 'lead-scoring',
    number: '05',
    title: 'Lead Scoring & Qualification',
    shortDescription:
      'Transparent scoring models that separate strong-fit buying opportunities from low-priority noise.',
    fullDescription:
      'We establish objective fit and intent criteria tailored to your market, combining AI-assisted evaluation with written rationales so sales reps know exactly why an account is prioritized.',
    iconKey: 'sliders',
    deliverables: [
      'Weighted ICP fit & signal rubric',
      'AI-assisted account tiering workflow',
      'Written qualification rationale per account',
      'Disqualification flags & feedback tuning',
    ],
    idealFor: 'Sales leaders dealing with inconsistent lead quality across inbound and outbound lists.',
    engagementNote: 'Calibrated regularly against real discovery call outcomes and sales rep feedback.',
  },
  {
    id: 'pipeline-operations',
    number: '06',
    title: 'Pipeline Operations & Reporting',
    shortDescription:
      'Clean lead tracking, stage hygiene, and plain-language reporting to keep GTM execution visible and accountable.',
    fullDescription:
      'We organize prospect statuses, outreach activity, interested-lead handoffs, and weekly progress summaries into structured trackers and dashboards that give stakeholders clear visibility.',
    iconKey: 'barChart',
    deliverables: [
      'Centralized lead tracking & status architecture',
      'Interested-lead handoff & follow-up alerts',
      'Weekly activity & data quality summaries',
      'Workflow bottleneck audits & recommendations',
    ],
    idealFor: 'Founders and operations leads needing reliable visibility without bloated BI overhead.',
    engagementNote: 'Works with spreadsheet hubs, Airtable, Notion, or existing CRM pipelines.',
  },
];

export type ExperienceFilter =
  | 'All'
  | 'B2B Technology'
  | 'Cybersecurity & IT'
  | 'AI & Automation'
  | 'Digital Growth';

export interface ProjectExperience {
  id: string;
  name: string;
  industry: string;
  filterCategory: Exclude<ExperienceFilter, 'All'>;
  engagementLabel: string;
  scope: string[];
  summary: string;
}

export const EXPERIENCE_FILTERS: ExperienceFilter[] = [
  'All',
  'B2B Technology',
  'Cybersecurity & IT',
  'AI & Automation',
  'Digital Growth',
];

export const PROJECT_EXPERIENCES: ProjectExperience[] = [
  {
    id: 'propelmatch',
    name: 'PropelMatch',
    industry: 'B2B Technology & IT Services',
    filterCategory: 'B2B Technology',
    engagementLabel: 'Selected Project Experience',
    summary:
      'Supported structured prospect research, senior IT decision-maker mapping, and investor/company intelligence workflows.',
    scope: [
      'B2B prospect research',
      'Senior IT decision-maker identification',
      'LinkedIn Sales Navigator research',
      'Lead tracking and outreach support',
      'Investor and company research workflows',
    ],
  },
  {
    id: 'propelexperts',
    name: 'PropelExperts',
    industry: 'B2B Growth & Business Development',
    filterCategory: 'B2B Technology',
    engagementLabel: 'Selected Project Experience',
    summary:
      'Contributed hands-on B2B lead sourcing, interested-lead tracking, and clear reporting across outreach efforts.',
    scope: [
      'B2B lead generation',
      'Prospect research',
      'Interested-lead identification',
      'Lead tracking and reporting',
    ],
  },
  {
    id: 'ip-services-vciso',
    name: 'IP Services — vCISO',
    industry: 'Cybersecurity & IT Consulting',
    filterCategory: 'Cybersecurity & IT',
    engagementLabel: 'Selected Project Experience',
    summary:
      'Conducted targeted cybersecurity opportunity research to surface qualified proposal-related B2B prospects.',
    scope: [
      'Business prospect research',
      'Qualified proposal-related lead identification',
      'B2B opportunity research',
    ],
  },
  {
    id: 'bypasslines',
    name: 'Bypasslines',
    industry: 'AI Business Automation',
    filterCategory: 'AI & Automation',
    engagementLabel: 'Project Experience',
    summary:
      'Collaborated on solution concepts, AI-assisted ordering workflows, and market targeting research for business automation.',
    scope: [
      'AI Front Desk solution concept',
      'AI-powered ordering workflows',
      'Business targeting and market research',
    ],
  },
  {
    id: 'agamez-spa',
    name: 'Agamez Spa',
    industry: 'Beauty & Aesthetic Services',
    filterCategory: 'Digital Growth',
    engagementLabel: 'Selected Project Experience',
    summary:
      'Assisted with business messaging workflows, social platform integration, and digital marketing coordination.',
    scope: [
      'WhatsApp Business setup',
      'Business communication workflow',
      'Facebook and Instagram integration',
      'Digital marketing support',
    ],
  },
];

export interface ProcessStep {
  step: string;
  title: string;
  summary: string;
  details: string[];
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: '01',
    title: 'Discover',
    summary: 'Understand business goals, target market and ICP.',
    details: [
      'Align on commercial priorities, average deal context, and target geographies',
      'Audit existing prospect lists, CRM data, and outreach bottlenecks',
      'Document clear ICP inclusion rules and buying committee roles',
    ],
  },
  {
    step: '02',
    title: 'Design',
    summary: 'Build the research strategy and workflow architecture.',
    details: [
      'Define buying signals, enrichment attributes, and lead scoring rubrics',
      'Map how research, human verification, and outreach tools connect',
      'Agree on tracking structure, reporting cadence, and review checkpoints',
    ],
  },
  {
    step: '03',
    title: 'Engineer',
    summary: 'Develop and integrate AI-assisted systems.',
    details: [
      'Build structured data collection, enrichment, and AI summarization pipelines',
      'Set up tracking sheets, CRM fields, and personalized outreach frameworks',
      'Test sample batches with human review before scaling execution',
    ],
  },
  {
    step: '04',
    title: 'Optimize',
    summary: 'Monitor quality, review performance and improve workflows.',
    details: [
      'Evaluate prospect relevance, reply themes, and data accuracy regularly',
      'Refine targeting filters and messaging angles using real market feedback',
      'Document improvements so your GTM infrastructure grows sharper over time',
    ],
  },
];

export interface WhyPillar {
  title: string;
  description: string;
  iconKey: 'compass' | 'shieldCheck' | 'zap' | 'layers' | 'eye' | 'trendingUp';
}

export const WHY_PILLARS: WhyPillar[] = [
  {
    title: 'Research-Driven Execution',
    description:
      'Every list, brief, and outreach angle starts with deliberate market and account research — never blind scraping.',
    iconKey: 'compass',
  },
  {
    title: 'Human-Reviewed Intelligence',
    description:
      'AI accelerates discovery and synthesis, while human judgment checks context, accuracy, and relevance before delivery.',
    iconKey: 'shieldCheck',
  },
  {
    title: 'AI-Assisted Efficiency',
    description:
      'Structured AI workflows eliminate repetitive formatting and manual lookups so effort goes toward strategic buyer engagement.',
    iconKey: 'zap',
  },
  {
    title: 'Custom-Built Workflows',
    description:
      'Your ICP, sales cycle, and CRM setup differ from everyone else’s. We engineer processes around how your team actually sells.',
    iconKey: 'layers',
  },
  {
    title: 'Transparent Reporting',
    description:
      'Plain-language progress summaries, clean source tracking, and honest feedback on what the market is responding to.',
    iconKey: 'eye',
  },
  {
    title: 'Scalable Systems',
    description:
      'Documented workflows and reusable intelligence models designed to support steady growth as your market coverage expands.',
    iconKey: 'trendingUp',
  },
];

export interface TechCategory {
  category: string;
  description: string;
  examples: string[];
}

export const TECH_STACK_CATEGORIES: TechCategory[] = [
  {
    category: 'AI & LLMs',
    description: 'Research synthesis, structured extraction, signal classification, and draft assistance.',
    examples: ['Reasoning models', 'Structured prompting', 'Classification pipelines', 'Evaluation rubrics'],
  },
  {
    category: 'CRM Systems',
    description: 'Adapting cleanly to your existing pipeline stages, contact properties, and hygiene rules.',
    examples: ['Pipeline stage mapping', 'Custom property enrichment', 'Deduplication rules', 'Handoff tracking'],
  },
  {
    category: 'Sales Intelligence',
    description: 'Account discovery, buying committee identification, and public signal monitoring.',
    examples: ['LinkedIn Sales Navigator workflows', 'Firmographic research', 'Role & seniority verification', 'Trigger event tracking'],
  },
  {
    category: 'Automation',
    description: 'Connecting research steps, data transformations, review queues, and follow-up reminders.',
    examples: ['Webhook triggers', 'No-code & low-code orchestrators', 'Batch enrichment flows', 'Alert routing'],
  },
  {
    category: 'Data Research',
    description: 'Structured collection, validation, and normalization into clean, actionable datasets.',
    examples: ['Spreadsheet & database hubs', 'Domain & email hygiene', 'Competitive snapshots', 'Segmentation matrices'],
  },
  {
    category: 'APIs & Integrations',
    description: 'Reliable data exchange between research layers, CRM workspaces, and reporting tables.',
    examples: ['REST API connectors', 'JSON schema mapping', 'Custom scripts', 'Secure environment config'],
  },
];

export interface CaseStudyPlaceholder {
  id: string;
  slotLabel: string;
  sector: string;
  title: string;
  statusNote: string;
  sections: {
    context: string;
    systemBuilt: string;
    evidenceStatus: string;
  };
}

export const CASE_STUDY_PLACEHOLDERS: CaseStudyPlaceholder[] = [
  {
    id: 'cs-slot-1',
    slotLabel: 'Case Study Placeholder 01',
    sector: 'B2B SaaS / Technology',
    title: 'Verified GTM Workflow Documentation Pending',
    statusNote: 'Awaiting published client approval',
    sections: {
      context: 'Placeholder for verified challenge statement, target market scope, and starting workflow baseline.',
      systemBuilt: 'Placeholder for documented ICP research process, enrichment logic, and automation architecture.',
      evidenceStatus: 'No revenue, conversion rate, or pipeline statistics are published until verified evidence is approved.',
    },
  },
  {
    id: 'cs-slot-2',
    slotLabel: 'Case Study Placeholder 02',
    sector: 'Cybersecurity / IT Services',
    title: 'Verified Account Intelligence Study Pending',
    statusNote: 'Awaiting published client approval',
    sections: {
      context: 'Placeholder for buyer committee complexity, geographic focus, and qualification criteria.',
      systemBuilt: 'Placeholder for signal monitoring workflow, scoring rubric, and CRM integration notes.',
      evidenceStatus: 'Outcomes and testimonial quotes will only be added with written client verification.',
    },
  },
  {
    id: 'cs-slot-3',
    slotLabel: 'Case Study Placeholder 03',
    sector: 'AI & Automation',
    title: 'Verified Outbound Engine Study Pending',
    statusNote: 'Awaiting published client approval',
    sections: {
      context: 'Placeholder for market positioning, outbound objectives, and operational constraints.',
      systemBuilt: 'Placeholder for messaging framework, human review loop, and reporting setup.',
      evidenceStatus: 'Metrics remain intentionally unpublished rather than fabricated or estimated.',
    },
  },
];

export const CO_FOUNDER_PROFILE = {
  name: 'Bilal Iqbal',
  designation: 'Co-Founder, PIPENEED',
  linkedinLabel: 'linkedin.com/in/bilal-iqbal-jutt',
  linkedinUrl: 'https://www.linkedin.com/in/bilal-iqbal-jutt',
  bio: 'Bilal Iqbal is the Co-Founder of PIPENEED, focused on helping B2B, IT, SaaS, and AI companies identify the right decision-makers and build smarter growth systems through targeted research, sales intelligence, and AI-powered solutions.',
  expertise: [
    'B2B Lead Generation',
    'AI-Powered Sales Research',
    'Business Development',
    'GTM Strategy',
    'Digital Marketing & Automation',
  ],
};

export interface InsightArticle {
  id: string;
  category: string;
  readTime: string;
  title: string;
  summary: string;
  keyTakeaways: string[];
  body: string[];
}

export const INSIGHT_ARTICLES: InsightArticle[] = [
  {
    id: 'signal-first-prospecting',
    category: 'GTM Strategy',
    readTime: '4 min read',
    title: 'Why Signal-First Research Outperforms High-Volume Contact Lists',
    summary:
      'Replacing static list blasting with observable buying context protects domain trust and keeps sales conversations grounded in reality.',
    keyTakeaways: [
      'Start with a tightly defined ICP exclusion list before sourcing a single contact.',
      'Pair firmographic fit with at least one concrete business trigger or operational clue.',
      'Use human review to filter noisy AI-flagged alerts before messages go out.',
    ],
    body: [
      'Many B2B teams treat outbound volume as the primary lever for pipeline generation. When reply quality drops, the instinct is often to pull larger lists and increase sending cadence. In practice, that usually amplifies poor targeting and erodes credibility with decision-makers.',
      'A signal-first research model reverses the order. Before writing outreach, teams establish clear fit criteria alongside observable context — such as hiring patterns, product expansions, security compliance requirements, or leadership changes.',
      'AI makes it practical to gather and structure this context across dozens or hundreds of accounts consistently. Human review ensures the angle genuinely matters to the buyer rather than repeating awkward automated summaries.',
    ],
  },
  {
    id: 'human-in-the-loop-ai',
    category: 'Sales Intelligence',
    readTime: '5 min read',
    title: 'Designing Human-in-the-Loop AI Research Workflows',
    summary:
      'AI accelerates discovery and summarization, while clear verification gates prevent inaccurate claims from reaching senior B2B buyers.',
    keyTakeaways: [
      'Separate data extraction tasks from editorial judgment and messaging tone.',
      'Store source context alongside every AI-generated score or account summary.',
      'Audit small batches early before connecting any workflow to live sending tools.',
    ],
    body: [
      'Automated research workflows fail quietly when teams skip verification. An LLM can summarize a company page quickly, yet misinterpret a minor partnership as a flagship product or assign an outdated role to an executive.',
      'The most resilient GTM systems place structured checkpoints between stages: AI gathers, normalizes, and scores candidates against an explicit rubric, and reviewers verify edge cases and top-tier accounts before outreach begins.',
      'This approach preserves the speed advantages of automation without exposing your brand to embarrassing errors or generic messaging.',
    ],
  },
  {
    id: 'crm-hygiene-basics',
    category: 'Pipeline Operations',
    readTime: '4 min read',
    title: 'Structuring Clean Lead Handoffs Between Research and Sales',
    summary:
      'Good prospect data loses value when status labels, account notes, and follow-up ownership sit disconnected across scattered tools.',
    keyTakeaways: [
      'Keep status definitions mutually exclusive and understood across the whole team.',
      'Capture qualification rationale in plain text so reps grasp account context in seconds.',
      'Review feedback weekly so disqualified patterns refine the next research cycle.',
    ],
    body: [
      'A research engine only improves commercial performance if sellers trust the handoff. When a rep opens a new contact record and cannot tell why the account was selected, what signal triggered outreach, or what stage it belongs in, momentum stalls.',
      'Clean pipeline operations solve this with simple discipline: standardized status definitions, consistent field names, deduplicated records, and concise context notes attached directly to each priority account.',
      'Whether your team operates out of a full CRM or a structured tracker, disciplined feedback loops turn every week of outreach into sharper targeting for the next.',
    ],
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'industries',
    question: 'What industries do you serve?',
    answer:
      'We primarily support B2B SaaS, AI, cybersecurity, IT services, and software companies across the USA, UK, Canada, Australia, and international B2B markets. We also selectively support B2B service providers and digital growth projects where structured research and workflow systems add clear value.',
  },
  {
    id: 'gtm-engineering',
    question: 'What is AI-powered GTM engineering?',
    answer:
      'AI-powered GTM engineering combines ideal customer profiling, market and buying-signal research, structured data workflows, AI-assisted scoring, and connected sales automation. Instead of relying on disconnected spreadsheets and generic contact lists, we build repeatable systems that help your team reach relevant buyers with better context.',
  },
  {
    id: 'custom-workflows',
    question: 'Can you build custom AI research workflows?',
    answer:
      'Yes. Every engagement starts with your market, offer, and internal process. We design custom research briefs, enrichment sequences, scoring rubrics, and human-review checkpoints tailored to the exact decision-makers and industries you target.',
  },
  {
    id: 'existing-crm',
    question: 'Do you work with existing CRM systems?',
    answer:
      'Yes. We structure outputs to fit cleanly into your existing CRM stages, field definitions, or spreadsheet/tracker workspaces. We focus on clean data hygiene and practical integrations rather than forcing unnecessary software migrations.',
  },
  {
    id: 'small-pilot',
    question: 'Can we start with a small pilot?',
    answer:
      'Yes. Starting with a focused pilot sprint is often the smartest way to validate ICP criteria, data quality, research depth, and workflow fit before expanding into ongoing GTM operations.',
  },
  {
    id: 'guarantees',
    question: 'Do you guarantee leads or meetings?',
    answer:
      'No — we believe in being transparent. While we commit to rigorous research standards, verified targeting criteria, clean data delivery, and reliable workflow engineering, commercial outcomes such as reply rates, booked meetings, and closed revenue always depend on market response, offer positioning, pricing, timing, and ongoing sales execution.',
  },
];

export const INDUSTRY_OPTIONS = [
  'B2B SaaS',
  'AI & Machine Learning',
  'Cybersecurity',
  'IT Services & Consulting',
  'Software Development',
  'B2B Growth / Agency',
  'Other B2B / Services',
];

export const MONTHLY_GOAL_OPTIONS = [
  'Start with a focused pilot project',
  'Build a targeted B2B prospect database',
  'Set up AI-assisted research & scoring workflows',
  'Launch personalized outbound research support',
  'Improve CRM hygiene & pipeline reporting',
  'Not sure yet — recommend an approach',
];
