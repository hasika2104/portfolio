export type FocusTrack = 'all' | 'software' | 'data' | 'ai';

export interface SocialLink {
  label: string;
  href: string;
  handle: string;
  description: string;
}

export interface ResumeFile {
  id: string;
  label: string;
  subtitle: string;
  href: string;
  filename: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  subtitle: string;
  tracks: Exclude<FocusTrack, 'all'>[];
  accent: 'emerald' | 'sky' | 'indigo' | 'amber' | 'slate';
  skills: string[];
}

export interface ArchitectureStep {
  layer: string;
  detail: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  shortTitle: string;
  eyebrow: string;
  tagline: string;
  summary: string;
  categories: Exclude<FocusTrack, 'all'>[];
  visualTheme: 'causal' | 'churn' | 'agro' | 'resume' | 'swiggy';
  stack: string[];
  githubUrl: string;
  githubLabel: string;
  isProfileLink?: boolean;
  highlightMetrics: { value: string; label: string }[];
  problemStatement: string;
  objectives: string[];
  features: string[];
  architecture: ArchitectureStep[];
  contributions: string[];
  findings: string[];
  challenges: { challenge: string; solution: string }[];
  disclaimer?: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  shortOrg: string;
  type: 'Internship' | 'Applied Projects';
  periodLabel: string;
  summary: string;
  responsibilities: string[];
  technologies: string[];
  tracks: Exclude<FocusTrack, 'all'>[];
}

export interface CertificationItem {
  title: string;
  issuer: string;
  focus: string;
}

export interface AchievementItem {
  title: string;
  category: string;
  detail: string;
  href?: string;
  hrefLabel?: string;
  metric?: string;
}

export const PROFILE = {
  name: 'IPPILI HASIKA',
  displayName: 'Ippili Hasika',
  initials: 'IH',
  headlineLead: 'Building Intelligent Solutions at the Intersection of',
  headlineAccent: 'Code, Data & AI.',
  roles: [
    'Software Developer',
    'Full-Stack Developer',
    'Data Analyst',
    'AI/ML Enthusiast',
  ],
  heroSummary:
    "I'm an aspiring software developer and data enthusiast who enjoys building practical applications, exploring intelligent systems, and transforming data into meaningful solutions.",
  location: 'India · Open to Software, Data & AI Roles',
  email: 'ippilihasika@gmail.com',
  phone: '+91 93466 86926',
  phoneHref: 'tel:+919346686926',
  availability: 'B.Tech CS ’27 · Open for Internships & Full-Time Opportunities',
  githubUrl: 'https://github.com/hasika2104',
  githubHandle: 'github.com/hasika2104',
  linkedinUrl: 'https://www.linkedin.com/in/hasika-ippili-b563a931b/',
  linkedinHandle: 'linkedin.com/in/hasika-ippili-b563a931b',
  leetcodeUrl: 'https://leetcode.com/u/Ippilihasika_4/',
  leetcodeHandle: 'leetcode.com/u/Ippilihasika_4',
  primaryResume: '/resumes/Hasika_Ippili_Resume.pdf',
};

export const RESUMES: ResumeFile[] = [
  {
    id: 'swe',
    label: 'Software & Full-Stack Resume',
    subtitle: 'Full-stack, AI/ML & Core CS focus',
    href: '/resumes/Hasika_Ippili_Resume.pdf',
    filename: 'Hasika_Ippili_Resume.pdf',
  },
  {
    id: 'data',
    label: 'Data Analyst Resume',
    subtitle: 'SQL, Causal ML, Analytics & BI focus',
    href: '/resumes/Ippili_Hasika_Data_Analyst_Resume.pdf',
    filename: 'Ippili_Hasika_Data_Analyst_Resume.pdf',
  },
];

export const JOURNEY_LENSES: {
  id: Exclude<FocusTrack, 'all'>;
  label: string;
  tagline: string;
  description: string;
  keySkills: string[];
  highlightedProjects: string[];
  proofPoints: string[];
}[] = [
  {
    id: 'software',
    label: 'Software & Full-Stack',
    tagline: 'End-to-end web engineering with clean APIs and thoughtful UX.',
    description:
      'I design and build full-stack web applications using React.js, Tailwind CSS, Node.js, Express.js, FastAPI, MongoDB, MySQL, and PostgreSQL — backed by 300+ LeetCode DSA problems and solid CS fundamentals.',
    keySkills: ['React.js', 'Node.js', 'Express.js', 'FastAPI', 'REST APIs', 'MongoDB'],
    highlightedProjects: ['agroconnect', 'resume-analyzer'],
    proofPoints: ['300+ DSA problems solved', 'Smart India & Adobe India Hackathons'],
  },
  {
    id: 'data',
    label: 'Data Analytics & Science',
    tagline: 'Turning raw records into rigorous, evidence-based business decisions.',
    description:
      'From cleaning 73,100+ retail rows and running 18 SQL queries to modeling customer churn and testing causal robustness, I prioritize honest statistics, clear storytelling, and actionable dashboards.',
    keySkills: ['Python', 'SQL', 'Pandas', 'Scikit-learn', 'Streamlit', 'EDA'],
    highlightedProjects: ['econocausal', 'customer-churn', 'swiggy'],
    proofPoints: ['APSSDC Data Analysis Intern', 'Kaggle SQL Certified'],
  },
  {
    id: 'ai',
    label: 'AI & Machine Learning',
    tagline: 'Practical intelligent workflows grounded in data and real user problems.',
    description:
      'I build applied AI systems combining NLP, Retrieval-Augmented Generation (RAG), OpenAI GPT, n8n workflow automation, Double Machine Learning, and supervised classification models.',
    keySkills: ['OpenAI GPT', 'NLP', 'RAG', 'Machine Learning', 'Scikit-learn', 'n8n'],
    highlightedProjects: ['resume-analyzer', 'econocausal', 'customer-churn', 'agroconnect'],
    proofPoints: ['ROC-AUC 0.842 Churn Model', 'Double ML + 18 Robustness Checks'],
  },
];

export const ABOUT_HIGHLIGHTS = [
  { value: '8.2/10', label: 'B.Tech CS CGPA', sub: 'ANITS · 2023–2027' },
  { value: '300+', label: 'LeetCode Solved', sub: 'DSA & Problem Solving' },
  { value: '5', label: 'Featured Builds', sub: 'AI, Data & Full-Stack' },
  { value: '2', label: 'Hackathons', sub: 'SIH & Adobe India' },
];

export const ABOUT_PILLARS = [
  {
    title: 'Software Engineering Rigor',
    text: 'I enjoy architecting modular APIs, relational and document schemas, and responsive interfaces where usability and clean code reinforce each other.',
  },
  {
    title: 'Evidence-First Analytics',
    text: 'Before trusting a headline metric or building a model, I clean data carefully, test assumptions with SQL and statistics, and document limitations honestly.',
  },
  {
    title: 'Applied AI That Solves Needs',
    text: 'Whether pairing RAG with FastAPI for career guidance or embedding an n8n AI assistant inside a farmer marketplace, I focus on practical, useful intelligence.',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'programming',
    title: 'Programming',
    subtitle: 'Core languages for software & data',
    tracks: ['software', 'data', 'ai'],
    accent: 'emerald',
    skills: ['Python', 'JavaScript', 'SQL', 'Java'],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    subtitle: 'Responsive, modern UI engineering',
    tracks: ['software'],
    accent: 'sky',
    skills: ['React.js', 'HTML5', 'CSS3', 'Tailwind CSS'],
  },
  {
    id: 'backend',
    title: 'Backend & APIs',
    subtitle: 'Services, routes & integration layers',
    tracks: ['software', 'ai'],
    accent: 'emerald',
    skills: ['Node.js', 'Express.js', 'FastAPI', 'REST APIs'],
  },
  {
    id: 'databases',
    title: 'Databases',
    subtitle: 'Relational & document data stores',
    tracks: ['software', 'data'],
    accent: 'slate',
    skills: ['MongoDB', 'MySQL', 'PostgreSQL', 'SQLite'],
  },
  {
    id: 'data-science',
    title: 'Data Science & Analytics',
    subtitle: 'Exploration, modeling & statistics',
    tracks: ['data', 'ai'],
    accent: 'sky',
    skills: [
      'Pandas',
      'NumPy',
      'Scikit-learn',
      'EDA',
      'Data Cleaning',
      'Data Preprocessing',
      'Feature Engineering',
      'Descriptive Statistics',
      'Probability',
      'Correlation',
      'Hypothesis Testing',
    ],
  },
  {
    id: 'visualization',
    title: 'Visualization & BI',
    subtitle: 'Dashboards & visual storytelling',
    tracks: ['data'],
    accent: 'amber',
    skills: ['Streamlit Dashboards', 'Matplotlib', 'Seaborn', 'Power BI', 'Tableau', 'Microsoft Excel'],
  },
  {
    id: 'ai-ml',
    title: 'AI / ML & Automation',
    subtitle: 'LLMs, retrieval & intelligent flows',
    tracks: ['ai', 'software'],
    accent: 'indigo',
    skills: ['Machine Learning', 'NLP', 'RAG', 'OpenAI GPT', 'n8n'],
  },
  {
    id: 'tools',
    title: 'Developer Tools',
    subtitle: 'Version control & daily workflow',
    tracks: ['software', 'data', 'ai'],
    accent: 'slate',
    skills: ['Git', 'GitHub', 'Postman', 'VS Code', 'Jupyter Notebook'],
  },
  {
    id: 'core-cs',
    title: 'Core CS Foundations',
    subtitle: 'Academic & problem-solving base',
    tracks: ['software'],
    accent: 'emerald',
    skills: [
      'Data Structures & Algorithms',
      'Object-Oriented Programming',
      'Operating Systems',
      'Database Management Systems',
      'Software Engineering',
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'econocausal',
    title: 'EconoCausal: Retail Pricing & Demand Analytics',
    shortTitle: 'EconoCausal',
    eyebrow: 'Causal ML · Retail Analytics',
    tagline:
      'Testing whether price changes truly move demand using Double Machine Learning, 18 SQL queries, and 18 robustness checks.',
    summary:
      'Cleaned and validated 73,100 rows of benchmark retail data into SQLite, ran causal estimation with Double Machine Learning, honestly reported no statistically significant price effect, and delivered a 6-page Streamlit decision-support dashboard.',
    categories: ['data', 'ai'],
    visualTheme: 'causal',
    stack: ['Python', 'SQL', 'SQLite', 'Double Machine Learning', 'Streamlit'],
    githubUrl: 'https://github.com/hasika2104/EconoCausal',
    githubLabel: 'View Repository',
    highlightMetrics: [
      { value: '73,100', label: 'Rows validated' },
      { value: '18', label: 'SQL queries' },
      { value: '18', label: 'Robustness checks' },
      { value: '6 pages', label: 'Streamlit app' },
    ],
    problemStatement:
      'Dynamic pricing relies on knowing the true causal effect of price on demand — not just simple historical correlation. Acting on noisy or confounded estimates can hurt revenue and customer trust.',
    objectives: [
      'Clean, validate, and structure 73,100 rows of benchmark retail data inside a queryable SQLite database.',
      'Estimate price impact on demand rigorously using Double Machine Learning rather than naive regression.',
      'Stress-test findings with 18 robustness checks and document data gaps transparently.',
      'Present KPI tracking and inventory-capped pricing scenarios inside an accessible Streamlit application.',
    ],
    features: [
      'Structured SQLite analytical layer powered by 18 custom SQL queries.',
      'Double Machine Learning causal estimation workflow separating confounding factors from price effects.',
      'Suite of 18 robustness checks validating estimate stability and significance.',
      'Interactive 6-page Streamlit dashboard featuring KPI tracking and inventory-capped pricing scenarios.',
      'Honest data-gap documentation outlining what evidence is required before enabling dynamic pricing.',
    ],
    architecture: [
      { layer: 'Data Layer', detail: '73,100 benchmark retail rows cleaned and validated' },
      { layer: 'Storage & SQL', detail: 'SQLite database queried through 18 analytical SQL queries' },
      { layer: 'Causal Engine', detail: 'Python + Double Machine Learning + 18 robustness checks' },
      { layer: 'Decision App', detail: '6-page Streamlit dashboard with KPIs & pricing scenarios' },
    ],
    contributions: [
      'Built the full data cleaning, validation, and SQLite ingestion pipeline.',
      'Authored all 18 SQL analytical queries for pricing and demand exploration.',
      'Implemented the Double Machine Learning estimation workflow and 18 robustness diagnostics.',
      'Designed and shipped the 6-page Streamlit dashboard with inventory-capped scenario views.',
    ],
    findings: [
      'Causal testing found no statistically significant price effect on demand in the benchmark dataset.',
      'Documented the specific data gaps that must be closed before deploying automated dynamic pricing.',
    ],
    challenges: [
      {
        challenge: 'Avoiding overconfident pricing claims when observational data lacks sufficient causal signal.',
        solution:
          'Ran 18 robustness checks alongside Double Machine Learning and reported the null finding clearly, turning it into actionable guidance on data collection gaps.',
      },
      {
        challenge: 'Making multi-step causal outputs understandable for non-technical retail stakeholders.',
        solution:
          'Organized KPIs, evidence checks, and inventory-capped pricing scenarios into a focused 6-page Streamlit dashboard.',
      },
    ],
  },
  {
    id: 'agroconnect',
    title: 'AgroConnect – Smart Farmer Marketplace with AI Assistant',
    shortTitle: 'AgroConnect',
    eyebrow: 'Full-Stack · AI Workflow',
    tagline:
      'Direct farmer-to-buyer digital marketplace powered by MERN-stack APIs and an n8n AI chatbot for farming recommendations.',
    summary:
      'Developed a full-stack marketplace connecting farmers and buyers for direct trading — complete with product listings, cart management, order tracking, user dashboards, MongoDB schemas, REST APIs, and an AI farming assistant built using n8n.',
    categories: ['software', 'ai'],
    visualTheme: 'agro',
    stack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs', 'n8n'],
    githubUrl: 'https://github.com/hasika2104/argoconnect',
    githubLabel: 'View Repository',
    highlightMetrics: [
      { value: 'Full-Stack', label: 'React + Node + Mongo' },
      { value: 'REST APIs', label: 'Users, orders, products' },
      { value: 'n8n AI', label: 'Farming assistant' },
      { value: 'Dashboards', label: 'Buyer & seller flows' },
    ],
    problemStatement:
      'Connecting farmers directly with buyers reduces friction in agricultural trading, while accessible farming guidance helps growers make better decisions inside the same platform.',
    objectives: [
      'Build a full-stack marketplace enabling direct product listing and purchasing between farmers and buyers.',
      'Design clean, scalable REST APIs and MongoDB schemas for users, products, orders, and profiles.',
      'Provide integrated buyer and seller workflows including cart management and order tracking.',
      'Embed an AI chatbot built with n8n to offer helpful farming recommendations.',
    ],
    features: [
      'Direct farmer-to-buyer product listing and discovery experience.',
      'Shopping cart management and end-to-end order tracking workflows.',
      'Dedicated user dashboards backed by structured profiles and order histories.',
      'Scalable REST API backend and MongoDB data models covering users, products, orders, and profiles.',
      'AI chatbot integration orchestrated with n8n for farming recommendations.',
    ],
    architecture: [
      { layer: 'Frontend UI', detail: 'React.js product listings, cart, order tracking & dashboards' },
      { layer: 'API Layer', detail: 'Node.js & Express.js REST APIs for core marketplace entities' },
      { layer: 'Data Layer', detail: 'MongoDB schemas for users, products, orders & profiles' },
      { layer: 'AI Assistant', detail: 'n8n workflow powering the farming recommendations chatbot' },
    ],
    contributions: [
      'Designed and implemented the MongoDB schemas and RESTful endpoints for users, products, orders, and profiles.',
      'Built responsive frontend views for browsing products, managing carts, tracking orders, and viewing dashboards.',
      'Created the AI chatbot workflow using n8n to deliver practical farming recommendations.',
    ],
    findings: [
      'Unified direct marketplace trading workflows and AI-assisted farming support within one web application.',
    ],
    challenges: [
      {
        challenge: 'Keeping marketplace entities synchronized across listings, carts, orders, and user roles.',
        solution:
          'Modeled distinct, clean MongoDB schemas for users, products, orders, and profiles connected through structured REST APIs.',
      },
      {
        challenge: 'Integrating intelligent farming recommendations cleanly alongside standard CRUD workflows.',
        solution:
          'Decoupled conversational recommendation logic into an n8n AI workflow connected to the marketplace experience.',
      },
    ],
  },
  {
    id: 'resume-analyzer',
    title: 'AI Resume Analyzer & Career Copilot',
    shortTitle: 'AI Resume Copilot',
    eyebrow: 'NLP · RAG · FastAPI',
    tagline:
      'An AI-powered career platform combining ATS scoring, skill-gap analysis, RAG-based chat, and GPT-assisted resume enhancement.',
    summary:
      'Built with Python, FastAPI, NLP, RAG, PostgreSQL, and OpenAI GPT to parse resumes, score ATS alignment, predict suitable career roles, pinpoint skill gaps, generate cover letters, and guide interview preparation.',
    categories: ['ai', 'software'],
    visualTheme: 'resume',
    stack: ['Python', 'FastAPI', 'NLP', 'RAG', 'PostgreSQL', 'OpenAI GPT'],
    githubUrl: 'https://github.com/hasika2104/resume-analyzer',
    githubLabel: 'View Repository',
    highlightMetrics: [
      { value: 'ATS Score', label: 'Automated evaluation' },
      { value: 'RAG Chat', label: 'Resume-aware Q&A' },
      { value: 'FastAPI', label: 'Python backend' },
      { value: 'PostgreSQL', label: 'Structured persistence' },
    ],
    problemStatement:
      'Job seekers often struggle to see how their resumes align with ATS screening criteria, target role expectations, and missing technical skills — and generic chatbots lack context from the candidate’s actual resume.',
    objectives: [
      'Build a structured backend platform capable of evaluating resumes against career goals and ATS signals.',
      'Provide career role prediction, skill-gap analysis, and personalized improvement recommendations.',
      'Enable resume-aware Q&A and interview preparation using Retrieval-Augmented Generation (RAG).',
      'Automate resume enhancement and tailored cover letter drafting with OpenAI GPT.',
    ],
    features: [
      'ATS-oriented resume analysis and structured scoring feedback.',
      'Career role prediction and actionable skill-gap breakdown.',
      'RAG-based chatbot providing resume-aware career guidance and interview preparation.',
      'Automated resume bullet enhancement and cover letter generation via OpenAI GPT.',
      'FastAPI service layer paired with PostgreSQL for data storage.',
    ],
    architecture: [
      { layer: 'Backend API', detail: 'FastAPI endpoints handling resume upload, analysis & chat' },
      { layer: 'NLP & Scoring', detail: 'ATS evaluation, role prediction & skill-gap identification' },
      { layer: 'RAG Pipeline', detail: 'Context-grounded chatbot referencing candidate resume content' },
      { layer: 'LLM & DB', detail: 'OpenAI GPT generation paired with PostgreSQL persistence' },
    ],
    contributions: [
      'Engineered the Python & FastAPI backend uniting NLP analysis, RAG chat, and GPT generation.',
      'Implemented ATS scoring, career role prediction, skill-gap analysis, and personalized recommendations.',
      'Integrated PostgreSQL for persistent storage and OpenAI GPT for automated resume enhancements and cover letters.',
    ],
    findings: [
      'Delivered an integrated workflow taking a candidate from raw resume feedback to targeted interview prep and cover letters.',
    ],
    challenges: [
      {
        challenge: 'Keeping AI career guidance grounded in what is actually written on a candidate’s resume.',
        solution:
          'Built a RAG-based chatbot architecture that supplies retrieved resume context to OpenAI GPT for accurate, tailored answers.',
      },
      {
        challenge: 'Coordinating multi-step NLP, scoring, and LLM tasks cleanly in a backend API.',
        solution:
          'Structured the application with FastAPI services and PostgreSQL storage for clean separation of concerns.',
      },
    ],
  },
  {
    id: 'customer-churn',
    title: 'Customer Churn & Retention Intelligence Platform',
    shortTitle: 'Customer Churn Platform',
    eyebrow: 'Machine Learning · Retention BI',
    tagline:
      'Predicting customer attrition across 7,043 IBM Telco records with Random Forest (ROC-AUC 0.842) and a 9-page Streamlit dashboard.',
    summary:
      'Combined Python and 18 SQL queries to uncover a 42.7% vs. 2.8% churn gap across contract types, compared four Scikit-learn models, selected Random Forest (77.8% recall), and built a 9-page dashboard tracking revenue at risk.',
    categories: ['data', 'ai'],
    visualTheme: 'churn',
    stack: ['Python', 'SQL', 'Scikit-learn', 'Random Forest', 'Streamlit'],
    githubUrl: 'https://github.com/hasika2104/Customer-Churn',
    githubLabel: 'View Repository',
    highlightMetrics: [
      { value: '7,043', label: 'Telco records' },
      { value: '0.842', label: 'Random Forest AUC' },
      { value: '77.8%', label: 'Churn recall' },
      { value: '9 pages', label: 'Streamlit dashboard' },
    ],
    problemStatement:
      'Customer attrition erodes recurring revenue. Without understanding which segments churn most and flagging at-risk accounts early, retention budgets are spent inefficiently.',
    objectives: [
      'Analyze 7,043 IBM Telco customer records using Python and 18 structured SQL queries.',
      'Quantify how contract structure and customer attributes relate to churn rate.',
      'Benchmark four Scikit-learn classification models and select the strongest balance of discrimination and recall.',
      'Deliver a stakeholder-friendly 9-page Streamlit platform highlighting revenue at risk and retention actions.',
    ],
    features: [
      'SQL-driven churn segmentation layer featuring 18 analytical queries.',
      'Comparative model evaluation across four Scikit-learn classifiers.',
      'Selected Random Forest model achieving ROC-AUC 0.842 and 77.8% recall.',
      '9-page Streamlit dashboard covering churn KPIs, segment drivers, revenue at risk, and retention recommendations.',
    ],
    architecture: [
      { layer: 'Source Data', detail: '7,043 IBM Telco customer records' },
      { layer: 'SQL Analysis', detail: '18 SQL queries uncovering contract & segment churn rates' },
      { layer: 'ML Benchmark', detail: '4 Scikit-learn models → Random Forest (AUC 0.842, Recall 77.8%)' },
      { layer: 'Retention BI', detail: '9-page Streamlit dashboard tracking KPIs & revenue at risk' },
    ],
    contributions: [
      'Executed the end-to-end exploratory analysis using Python and 18 SQL queries.',
      'Trained, compared, and evaluated four Scikit-learn classification models.',
      'Built the 9-page Streamlit dashboard translating model outputs into revenue-at-risk metrics and retention recommendations.',
    ],
    findings: [
      'Identified 42.7% churn on month-to-month contracts compared to just 2.8% on two-year contracts.',
      'Selected Random Forest after benchmarking four Scikit-learn models, achieving ROC-AUC 0.842 and 77.8% recall.',
    ],
    challenges: [
      {
        challenge: 'Balancing overall ranking accuracy with catching as many actual churners as possible.',
        solution:
          'Evaluated four Scikit-learn models on both ROC-AUC and recall, selecting Random Forest (AUC 0.842, recall 77.8%).',
      },
      {
        challenge: 'Connecting machine learning metrics to concrete business priorities.',
        solution:
          'Built a 9-page Streamlit dashboard that surfaces churn KPIs alongside revenue at risk and actionable retention strategies.',
      },
    ],
  },
  {
    id: 'swiggy',
    title: 'Swiggy Delivery Optimization (Case Study)',
    shortTitle: 'Swiggy Optimization',
    eyebrow: 'EDA · Operations Analytics',
    tagline:
      'Uncovering delay, rating, and cancellation drivers across 5,500+ synthetic delivery records through visual EDA.',
    summary:
      'Performed data cleaning, preprocessing, and rich exploratory visualization (heatmaps, boxplots, scatter plots, pie and bar charts) to quantify traffic and distance impacts on transit time and recommend operational improvements.',
    categories: ['data'],
    visualTheme: 'swiggy',
    stack: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn'],
    githubUrl: 'https://github.com/hasika2104/swiggy',
    githubLabel: 'View Repository',
    highlightMetrics: [
      { value: '5,500+', label: 'Synthetic records' },
      { value: '+76%', label: 'High vs. low traffic time' },
      { value: '0.81', label: 'Distance–time corr.' },
      { value: '5 chart', label: 'Types in EDA suite' },
    ],
    problemStatement:
      'Food delivery performance depends on tightly coupled variables like traffic congestion, distance, cancellations, and customer satisfaction. Teams need clear visual diagnostics to prioritize operational improvements.',
    objectives: [
      'Clean and preprocess 5,500+ synthetic delivery records to ensure reliable exploratory analysis.',
      'Investigate relationships driving delivery delays, customer ratings, and cancellations.',
      'Communicate findings clearly using heatmaps, boxplots, scatter plots, pie charts, and bar charts.',
      'Translate analytical patterns into practical operational recommendations.',
    ],
    features: [
      'Complete Python data cleaning and preprocessing workflow using Pandas and NumPy.',
      'Quantitative correlation and traffic-condition comparison analysis.',
      'Visual EDA suite featuring heatmaps, boxplots, scatter plots, pie charts, and bar charts in Matplotlib & Seaborn.',
      'Actionable operational recommendations targeting delivery efficiency, customer satisfaction, and performance.',
    ],
    architecture: [
      { layer: 'Dataset', detail: '5,500+ synthetic Swiggy delivery records' },
      { layer: 'Preprocessing', detail: 'Data cleaning & preparation via Pandas and NumPy' },
      { layer: 'Visual EDA', detail: 'Heatmaps, boxplots, scatter, pie & bar plots (Matplotlib/Seaborn)' },
      { layer: 'Business Output', detail: 'Operational recommendations for efficiency & ratings' },
    ],
    contributions: [
      'Cleaned, preprocessed, and analyzed 5,500+ synthetic delivery records end to end.',
      'Quantified traffic congestion impact (+76% transit time) and distance correlation (0.81).',
      'Produced a comprehensive chart suite and summarized recommendations to improve delivery operations.',
    ],
    findings: [
      'High-traffic deliveries experienced 76% longer transit time compared to low-traffic deliveries.',
      'Distance and transit time showed a strong positive correlation of 0.81.',
    ],
    challenges: [
      {
        challenge: 'Extracting clear root-cause patterns from noisy multi-factor delivery logs.',
        solution:
          'Combined structured preprocessing with complementary views (heatmaps for correlations, boxplots for traffic spread, scatter plots for distance trends).',
      },
    ],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'apssdc',
    role: 'Data Analysis Intern',
    organization: 'Andhra Pradesh State Skill Development Corporation (APSSDC)',
    shortOrg: 'APSSDC',
    type: 'Internship',
    periodLabel: 'Internship Experience',
    summary:
      'Hands-on internship executing end-to-end data cleaning, exploratory data analysis, SQL querying, and visual reporting on real-world datasets.',
    responsibilities: [
      'Performed data cleaning, preprocessing, and analysis on real-world datasets using Python to prepare them for reliable exploration.',
      'Analyzed datasets with Pandas, NumPy, and SQL, building insightful visualizations using Matplotlib.',
      'Conducted exploratory data analysis (EDA) to identify trends and patterns across datasets.',
      'Generated analytical reports and business insights supporting data-driven decision-making workflows.',
    ],
    technologies: ['Python', 'Pandas', 'NumPy', 'SQL', 'Matplotlib', 'EDA'],
    tracks: ['data'],
  },
  {
    id: 'applied-portfolio',
    role: 'Independent Project Builder — Full-Stack, Data & AI',
    organization: 'ANITS · Personal & Academic Engineering Projects',
    shortOrg: 'Applied Engineering',
    type: 'Applied Projects',
    periodLabel: '2023 – Present (B.Tech)',
    summary:
      'Concurrently designing, building, and open-sourcing end-to-end projects spanning causal retail analytics, churn prediction, RAG-based career tooling, and full-stack web apps.',
    responsibilities: [
      'Built EconoCausal (Double ML on 73,100 retail rows, 18 SQL queries, 18 robustness checks) and Customer Churn Intelligence (7,043 IBM Telco records, Random Forest AUC 0.842).',
      'Developed AI Resume Analyzer & Career Copilot using FastAPI, NLP, RAG, PostgreSQL, and OpenAI GPT.',
      'Engineered AgroConnect full-stack marketplace (React, Node.js, Express, MongoDB) with an n8n AI farming assistant.',
    ],
    technologies: ['React.js', 'FastAPI', 'Node.js', 'SQL', 'Scikit-learn', 'RAG', 'Streamlit'],
    tracks: ['software', 'data', 'ai'],
  },
];

export const EDUCATION = {
  degree: 'Bachelor of Technology (B.Tech)',
  major: 'Computer Science',
  institution: 'Anil Neerukonda Institute of Technology and Sciences',
  shortName: 'ANITS',
  timeline: '2023 – 2027',
  cgpa: '8.2 / 10',
  coursework: [
    'Data Structures & Algorithms',
    'Object-Oriented Programming',
    'Operating Systems',
    'Database Management Systems',
    'Software Engineering',
  ],
};

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: 'Data Analysis Using Python Internship Certificate',
    issuer: 'APSSDC',
    focus: 'Python, Data Cleaning, EDA & Visualization',
  },
  {
    title: 'SQL Certificate',
    issuer: 'Kaggle',
    focus: 'Relational Querying, Aggregations & Analytics',
  },
  {
    title: 'Network Fundamentals',
    issuer: 'Infosys Springboard',
    focus: 'Networking Concepts & Protocols',
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    title: '300+ DSA Problems Solved on LeetCode',
    category: 'Competitive Coding',
    metric: '300+',
    detail:
      'Consistent practice strengthening problem-solving speed and mastery of Data Structures and Algorithms.',
    href: 'https://leetcode.com/u/Ippilihasika_4/',
    hrefLabel: 'View LeetCode Profile',
  },
  {
    title: 'Smart India Hackathon (SIH) Participant',
    category: 'National Hackathon',
    metric: 'SIH',
    detail:
      'Participated in India’s nationwide hackathon initiative focused on solving real-world engineering challenges.',
  },
  {
    title: 'Adobe India Hackathon Participant',
    category: 'Industry Hackathon',
    metric: 'Adobe',
    detail:
      'Participated in the Adobe India Hackathon, collaborating under time constraints on technical problem-solving.',
  },
];

export const NAV_ITEMS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Education', href: '#credentials' },
  { label: 'Contact', href: '#contact' },
];
