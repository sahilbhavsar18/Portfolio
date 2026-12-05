export type ProjectCategory = 'All' | 'Professional' | 'Personal' | 'Academic';

export interface ProjectItem {
  slug: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'All'>;
  categoryLabel: string;
  shortDescription: string;
  overview: string;
  problemStatement: string;
  objectives: string[];
  highlights: string[];
  stack: string[];
  architectureNotes: string[];
  databaseDesign: string;
  engineeringChallenges: string[];
  deploymentStatus: string;
}

export type SkillCategoryId =
  | 'all'
  | 'backend'
  | 'architecture'
  | 'database'
  | 'frontend'
  | 'additional';

export interface SkillGroup {
  id: Exclude<SkillCategoryId, 'all'>;
  label: string;
  priority: 'primary' | 'secondary';
  summary: string;
  items: string[];
}

export interface ExperienceItem {
  id: string;
  company: string;
  location: string;
  position: string;
  duration: string;
  description: string;
  responsibilities: string[];
  technologies: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  duration: string;
  details?: string;
}

export interface ContactChannel {
  id: 'email' | 'linkedin' | 'github';
  label: string;
  displayValue: string;
  href: string;
  isExternal: boolean;
}

export const PORTFOLIO_OWNER = {
  brandMark: 'SB.',
  name: 'Sahil Bhavsar',
  role: 'Junior Software Engineer',
  headlineRole: 'Backend & Full Stack Software Engineer',
  company: 'AllianceTek Inc.',
  location: 'Ahmedabad, Gujarat, India',
  availability: 'Open to new opportunities.',
  email: 'zackbhavsar1209@gmail.com',
  linkedinUrl: 'https://linkedin.com/in/sahil-bhavsar1209',
  githubUrl: 'https://github.com/sahilbhavsar18',
  portraitSrc: '/assets/aistudio/IMG_20260118_134055_fa1809bb.png',
  resumePdfSrc: '/resume.pdf',
  statusText: 'Junior Software Engineer · .NET & Full Stack',
  heroHeading: "Hi, I'm Sahil Bhavsar.",
  heroHeadline: 'Engineering reliable backend systems and intelligent applications.',
  heroDescription:
    "I'm Sahil Bhavsar, a Backend & Full Stack Software Engineer focused on developing reliable business applications, scalable backend systems, and modern software solutions using .NET, C#, and contemporary web technologies.",
  aboutParagraphs: [
    "I'm a Junior Software Engineer interested in building maintainable business applications and reliable backend systems. My development experience includes working with .NET technologies, REST API development, database design, Clean Architecture, Domain-Driven Design, and AI-integrated applications.",
    'I also have experience with Python, Django, and machine learning projects, allowing me to work across different areas of software development.',
  ],
  contactHeadline: "Let's build something meaningful.",
  contactDescription:
    "I'm open to exploring software engineering opportunities, backend development roles, and interesting software projects.",
} as const;

export const NAV_LINKS = [
  { label: 'Home', href: '#home', sectionId: 'home' },
  { label: 'About', href: '#about', sectionId: 'about' },
  { label: 'Experience', href: '#experience', sectionId: 'experience' },
  { label: 'Projects', href: '#projects', sectionId: 'projects' },
  { label: 'Skills', href: '#skills', sectionId: 'skills' },
  { label: 'Contact', href: '#contact', sectionId: 'contact' },
] as const;

export const CONTACT_CHANNELS: ContactChannel[] = [
  {
    id: 'email',
    label: 'Email',
    displayValue: PORTFOLIO_OWNER.email,
    href: `mailto:${PORTFOLIO_OWNER.email}`,
    isExternal: false,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    displayValue: 'linkedin.com/in/sahil-bhavsar1209',
    href: PORTFOLIO_OWNER.linkedinUrl,
    isExternal: true,
  },
  {
    id: 'github',
    label: 'GitHub',
    displayValue: 'github.com/sahilbhavsar18',
    href: PORTFOLIO_OWNER.githubUrl,
    isExternal: true,
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'backend',
    label: 'Primary Backend Technologies',
    priority: 'primary',
    summary: 'Core server-side engineering stack for business logic, REST APIs, and persistence.',
    items: ['C#', '.NET', 'ASP.NET Core Web API', 'Entity Framework Core'],
  },
  {
    id: 'architecture',
    label: 'Software Architecture',
    priority: 'primary',
    summary: 'Structural patterns applied to keep domain rules decoupled and testable.',
    items: [
      'Clean Architecture',
      'CQRS',
      'MediatR',
      'Domain-Driven Design',
      'N-Tier Architecture',
      'Repository Pattern',
      'Unit of Work',
    ],
  },
  {
    id: 'database',
    label: 'Database',
    priority: 'secondary',
    summary: 'Relational modeling, query authoring, and managed cloud data services.',
    items: ['SQL Server', 'MySQL', 'Supabase'],
  },
  {
    id: 'frontend',
    label: 'Frontend',
    priority: 'secondary',
    summary: 'Modern web UI frameworks and component libraries.',
    items: ['Next.js', 'React', 'Kendo UI', 'Tailwind CSS', 'Bootstrap'],
  },
  {
    id: 'additional',
    label: 'Additional Technologies',
    priority: 'secondary',
    summary: 'Secondary backend frameworks, cloud tooling, and data/ML workflows.',
    items: [
      'Python',
      'Django',
      'Azure',
      'Azure DevOps',
      'Azure Blob Storage',
      'Machine Learning',
      'Pandas',
      'NumPy',
      'Node.js',
      'Apify API',
    ],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'alliancetek-jse',
    company: 'AllianceTek Inc.',
    location: 'Ahmedabad, Gujarat, India',
    position: 'Junior Software Engineer',
    duration: 'Current Designation',
    description:
      'Continuing .NET backend and full-stack application development with Clean Architecture and Domain-Driven Design practices.',
    responsibilities: [
      'Backend API design and enterprise module development in .NET and C#.',
      'Maintaining Clean Architecture separation across domain, application, and data layers.',
    ],
    technologies: ['C#', '.NET', 'ASP.NET Core Web API', 'Clean Architecture', 'DDD'],
  },
  {
    id: 'alliancetek-intern',
    company: 'AllianceTek Inc.',
    location: 'Ahmedabad, India',
    position: '.NET Developer Intern',
    duration: 'January 2026 – June 2026',
    description:
      'Engaged in active .NET application development using Clean Architecture, Domain-Driven Design (DDD), N-Tier Architecture, Repository Pattern, and Unit of Work.',
    responsibilities: [
      'Built enterprise modules for the internal MarketingManager platform, including a ChatGPT-assisted LinkedIn Outreach Chat Module and a Competitor Client Relationship Intelligence (CRI) data pipeline.',
      'Developed frontend views with Kendo UI and implemented HTTP communication with backend REST APIs.',
      'Collaborated in sprint planning, task tracking, and code reviews using Azure Boards and Azure DevOps, with exposure to Azure Blob Storage and Supabase.',
    ],
    technologies: [
      'C#',
      '.NET',
      'Clean Architecture',
      'DDD',
      'Repository Pattern',
      'Unit of Work',
      'Kendo UI',
      'Azure DevOps',
      'Azure Blob Storage',
      'Supabase',
    ],
  },
];

export const LEADERSHIP_HIGHLIGHTS: string[] = [
  'Led a 3-member team for the BCA final-year Django web application, coordinating planning, task allocation, and technical documentation.',
  'Collaborated within a cross-functional engineering team at AllianceTek Inc. using Azure Boards and Azure DevOps for sprint tracking and code reviews.',
];

export const PROJECTS: ProjectItem[] = [
  {
    slug: 'clientdesk',
    title: 'ClientDesk',
    subtitle: 'CRM for Small Businesses',
    category: 'Personal',
    categoryLabel: 'Personal Project',
    shortDescription:
      'A business CRM focused on customer and lead management, structured sales pipelines, and operational dashboards.',
    overview:
      'ClientDesk is a CRM application designed to help small businesses organize customer records, track leads across pipeline stages, and review daily commercial activity through focused dashboards.',
    problemStatement:
      'Small teams often manage customer inquiries and follow-ups across disconnected spreadsheets, making pipeline visibility and status handoffs error-prone.',
    objectives: [
      'Centralize customer profiles, contact logs, and lead qualification statuses.',
      'Provide clear stage-by-stage sales pipeline visibility.',
      'Keep domain rules isolated from UI and persistence concerns using Clean Architecture.',
    ],
    highlights: [
      'Customer and lead management',
      'Sales pipeline tracking',
      'Business dashboards',
    ],
    stack: ['.NET 10', 'Clean Architecture', 'DDD', 'CQRS', 'Next.js'],
    architectureNotes: [
      'Structured around Clean Architecture layers separating domain rules, application use cases, and infrastructure.',
      'Uses Domain-Driven Design and CQRS patterns to keep lead lifecycle state transitions explicit.',
      'Pairs a .NET 10 backend API with a Next.js web interface for dashboard and pipeline workflows.',
    ],
    databaseDesign:
      'Relational entity model separating Accounts, Contacts, Leads, and Pipeline Stages with audit timestamps.',
    engineeringChallenges: [
      'Designing command and query boundaries via CQRS without overcomplicating standard CRUD workflows.',
      'Keeping pipeline stage transitions validated consistently in the domain layer.',
    ],
    deploymentStatus: 'Completed',
  },
  {
    slug: 'smarthms',
    title: 'SmartHMS',
    subtitle: 'Hospital Management System',
    category: 'Personal',
    categoryLabel: 'Personal Project',
    shortDescription:
      'A hospital operations system integrating patient and doctor modules with structured document processing.',
    overview:
      'SmartHMS organizes core hospital administration workflows, connecting patient records, doctor scheduling modules, and document processing pipelines backed by SQL Server and Azure integrations.',
    problemStatement:
      'Healthcare clinics require reliable coordination between patient intake, physician workflows, and medical document handling without manual duplication.',
    objectives: [
      'Separate patient intake, doctor workflow, and administrative modules cleanly.',
      'Persist structured clinical and operational records in SQL Server.',
      'Support document storage and processing workflows through Azure services.',
    ],
    highlights: [
      'Hospital management workflows',
      'Patient and doctor modules',
      'Document processing',
    ],
    stack: ['.NET', 'SQL Server', 'Azure integrations'],
    architectureNotes: [
      'Built on .NET with modular separation between patient intake, doctor workflows, and administrative records.',
      'Uses SQL Server for structured clinical and operational data persistence.',
      'Integrates Azure services for document handling and cloud workflow support.',
    ],
    databaseDesign:
      'Normalized SQL Server schema connecting Patients, Doctors, Appointments, and Document metadata records.',
    engineeringChallenges: [
      'Structuring role-scoped access across patient and doctor modules cleanly.',
      'Coordinating relational record updates alongside external document storage.',
    ],
    deploymentStatus: 'Completed',
  },
  {
    slug: 'competitor-relationship-intelligence',
    title: 'Competitor Relationship Intelligence',
    subtitle: 'Internal Module · MarketingManager (AllianceTek Inc.)',
    category: 'Professional',
    categoryLabel: 'Professional Project',
    shortDescription:
      'Data pipeline collecting public competitor reviews via Apify APIs, cleaning noisy records with an AI model, and mapping client relationships.',
    overview:
      'Developed as the Competitor Client Relationship Intelligence (CRI) module for AllianceTek’s internal MarketingManager platform, automating competitor review ingestion from Clutch and cross-referencing client records.',
    problemStatement:
      'Manually researching competitor reviews and identifying shared client relationships across noisy public listings is slow and inconsistent.',
    objectives: [
      'Ingest competitor review data reliably from Clutch using external Apify APIs.',
      'Filter noisy raw strings into validated company names using an open-source AI model.',
      'Prevent AI provider HTTP 429 rate-limit throttling under high-volume batch processing.',
    ],
    highlights: [
      'External Apify API data pipeline transforming raw Clutch responses into structured DTOs',
      'Batch processing and rate-limiting strategies preventing HTTP 429 throttling',
      'Open-source AI model filtering to extract and validate company names',
      'Persisted client-relationship mappings and evidence for downstream intelligence',
    ],
    stack: ['.NET', 'Clean Architecture', 'DDD', 'Apify API', 'AI-assisted analysis', 'REST APIs'],
    architectureNotes: [
      'Implemented within Clean Architecture + DDD External Services boundaries.',
      'Transformed raw Apify API payloads into strongly typed DTOs prior to cross-referencing.',
      'Added batched execution and rate-limiting controls around external AI provider calls.',
    ],
    databaseDesign:
      'Persists normalized competitor records, validated company entities, client-relationship mappings, and supporting evidence links.',
    engineeringChallenges: [
      'Handling inconsistent and noisy company strings returned in scraped review data.',
      'Balancing batch throughput against external AI provider rate limits (HTTP 429 prevention).',
    ],
    deploymentStatus: 'Internal enterprise module',
  },
  {
    slug: 'news-aggregator',
    title: 'News Aggregator',
    subtitle: 'Multi-Source News Platform & AI Summarization',
    category: 'Academic',
    categoryLabel: 'Academic Project',
    shortDescription:
      'Full-stack Django application aggregating articles from NewsAPI and GuardianAPI with authentication, filtering, search, and GeminiAPI summarization.',
    overview:
      'A full-stack web application built with Python and Django that aggregates live news articles from multiple external sources, supports user accounts, and generates concise summaries via GeminiAPI.',
    problemStatement:
      'Reading updates across multiple news publishers requires switching feeds and scanning lengthy articles without unified filtering or summarization.',
    objectives: [
      'Aggregate articles from NewsAPI and GuardianAPI into a single browsable feed.',
      'Support user authentication, category-based filtering, and keyword search.',
      'Provide automated text summarization using GeminiAPI.',
    ],
    highlights: [
      'Multi-source news aggregation (NewsAPI & GuardianAPI)',
      'User authentication, category filtering, and keyword search',
      'Automated text summarization powered by GeminiAPI',
    ],
    stack: ['Python', 'Django', 'MySQL', 'NewsAPI', 'GuardianAPI', 'GeminiAPI'],
    architectureNotes: [
      'Server-rendered Django MVC architecture using Django templates for frontend views.',
      'Service wrappers normalizing article payloads from NewsAPI and GuardianAPI.',
      'On-demand article summarization routed through GeminiAPI integration.',
    ],
    databaseDesign:
      'MySQL relational database managing user accounts, saved preferences, and cached article metadata.',
    engineeringChallenges: [
      'Normalizing differing article schemas and timestamps across NewsAPI and GuardianAPI.',
      'Keeping summary generation responsive while handling external API latency.',
    ],
    deploymentStatus: 'Completed academic project',
  },
  {
    slug: 'flower-image-classification',
    title: 'Flower Image Classification',
    subtitle: 'Transfer Learning with MobileNetV2',
    category: 'Academic',
    categoryLabel: 'Academic Project',
    shortDescription:
      'Deep learning image classifier categorizing five flower species using TensorFlow, Keras, and MobileNetV2 transfer learning with 91% accuracy.',
    overview:
      'An academic machine learning project applying transfer learning with MobileNetV2 in TensorFlow and Keras to classify images across five flower categories.',
    problemStatement:
      'Training deep convolutional neural networks from scratch on moderate image datasets is computationally expensive and prone to overfitting.',
    objectives: [
      'Preprocess and augment labeled flower image datasets across five categories.',
      'Fine-tune a pre-trained MobileNetV2 backbone using TensorFlow and Keras.',
      'Evaluate model accuracy and validation performance systematically.',
    ],
    highlights: [
      'Classification across five distinct flower categories',
      'Transfer learning pipeline built on MobileNetV2',
      'Image preprocessing, model training, and evaluation achieving 91% accuracy',
    ],
    stack: ['Python', 'TensorFlow', 'Keras', 'MobileNetV2', 'NumPy', 'Pandas'],
    architectureNotes: [
      'Used MobileNetV2 feature extraction layers with custom classification head.',
      'Applied standardized image resizing, normalization, and train/validation splits via NumPy and Pandas.',
    ],
    databaseDesign:
      'File-system class-labeled image directories paired with Pandas evaluation logs.',
    engineeringChallenges: [
      'Tuning image preprocessing and regularization to avoid overfitting across visually similar classes.',
    ],
    deploymentStatus: 'Completed academic project',
  },
  {
    slug: 'goggles-management-system',
    title: 'Goggles Management System',
    subtitle: 'E-Commerce & Inventory Web Application',
    category: 'Academic',
    categoryLabel: 'Academic Project',
    shortDescription:
      'Full-stack Django e-commerce platform featuring user authentication, shopping cart, order management, profile management, and an admin dashboard.',
    overview:
      'An academic full-stack web application for eyewear retail management built with Python, Django, Bootstrap, and MySQL, covering both storefront shopping and administrative operations.',
    problemStatement:
      'Small eyewear retailers need an integrated storefront and back-office workflow for catalog management, cart checkout, and order tracking.',
    objectives: [
      'Implement secure customer authentication and profile management.',
      'Build shopping cart and end-to-end order management workflows.',
      'Provide an administrative dashboard for catalog and order oversight.',
    ],
    highlights: [
      'User authentication and profile management',
      'Shopping cart and order management workflow',
      'Admin dashboard for inventory and order tracking',
    ],
    stack: ['Python', 'Django', 'HTML', 'CSS', 'JavaScript', 'Bootstrap', 'MySQL'],
    architectureNotes: [
      'Built using Django MVT pattern with Bootstrap-styled responsive templates.',
      'Separates customer storefront routes from role-protected admin dashboard views.',
    ],
    databaseDesign:
      'MySQL schema modeling Users, Products, CartItems, Orders, and OrderLineItems.',
    engineeringChallenges: [
      'Maintaining accurate cart-to-order state transitions and inventory consistency.',
    ],
    deploymentStatus: 'Completed academic project',
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: 'Master of Computer Applications (MCA)',
    institution: 'Indus University',
    duration: '2024–2026',
    details: 'Relevant Coursework: Machine Learning, Advanced Java Programming',
  },
  {
    degree: 'Bachelor of Computer Applications (BCA)',
    institution: 'Gujarat University',
    duration: '2021–2024',
    details: 'Final Year Project: Python Django Web Application (Led 3-member team)',
  },
];
