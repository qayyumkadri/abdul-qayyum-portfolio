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
  caseStudy: {
    problem: string;
    architecture: string[];
    decisions: { choice: string; tradeoff: string }[];
    scale?: string;
    outcome: string;
    role: string;
  };
  video?: { src: string; poster: string; captions: string; transcript: string };
  github?: string;
  palette: Palette;
  motif: 'shield' | 'flow' | 'tenants';
};

export const projects: Project[] = [
  {
    id: 'procurement-intelligence',
    title: 'Procurement Intelligence System',
    year: '2026 – Present',
    genre: 'AI-Assisted Procurement Analytics',
    logline: 'A Microsoft Fabric solution that helps procurement teams investigate purchase order anomalies, ask questions, and take follow-up actions in one app.',
    stack: ['Purchase Order Data', 'Microsoft Fabric', 'Fabric Pipelines', 'Notebooks', 'Claude', 'Power BI Authoring MCP', 'Power BI', 'DAX', 'Fabric Data Agent', 'Fabric App'],
    build: [
      'Ingested selected purchase order data into Bronze. Used a CSV control file to determine what to ingest, with a master pipeline orchestrating the child pipelines.',
      'Used Fabric notebooks to transform the selected records through Silver and Gold and prepare the data for procurement reporting.',
      'Used Claude with the Power BI authoring MCP to explore the data and investigate anomalies. Created reusable Claude skills to guide the semantic model and DAX measures.',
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
    caseStudy: {
      problem: 'Procurement teams need to investigate purchase order anomalies, ask questions about the data, and coordinate follow-up actions.',
      architecture: ['Purchase order data', 'Controlled ingestion', 'Medallion lakehouse', 'Semantic model and data agent', 'Analytics app and actions'],
      decisions: [],
      outcome: 'The chatbot, writeback, and alerts bring anomaly investigation and follow-up into one workflow. No measured time savings or financial result was provided.',
      role: 'Built the Fabric solution, from ingestion and modeling through the app, data agent, and stakeholder enablement.',
    },
    video: {
      src: '/assets/videos/procurement-intelligence-walkthrough.mp4',
      poster: '/assets/videos/procurement-intelligence-poster.png',
      captions: '/assets/videos/procurement-intelligence-captions.vtt',
      transcript: 'Procurement teams need to investigate purchase order anomalies, ask questions about the data, and coordinate what happens next. Moving between reports and follow-up channels can make that work harder to track.\n\nI built a Microsoft Fabric solution that brings those steps into one workflow. A control file selects the purchase order data to ingest. A master pipeline coordinates the child pipelines, and notebooks transform the data through Bronze, Silver, and Gold layers for reporting.\n\nThe report is connected to a Fabric data agent and an AI chatbot, so users can ask questions about procurement data in context. A Fabric app brings the report, chatbot, writeback, and alerts together. Teams can investigate an anomaly and record a follow-up action in that same app.\n\nI designed and built the solution across ingestion, transformation, reporting, the data agent, the app, and stakeholder enablement. It gives procurement teams a connected way to move from a question to an action. Time savings and financial impact have not yet been measured.',
    },
    palette: violet,
    motif: 'flow',
  },
  {
    id: 'fabric-copilot-analytics',
    title: 'GitHub Copilot Usage Analytics',
    year: '2026 – Present',
    genre: 'AI Adoption Analytics',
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
    caseStudy: {
      problem: 'Department managers need a regular view of how their teams use GitHub Copilot.',
      architecture: ['Usage API', 'PySpark collection', 'Lakehouse Delta tables', 'Direct Lake report', 'Weekly manager delivery'],
      decisions: [],
      scale: 'Reports include organization and enterprise views, with monthly and quarterly usage.',
      outcome: 'Managers receive an automated weekly email with the report and an Excel attachment. Adoption impact has not been quantified in the project notes.',
      role: 'Built the usage collection, reporting, and scheduled manager delivery workflow.',
    },
    palette: crimson,
    motif: 'flow',
  },
  {
    id: 'sap-shipping-analytics',
    title: 'Shipping Delivery Analytics',
    year: '2026 – Present',
    genre: 'Legacy Reporting to Power BI',
    logline: 'A legacy Excel-based shipping report moves to Fabric and Power BI while preserving delivery logic and validating the reported numbers.',
    stack: ['ERP Data Interfaces', 'Microsoft Fabric', 'Dataflow Gen2', 'Star Schema', 'Power BI'],
    build: [
      'Compared raw ERP tables with governed ERP data interfaces. Chose the interfaces and organized the shipping data in a Fabric medallion architecture.',
      'Used Dataflow Gen2 to clean the data and standardize column names. Built a star schema for the Power BI model.',
      'Carried over the SAP business rules used to assess delivery timing so Power BI could show whether each shipment was on track or delayed.',
    ],
    features: [
      'Governed ERP data integration',
      'Medallion architecture in Microsoft Fabric',
      'Star schema for shipping analytics',
      'On-track or delayed shipment status',
    ],
    metrics: [],
    caseStudy: {
      problem: 'A legacy Excel-based shipping report was due to retire. The replacement needed to preserve its delivery logic and match its reported numbers.',
      architecture: ['Shipping records', 'Governed ERP interfaces', 'Medallion processing', 'Star schema', 'Power BI delivery reporting'],
      decisions: [],
      outcome: 'The replacement report matched the legacy report’s numbers and carries its delivery logic forward. The report scale and measured time savings were not provided.',
      role: 'Worked on source selection, Fabric processing, data cleanup, dimensional modeling, and delivery status reporting.',
    },
    palette: jade,
    motif: 'shield',
  },
  {
    id: 'enterprise-finance-bi',
    title: 'Enterprise Finance Analytics',
    year: '2022 – 2026',
    genre: 'Enterprise FP&A Reporting',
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
    caseStudy: {
      problem: 'Finance leaders need consistent views of performance, spending, and forecasts across large reporting datasets.',
      architecture: ['Finance data sources', 'SQL and Power Query', 'Star and snowflake models', 'Governed Power BI', 'Finance decisions'],
      decisions: [],
      scale: '20+ dashboards and semantic models with 40M+ records.',
      outcome: 'Report load time fell 40%, refreshes improved 35%, and spend and margin dashboards identified $10–15 million in annual cost-saving opportunities.',
      role: 'Designed semantic models and DAX measures, tuned queries and reports, implemented access controls, and validated releases with finance stakeholders.',
    },
    palette: ocean,
    motif: 'tenants',
  },
  {
    id: 'pipeline-control-tower',
    title: 'Pipeline Control Tower',
    year: '',
    genre: 'Microsoft Fabric Observability',
    logline: 'A Fabric monitoring workflow watches 20+ production pipelines and emails the data engineer when a run fails or something is off.',
    stack: ['Microsoft Fabric APIs', 'Power BI APIs', 'Scheduled Notebook', 'Lakehouse', 'Direct Lake', 'Power BI', 'Outlook'],
    build: [
      'A scheduled notebook collects pipeline run history, schedules, failed steps, and downstream links through Fabric and Power BI APIs, then stores the results in a Lakehouse.',
      'A five-page Direct Lake Power BI report presents health, failures, SLA status, business impact, and recovery.',
      'Outlook sends an email when a pipeline fails or monitoring finds an issue.',
      'A CSV configuration lets the team add a monitored pipeline with one row.',
    ],
    features: ['20+ production pipelines monitored', 'Failure and missed-run visibility', 'Downstream impact and recovery context', 'Exception-only Outlook email notifications', 'CSV-based pipeline onboarding'],
    metrics: [],
    caseStudy: {
      problem: 'A user reported that a notebook had not refreshed. Reviewing the data revealed a production pipeline had not run for more than two weeks, with no alert to surface the issue.',
      architecture: ['Fabric and Power BI APIs', 'Scheduled notebook collector', 'Lakehouse run history', 'Five-page Direct Lake report', 'Exception-only Outlook alerts'],
      decisions: [
        { choice: 'Build a small custom collector around existing Fabric and Power BI APIs.', tradeoff: 'This avoided adding monitoring infrastructure. The team owns the collector and its maintenance.' },
      { choice: 'Use Outlook email for alerts.', tradeoff: 'The available notification route is email, so the data engineer receives alerts there.' },
      ],
      scale: '20+ production pipelines monitored. A new pipeline is added with one CSV row.',
      outcome: 'Email alerts surface failures and other issues without sending routine success messages. The report adds SLA risk, downstream impact, and recovery context. Time savings have not been measured.',
      role: 'Designed and built the collector, Lakehouse flow, Direct Lake reporting, and notification workflow with AI assistance.',
    },
    palette: amber,
    motif: 'flow',
  },
  {
    id: 'table-finder',
    title: 'Table Finder',
    year: '',
    genre: 'Microsoft Fabric Data Discovery',
    logline: 'A Fabric app helps teams check across workspaces and lakehouses for an existing table before requesting access or asking IT to load it.',
    stack: ['Microsoft Fabric', 'Fabric App', 'Fabric Notebook', 'Workspaces', 'Lakehouses', 'IT access request email'],
    build: [
      'A notebook collects table names from multiple Fabric workspaces and lakehouses. The app shows users where a matching table already exists.',
      'The inventory notebook refreshes daily. When a table is found, the app shows its location and notifies the data engineer, who manually grants access. When no copy is found, the app routes the request to IT by email and notifies the data engineer.',
    ],
    features: ['Search across multiple lakehouses and workspaces', 'Daily inventory refresh', 'Notify the data engineer of requests', 'Data engineer grants access manually', 'Route missing-table requests to IT by email'],
    metrics: [],
    caseStudy: {
      problem: 'When a team requests a table or access, someone has to search multiple workspaces and lakehouses to see whether the data is already available.',
      architecture: ['Team request', 'Fabric app', 'Notebook-built inventory', 'Existing data location', 'Access route or IT email'],
      decisions: [
        { choice: 'Refresh a shared table inventory once a day with a notebook.', tradeoff: 'A single inventory makes discovery easier across workspaces, while newly loaded tables may take until the next refresh to appear.' },
        { choice: 'Keep access approval manual with the data engineer.', tradeoff: 'The app finds the location and routes the request, while the engineer remains responsible for granting access.' },
      ],
      scale: 'Daily inventory refresh across multiple workspaces and lakehouses. Exact counts were not provided.',
      outcome: 'The app notifies the data engineer when a table request arrives. If the table exists, its location is shown and access is granted manually. If it is absent, the request goes to IT. The time saved has not been measured.',
      role: 'As the sole data engineer and owner of the innovation, identified the search bottleneck and designed and built the notebook-backed Fabric app.',
    },
    palette: jade,
    motif: 'shield',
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
  { id: 'cost-saving-opportunities', laurel: 'Executive Analytics', title: '$10–15M', org: 'Enterprise finance', detail: 'Annual cost-saving opportunities identified through executive spend and margin dashboards.' },
  { id: 'reporting-accuracy', laurel: 'Data Quality', title: '99% Accuracy', org: 'Enterprise finance', detail: 'Achieved 99% reporting accuracy through validation and governance.' },
  { id: 'report-speed', laurel: 'Performance', title: '40% Lower Load Time', org: 'Enterprise finance', detail: 'Reduced report load time by optimizing DAX, reports, and semantic models.' },
  { id: 'adoption', laurel: 'Enablement', title: '30+ Users Trained', org: 'Enterprise finance', detail: 'Training and stakeholder collaboration reduced ad hoc reporting requests by 25%.' },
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
  'Fabric Pipelines': ['Procurement Intelligence System', 'Pipeline Control Tower'],
  'Dataflow Gen2': ['Shipping Delivery Analytics'],
  'Medallion Architecture': ['Procurement Intelligence System', 'Shipping Delivery Analytics'],
  'Spark Notebooks': ['Procurement Intelligence System', 'Table Finder'],
  'Direct Lake': ['GitHub Copilot Usage Analytics'],
  SQL: ['Procurement Intelligence System', 'Enterprise Finance Analytics'],
  PySpark: ['GitHub Copilot Usage Analytics'],
  'REST APIs': ['GitHub Copilot Usage Analytics'],
  'SAP BAPIs': ['Shipping Delivery Analytics'],
  'Power BI Desktop & Service': ['GitHub Copilot Usage Analytics', 'Enterprise Finance Analytics', 'PL-300'],
  'Semantic Models': ['Enterprise Finance Analytics', 'DP-600'],
  DAX: ['Enterprise Finance Analytics', 'Capgemini'],
  'Power Query (M)': ['Enterprise Finance Analytics', 'Capgemini'],
  'Star / Snowflake Schemas': ['Shipping Delivery Analytics', 'Enterprise Finance Analytics'],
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
    synopsis: 'Dashboards, semantic models, and governed enterprise financial reporting.',
    episodes: [
      { code: 'S03 E01', title: 'Dashboards for FP&A', description: experience[1].points[0], tags: ['FP&A', 'Power BI'], runtime: experience[1].period, palette: ocean },
      { code: 'S03 E02', title: 'Modeling for 40M+ Records', description: experience[1].points[1], tags: ['Semantic Models', 'DAX'], runtime: 'Enterprise finance', palette: crimson },
      { code: 'S03 E03', title: 'Reliable Reporting', description: experience[1].points[5], tags: ['Validation', 'Governance', 'UAT'], runtime: 'Enterprise finance', palette: amber },
    ],
  },
  {
    number: 4,
    title: 'Building on Fabric',
    period: '2026 – Present',
    synopsis: 'End-to-end analytics delivery and product ownership for a global manufacturer.',
    episodes: [
      { code: 'S04 E01', title: 'Procurement Intelligence', description: experience[0].points[5], tags: ['SAP', 'Fabric', 'Claude', 'Power BI'], runtime: 'Global manufacturing', palette: violet },
      { code: 'S04 E02', title: 'Tracking Copilot Usage', description: experience[0].points[1], tags: ['PySpark', 'Fabric', 'Power BI', 'Power Automate'], runtime: experience[0].period, palette: crimson },
      { code: 'S04 E03', title: 'From Legacy Shipping Reports to Power BI', description: experience[0].points[3], tags: ['ERP Interfaces', 'Dataflow Gen2', 'Power BI'], runtime: 'Global manufacturing', palette: jade },
      { code: 'S04 E04', title: 'From Requirements to KPIs', description: experience[0].points[4], tags: ['Product Ownership', 'Stakeholders'], runtime: 'Global manufacturing', palette: ocean },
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
  { label: 'Integration', title: 'Shipping Analytics', detail: 'Legacy report migration for delivery tracking', palette: violet },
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
  { kicker: 'Global manufacturing', title: 'Procurement Intelligence', lines: ['Selective purchase order ingestion and a Fabric medallion architecture', 'AI-assisted modeling and a Fabric app with data agent, chatbot, writeback, and alerts'], chips: ['SAP', 'Fabric', 'Claude', 'Power BI'] },
  { kicker: 'AI adoption analytics', title: 'Tracking Copilot Usage', lines: ['Per-user usage tracked by month and quarter in Power BI', 'Weekly emails for department managers with the report and an Excel attachment'], chips: ['PySpark', 'Fabric', 'Power BI', 'Power Automate'] },
  { kicker: 'Enterprise finance', title: '40M+ Records', lines: ['Semantic models built for executive finance reporting', '20+ dashboards delivered and 40% lower report load time'], chips: ['Power BI', 'SQL', 'DAX'] },
  { kicker: 'Shipping analytics', title: 'From Legacy Report to Power BI', lines: ['Migrated shipping reporting with governed ERP interfaces, Dataflow Gen2, and a star schema', 'Carried over delivery rules to flag on-track and delayed shipments'], chips: ['ERP Interfaces', 'Fabric', 'Power BI'] },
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
