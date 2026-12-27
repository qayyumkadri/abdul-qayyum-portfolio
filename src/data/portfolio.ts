// Portfolio copy is based on Abdul Qayyum Kadri's résumé and project notes.
export type Palette = { from: string; via: string; to: string; accent: string };
export type Metric = { value: string; label: string };

export const profile = {
  fullName: 'Abdul Qayyum Kadri',
  seriesName: 'Abdul Qayyum',
  seriesTag: 'THE SERIES',
  originalLabel: 'AN ABDUL QAYYUM ORIGINAL',
  role: 'AI & Data Solutions Architect',
  intro: 'I design Microsoft Fabric platforms and Power BI solutions for finance and operations, automate reporting, and help leaders measure AI adoption.',
  impactSummary: 'I helped procurement teams investigate anomalies and take action in one app, and gave managers automated weekly reports to track GitHub Copilot adoption.',
  resumeHeadline: 'Senior Microsoft Fabric Data Engineer & Power BI Developer',
  resumeSummary: 'Microsoft-certified senior data engineer and BI developer with nearly 6 years in enterprise analytics. Builds Fabric pipelines and governed Power BI models and uses AI for development and conversational analytics. Delivers operational and finance reporting for global teams.',
  location: 'Mumbai, India',
  availability: 'Open to senior opportunities worldwide',
  email: 'qayyumkadri78@gmail.com',
  links: { linkedin: 'https://www.linkedin.com/in/qayyum-kadri/' },
  resumePdf: '/assets/Abdul_Qayyum_Kadri_Resume.pdf',
  portrait: {
    src: '/assets/portrait-720.webp',
    srcSet: '/assets/portrait-420.webp 420w, /assets/portrait-720.webp 720w, /assets/portrait-1100.webp 1100w',
    alt: 'Portrait of Abdul Qayyum',
  },
  focus: ['Data Engineering', 'Financial Analytics', 'BI Performance', 'Conversational Analytics', 'AI Adoption Analytics', 'Reporting Automation'],
};

export const education = [
  {
    school: 'Narsee Monjee College',
    place: 'Mumbai',
    degree: 'Bachelor of Science in Information Technology',
    period: 'July 2017 – June 2020',
  },
];

export const experience = [
  {
    company: 'Agfa-Gevaert Group',
    role: 'Senior Microsoft Fabric Data Engineer / Data & Analytics Product Owner',
    period: 'July 2026 – Present',
    points: [
      'Develop end-to-end Microsoft Fabric analytics for global ICS stakeholders, from ingestion and transformation through semantic modeling and Power BI reporting.',
      'Track AI adoption across organizations and the enterprise using per-user GitHub Copilot usage data in Microsoft Fabric and Power BI. Automate weekly emails with the report and an Excel attachment for department managers.',
      'Develop ingestion and transformation workflows using Fabric Pipelines, Dataflow Gen2, Spark Notebooks, and SQL endpoints to support scheduled refreshes.',
      'Migrate SAP BEx shipping reporting to Power BI using SAP BAPIs, a Fabric medallion architecture, Dataflow Gen2, and a star schema. Carry over SAP business rules to show which shipments are on track or delayed.',
      'Translate stakeholder requirements into analytics product features, KPI definitions, and reporting solutions for operational decision-making.',
      'Built a Fabric procurement intelligence system from SAP purchase order data, using Claude-assisted modeling, DAX, a data agent, and a Fabric app with writeback and alerts. Trained stakeholders and managed access, deployments, and version control.',
    ],
  },
  {
    company: 'Teradata Finance',
    role: 'Senior Power BI Developer',
    period: 'August 2022 – June 2026',
    points: [
      'Delivered 20+ enterprise Power BI dashboards for FP&A, controllership, and leadership, supporting decisions across $300 million in revenue and cost data.',
      'Designed star and snowflake semantic models for 40M+ records and built 50+ DAX measures for P&L, variance, period trends, forecasts, and KPIs, improving financial insight accuracy by 30%.',
      'Integrated 10+ data sources with Power Query, reducing manual reconciliation by 40%. Optimized 100+ SQL queries and improved refresh times by 35%.',
      'Reduced report load time by 40% through DAX, report, and model optimization. Implemented RLS and OLS and managed Power BI Service workspaces.',
      'Delivered executive dashboards that identified $10–$15 million in annual cost-saving opportunities through spend and margin analysis.',
      'Achieved 99% reporting accuracy through validation and governance. Resolved 95% of defects before production through stakeholder UAT.',
      'Partnered with FP&A and leadership on financial planning and trained 30+ users, reducing ad hoc reporting requests by 25%.',
    ],
  },
  {
    company: 'Capgemini',
    role: 'Power BI Developer',
    period: 'March 2021 – August 2022',
    points: [
      'Built Jira-based Power BI dashboards and DAX KPIs, improving performance visibility by 20% and refresh speed by 25%.',
      'Optimized Power Query and Excel ETL, reducing data preparation time from two hours to under 45 minutes.',
      'Gathered requirements, analyzed gaps, and improved usability, increasing dashboard adoption and team satisfaction by 15%.',
    ],
  },
];

const crimson: Palette = { from: '#24060b', via: '#6e0d1d', to: '#09070a', accent: '#ff3d5a' };
const amber: Palette = { from: '#1c1003', via: '#6b3c06', to: '#0a0806', accent: '#ffb547' };
const ocean: Palette = { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' };
const violet: Palette = { from: '#120822', via: '#3d1a6e', to: '#07060c', accent: '#b98bff' };
const jade: Palette = { from: '#03150f', via: '#0d5a40', to: '#050a08', accent: '#46e3a8' };

export type Project = {
  id: string;
  title: string;
  year: string;
  genre: string;
  logline: string;
  stack: string[];
  build: string[];
  features: string[];
  metrics: Metric[];
  github?: string;
  palette: Palette;
  motif: 'shield' | 'flow' | 'tenants';
};

export const projects: Project[] = [
  {
    id: 'procurement-intelligence',
    title: 'Procurement Intelligence System',
    year: '2026 – Present',
    genre: 'Agfa-Gevaert Group • AI-Assisted Procurement Analytics',
    logline: 'A Microsoft Fabric solution that uses SAP purchase order data to help procurement teams investigate anomalies, answer questions, and act from one app.',
    stack: ['SAP Purchase Orders', 'Microsoft Fabric', 'Fabric Pipelines', 'Notebooks', 'Claude', 'Power BI Authoring MCP', 'Power BI', 'DAX', 'Fabric Data Agent', 'Fabric App'],
    build: [
      'Ingested selected SAP purchase order data into Bronze. Used a CSV control file to determine what to ingest, with a master pipeline orchestrating the child pipelines.',
      'Used Fabric notebooks to transform the selected records through Silver and Gold and prepare the data for procurement reporting.',
      'Used Claude with the Power BI authoring MCP to explore the data and investigate anomalies. Created reusable Claude skills based on Agfa’s procurement rules to guide the semantic model and DAX measures.',
      'Built a Fabric data agent and integrated a chatbot for questions about the report. Delivered the report in a Fabric app with writeback for follow-up actions and alerts.',
      'Trained stakeholders to adapt the Fabric app to their needs. Managed access, the deployment pipeline, and version control.',
    ],
    features: [
      'CSV-controlled SAP purchase order ingestion',
      'Bronze, Silver, and Gold layers in Fabric',
      'Claude skills for procurement rules, semantic modeling, and DAX',
      'Conversational analytics with a Fabric data agent and chatbot',
      'Fabric app with report viewing, writeback, and alerts',
      'Stakeholder training, access management, and governed releases',
    ],
    metrics: [],
    palette: violet,
    motif: 'flow',
  },
  {
    id: 'fabric-copilot-analytics',
    title: 'GitHub Copilot Usage Analytics',
    year: '2026 – Present',
    genre: 'Agfa-Gevaert Group • AI Adoption Analytics',
    logline: 'Power BI reports and automated weekly emails help department managers track how their teams adopt GitHub Copilot.',
    stack: ['GitHub Copilot API', 'PySpark', 'Microsoft Fabric', 'OneLake', 'Lakehouse', 'Delta Lake', 'Direct Lake', 'Power BI', 'Power Automate', 'Excel'],
    build: [
      'Used PySpark to fetch per-user usage data from the GitHub Copilot API and consolidate it in Lakehouse Delta tables in OneLake.',
      'Built a Direct Lake Power BI report for reviewing usage over the past month and by quarter, with organization- and enterprise-level views.',
      'Used Power Automate to email department managers each week with the Power BI report and an Excel attachment so they could monitor their teams’ usage.',
    ],
    features: [
      'Per-user Copilot usage history',
      'Past-month and quarterly usage views',
      'Organization- and enterprise-level reporting',
      'Weekly manager emails with the Power BI report and an Excel attachment',
    ],
    metrics: [],
    palette: crimson,
    motif: 'flow',
  },
  {
    id: 'sap-shipping-analytics',
    title: 'SAP Shipping Analytics',
    year: '2026 – Present',
    genre: 'Agfa-Gevaert Group • BEx to Power BI',
    logline: 'A migration from SAP BEx to Power BI that carries over SAP business rules and shows whether shipments are on track or delayed.',
    stack: ['SAP BEx', 'SAP BAPIs', 'Microsoft Fabric', 'Dataflow Gen2', 'Power BI'],
    build: [
      'Evaluated raw SAP tables and SAP BAPIs as source options. Chose BAPIs and organized the shipping data in a Fabric medallion architecture.',
      'Used Dataflow Gen2 to clean the data and standardize column names. Built a star schema for the Power BI model.',
      'Carried over the SAP business rules used to assess delivery timing so Power BI could show whether each shipment was on track or delayed.',
    ],
    features: [
      'SAP BAPI data integration',
      'Medallion architecture in Microsoft Fabric',
      'Star schema for shipping analytics',
      'On-track or delayed shipment status',
    ],
    metrics: [],
    palette: jade,
    motif: 'shield',
  },
  {
    id: 'enterprise-finance-bi',
    title: 'Enterprise Finance Analytics',
    year: '2022 – 2026',
    genre: 'Teradata Finance • FP&A Reporting',
    logline: 'Power BI dashboards and semantic models for finance leaders to track performance, spending, and forecasts.',
    stack: ['Power BI', 'DAX', 'SQL', 'Power Query', 'Star and snowflake schemas', 'RLS / OLS'],
    build: [
      'Designed semantic models supporting over 40 million records and built DAX measures for P&L, variance, trends, forecasts, and KPIs.',
      'Optimized DAX, reports, and models to reduce report load time. Improved refresh times by tuning SQL queries and reduced manual reconciliation by integrating data with Power Query.',
      'Implemented row-level and object-level security and validated reports with finance stakeholders before release.',
    ],
    features: ['Executive P&L and variance analysis', 'Spend and margin dashboards', 'Governed access in Power BI Service', 'Stakeholder acceptance testing'],
    metrics: [
      { value: '20+', label: 'dashboards delivered' },
      { value: '40M+', label: 'records supported by semantic models' },
      { value: '40%', label: 'lower report load time' },
      { value: '35%', label: 'faster data refreshes' },
    ],
    palette: ocean,
    motif: 'tenants',
  },
];

export type Achievement = {
  id: string;
  laurel: string;
  title: string;
  org: string;
  detail: string;
  link?: string;
};

export const achievements: Achievement[] = [
  { id: 'automation', laurel: 'Recognition', title: 'Reporting Automation', org: 'Power Automate', detail: 'Recognized for automating reporting enablement using Power Automate.' },
  { id: 'cost-saving-opportunities', laurel: 'Executive Analytics', title: '$10–15M', org: 'Teradata Finance', detail: 'Annual cost-saving opportunities identified through executive spend and margin dashboards.' },
  { id: 'reporting-accuracy', laurel: 'Data Quality', title: '99% Accuracy', org: 'Teradata Finance', detail: 'Achieved 99% reporting accuracy through validation and governance.' },
  { id: 'report-speed', laurel: 'Performance', title: '40% Lower Load Time', org: 'Teradata Finance', detail: 'Reduced report load time by optimizing DAX, reports, and semantic models.' },
  { id: 'adoption', laurel: 'Enablement', title: '30+ Users Trained', org: 'Teradata Finance', detail: 'Training and stakeholder collaboration reduced ad hoc reporting requests by 25%.' },
];

export const certifications = [
  { issuer: 'Microsoft', name: 'Fabric Analytics Engineer Associate', exam: 'DP-600', infoUrl: 'https://learn.microsoft.com/en-us/credentials/certifications/exams/dp-600/' },
  { issuer: 'Microsoft', name: 'Power BI Data Analyst Associate', exam: 'PL-300', infoUrl: 'https://learn.microsoft.com/en-us/credentials/certifications/data-analyst-associate/' },
  { issuer: 'Microsoft', name: 'Power Platform Fundamentals', exam: 'PL-900', infoUrl: 'https://learn.microsoft.com/en-us/credentials/certifications/power-platform-fundamentals/' },
];


export type Skill = { name: string; mono: string; note?: string };
export type SkillCategory = { id: string; title: string; subtitle: string; skills: Skill[] };

export const skillCategories: SkillCategory[] = [
  {
    id: 'ai-automation',
    title: 'AI & Automation',
    subtitle: 'AI-assisted development, conversational analytics & automated reporting',
    skills: [
      { name: 'Claude', mono: 'Cl' },
      { name: 'Microsoft Fabric MCP', mono: 'Fm' },
      { name: 'Power BI MCP', mono: 'Bm' },
      { name: 'Fabric Data Agents', mono: 'Da' },
      { name: 'AI Chatbots', mono: 'Ac' },
      { name: 'AI Adoption Analytics', mono: 'Ai' },
      { name: 'Power Automate', mono: 'Pa' },
      { name: 'Data Alerts', mono: 'Al' },
      { name: 'Writeback', mono: 'Wb' },
      { name: 'Microsoft Fabric Apps', mono: 'Fa' },
    ],
  },
  {
    id: 'fabric',
    title: 'Microsoft Fabric',
    subtitle: 'Storage, orchestration & delivery',
    skills: [
      { name: 'OneLake', mono: 'Ol' },
      { name: 'Lakehouse', mono: 'Lh' },
      { name: 'Warehouse', mono: 'Wh' },
      { name: 'Delta Lake', mono: 'Dl' },
      { name: 'Fabric Pipelines', mono: 'Fp' },
      { name: 'Dataflow Gen2', mono: 'Df' },
      { name: 'Medallion Architecture', mono: 'Ma' },
      { name: 'Spark Notebooks', mono: 'Sn' },
      { name: 'Direct Lake', mono: 'Dr' },
    ],
  },
  {
    id: 'engineering',
    title: 'Data Engineering',
    subtitle: 'Ingestion & transformation',
    skills: [
      { name: 'SQL', mono: 'Sq' },
      { name: 'PySpark', mono: 'Py' },
      { name: 'REST APIs', mono: 'Ap' },
      { name: 'SAP BAPIs', mono: 'Ba' },
      { name: 'SAP OData', mono: 'Sa' },
      { name: 'ETL', mono: 'Et' },
      { name: 'Data Warehousing', mono: 'Dw' },
    ],
  },
  {
    id: 'analytics',
    title: 'Power BI & Modeling',
    subtitle: 'Metrics, performance & reporting',
    skills: [
      { name: 'Power BI Desktop & Service', mono: 'Bi' },
      { name: 'Semantic Models', mono: 'Sm' },
      { name: 'DAX', mono: 'Dx' },
      { name: 'Power Query (M)', mono: 'Pq' },
      { name: 'Star / Snowflake Schemas', mono: 'St' },
      { name: 'Performance Optimization', mono: 'Po' },
    ],
  },
  {
    id: 'governance',
    title: 'Governance & Delivery',
    subtitle: 'Secure access, validation & delivery',
    skills: [
      { name: 'RLS / OLS', mono: 'Rl' },
      { name: 'Deployment Pipelines', mono: 'Dp' },
      { name: 'Version Control', mono: 'Vc' },
      { name: 'Stakeholder Collaboration', mono: 'Sc' },
      { name: 'Agile', mono: 'Ag' },
    ],
  },
];

export const skillEvidence: Record<string, string[]> = {
  Claude: ['Procurement Intelligence System'],
  'Microsoft Fabric MCP': ['Model Context Protocol for AI-assisted Fabric development'],
  'Power BI MCP': ['AI-assisted semantic modeling and DAX', 'Procurement Intelligence System'],
  'Fabric Data Agents': ['Conversational analytics', 'Procurement Intelligence System'],
  'AI Chatbots': ['Conversational access to reports', 'Procurement Intelligence System'],
  'AI Adoption Analytics': ['GitHub Copilot Usage Analytics'],
  'Data Alerts': ['Procurement Intelligence System'],
  Writeback: ['Follow-up actions in the procurement app', 'Procurement Intelligence System'],
  'Microsoft Fabric Apps': ['Procurement Intelligence System'],
  'Deployment Pipelines': ['Procurement Intelligence System'],
  'Version Control': ['Procurement Intelligence System'],
  OneLake: ['GitHub Copilot Usage Analytics'],
  Lakehouse: ['GitHub Copilot Usage Analytics'],
  'Delta Lake': ['GitHub Copilot Usage Analytics'],
  'Fabric Pipelines': ['Procurement Intelligence System', 'Agfa-Gevaert Group'],
  'Dataflow Gen2': ['SAP Shipping Analytics'],
  'Medallion Architecture': ['Procurement Intelligence System', 'SAP Shipping Analytics'],
  'Spark Notebooks': ['Procurement Intelligence System', 'Agfa-Gevaert Group'],
  'Direct Lake': ['GitHub Copilot Usage Analytics'],
  SQL: ['Agfa-Gevaert Group', 'Enterprise Finance Analytics'],
  PySpark: ['GitHub Copilot Usage Analytics'],
  'REST APIs': ['GitHub Copilot Usage Analytics'],
  'SAP BAPIs': ['SAP Shipping Analytics'],
  'Power BI Desktop & Service': ['GitHub Copilot Usage Analytics', 'Enterprise Finance Analytics', 'PL-300'],
  'Semantic Models': ['Enterprise Finance Analytics', 'DP-600'],
  DAX: ['Teradata Finance', 'Capgemini'],
  'Power Query (M)': ['Teradata Finance', 'Capgemini'],
  'Star / Snowflake Schemas': ['SAP Shipping Analytics', 'Enterprise Finance Analytics'],
  'RLS / OLS': ['Enterprise Finance Analytics'],
  'Power Automate': ['GitHub Copilot Usage Analytics', 'Reporting Automation', 'PL-900'],
};

export type Episode = {
  code: string;
  title: string;
  description: string;
  tags: string[];
  runtime: string;
  palette: Palette;
};

export type Season = {
  number: number;
  title: string;
  period: string;
  synopsis: string;
  episodes: Episode[];
};

export const seasons: Season[] = [
  {
    number: 1,
    title: 'The Foundation',
    period: '2017 – 2020',
    synopsis: 'Information Technology at Narsee Monjee College, Mumbai.',
    episodes: [
      { code: 'S01 E01', title: 'Information Technology', description: education[0].degree + ' at Narsee Monjee College, Mumbai.', tags: ['B.Sc. IT', 'Mumbai'], runtime: education[0].period, palette: amber },
    ],
  },
  {
    number: 2,
    title: 'From Jira to Power BI',
    period: '2021 – 2022',
    synopsis: 'Power BI development and reporting automation at Capgemini.',
    episodes: [
      { code: 'S02 E01', title: 'Reporting with Jira Data', description: experience[2].points[0], tags: ['Jira', 'Power BI', 'DAX'], runtime: experience[2].period, palette: violet },
      { code: 'S02 E02', title: 'Faster Preparation', description: experience[2].points[1], tags: ['ETL', 'Power Query', 'Excel'], runtime: 'Capgemini', palette: jade },
    ],
  },
  {
    number: 3,
    title: 'Enterprise Finance',
    period: '2022 – 2026',
    synopsis: 'Dashboards, semantic models, and governed financial reporting at Teradata Finance.',
    episodes: [
      { code: 'S03 E01', title: 'Dashboards for FP&A', description: experience[1].points[0], tags: ['FP&A', 'Power BI'], runtime: experience[1].period, palette: ocean },
      { code: 'S03 E02', title: 'Modeling for 40M+ Records', description: experience[1].points[1], tags: ['Semantic Models', 'DAX'], runtime: 'Teradata Finance', palette: crimson },
      { code: 'S03 E03', title: 'Reliable Reporting', description: experience[1].points[5], tags: ['Validation', 'Governance', 'UAT'], runtime: 'Teradata Finance', palette: amber },
    ],
  },
  {
    number: 4,
    title: 'Building on Fabric',
    period: '2026 – Present',
    synopsis: 'End-to-end analytics delivery and product ownership at Agfa-Gevaert Group.',
    episodes: [
      { code: 'S04 E01', title: 'Procurement Intelligence', description: experience[0].points[5], tags: ['SAP', 'Fabric', 'Claude', 'Power BI'], runtime: 'Agfa-Gevaert Group', palette: violet },
      { code: 'S04 E02', title: 'Tracking Copilot Usage', description: experience[0].points[1], tags: ['PySpark', 'Fabric', 'Power BI', 'Power Automate'], runtime: experience[0].period, palette: crimson },
      { code: 'S04 E03', title: 'From SAP BEx to Power BI', description: experience[0].points[3], tags: ['SAP BAPIs', 'Dataflow Gen2', 'Power BI'], runtime: 'Agfa-Gevaert Group', palette: jade },
      { code: 'S04 E04', title: 'From Requirements to KPIs', description: experience[0].points[4], tags: ['Product Ownership', 'Stakeholders'], runtime: 'Agfa-Gevaert Group', palette: ocean },
    ],
  },
  {
    number: 5,
    title: 'What’s Next',
    period: 'Next chapter',
    synopsis: profile.availability + ' in data and AI.',
    episodes: [
      { code: 'S05 E01', title: 'The Next Chapter', description: 'Seeking roles that bring together data architecture, applied AI, and enterprise analytics.', tags: ['Data Architecture', 'Applied AI', 'Analytics'], runtime: 'Senior roles', palette: violet },
    ],
  },
];

export type TopPick = { label: string; title: string; detail: string; palette: Palette };

export const topPicks: TopPick[] = [
  { label: 'Recent Work', title: 'SAP Procurement', detail: 'Fabric analytics with Claude and a data agent', palette: crimson },
  { label: 'Model scale', title: '40M+ Records', detail: 'Enterprise finance semantic models', palette: ocean },
  { label: 'Performance', title: '40% Lower Load Time', detail: 'DAX, report, and model tuning', palette: jade },
  { label: 'Reporting', title: '20+ Dashboards', detail: 'FP&A, controllership, and leadership', palette: amber },
  { label: 'Integration', title: 'SAP Shipping', detail: 'BEx migration for shipment delivery tracking', palette: violet },
  { label: 'Data Quality', title: '99% Accuracy', detail: 'Validation and governance', palette: ocean },
  { label: 'Automation', title: 'Power Automate', detail: 'Recognition for reporting enablement', palette: crimson },
  { label: 'Microsoft Certified', title: 'DP-600', detail: 'Fabric Analytics Engineer', palette: violet },
  { label: 'Microsoft Certified', title: 'PL-300', detail: 'Power BI Data Analyst', palette: jade },
  { label: 'Microsoft Certified', title: 'PL-900', detail: 'Power Platform Fundamentals', palette: amber },
];

export type IntroSlide = { kicker: string; title: string; lines: string[]; chips?: string[] };

export const introSlides: IntroSlide[] = [
  { kicker: 'The introduction', title: profile.seriesName, lines: [profile.role, 'Data engineering and analytics for finance and operations'] },
  { kicker: 'AI-assisted development', title: 'Conversational Analytics', lines: ['Microsoft Fabric and Power BI MCP support AI-assisted development', 'Fabric data agents and chatbots let users ask questions about data'], chips: ['Fabric MCP', 'Power BI MCP', 'Fabric Data Agents'] },
  { kicker: 'Agfa-Gevaert Group', title: 'Procurement Intelligence', lines: ['Selective SAP purchase order ingestion and a Fabric medallion architecture', 'Claude-assisted modeling and a Fabric app with data agent, chatbot, writeback, and alerts'], chips: ['SAP', 'Fabric', 'Claude', 'Power BI'] },
  { kicker: 'AI adoption analytics', title: 'Tracking Copilot Usage', lines: ['Per-user usage tracked by month and quarter in Power BI', 'Weekly emails for department managers with the report and an Excel attachment'], chips: ['PySpark', 'Fabric', 'Power BI', 'Power Automate'] },
  { kicker: 'Enterprise finance', title: '40M+ Records', lines: ['Semantic models built for executive finance reporting', '20+ dashboards delivered and 40% lower report load time'], chips: ['Power BI', 'SQL', 'DAX'] },
  { kicker: 'Shipping analytics', title: 'From BEx to Power BI', lines: ['Migrated SAP shipping reporting with BAPIs, Dataflow Gen2, and a star schema', 'Carried over SAP rules to flag on-track and delayed shipments'], chips: ['SAP BAPIs', 'Fabric', 'Power BI'] },
  { kicker: 'Certified', title: 'Microsoft Certified', lines: ['Fabric Analytics Engineer · Power BI Data Analyst · Power Platform Fundamentals'], chips: certifications.map((c) => c.exam) },
  { kicker: 'The next chapter', title: 'Senior Opportunities', lines: [profile.availability] },
];

export type ProfileId = 'main' | 'recruiter' | 'developer' | 'creative';
export type SectionId = 'about' | 'journey' | 'originals' | 'picks' | 'skills' | 'moments' | 'story';

export const viewerProfiles: { id: ProfileId; name: string; blurb: string; color: string; order: SectionId[] }[] = [
  { id: 'main', name: profile.seriesName, blurb: 'The full series, in order', color: '#e5132b', order: ['about', 'journey', 'originals', 'picks', 'skills', 'moments', 'story'] },
  { id: 'recruiter', name: 'Recruiter', blurb: 'Resume and results first', color: '#4cc9ff', order: ['story', 'moments', 'originals', 'skills', 'about', 'journey', 'picks'] },
  { id: 'developer', name: 'Developer', blurb: 'Case studies and technical skills first', color: '#46e3a8', order: ['originals', 'skills', 'journey', 'moments', 'about', 'picks', 'story'] },
  { id: 'creative', name: 'Creative', blurb: 'Career journey and highlights first', color: '#ffb547', order: ['journey', 'picks', 'originals', 'moments', 'about', 'skills', 'story'] },
];

const episodeCount = seasons.reduce((count, season) => count + season.episodes.length, 0);

export const sectionMeta: Record<SectionId, { nav: string; card: string; meta: string; palette: Palette }> = {
  about: { nav: 'About', card: 'About Me', meta: 'Current role and focus', palette: violet },
  journey: { nav: 'Journey', card: 'My Journey', meta: seasons.length + ' Seasons • ' + episodeCount + ' Episodes', palette: amber },
  originals: { nav: 'Case Studies', card: 'My Work', meta: projects.length + ' Originals • Enterprise Analytics', palette: crimson },
  picks: { nav: 'Top Picks', card: 'Top Picks', meta: 'Selected results and credentials', palette: jade },
  skills: { nav: 'Skills', card: 'My Skills', meta: skillCategories.length + ' Categories', palette: ocean },
  moments: { nav: 'Moments', card: 'Career Highlights', meta: achievements.length + ' Highlights • ' + certifications.length + ' Certifications', palette: crimson },
  story: { nav: 'Resume', card: 'The Full Story', meta: 'Resume • View & download', palette: violet },
};
