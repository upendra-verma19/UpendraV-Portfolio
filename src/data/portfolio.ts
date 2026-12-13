import portraitImg from '../assets/upendra_portrait.png';
import cvPdfAsset from '../assets/Upendra_SE.pdf';

export type ProjectCategory = 'All' | 'Enterprise' | 'Backend' | 'Full-Stack';

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  organization: string;
  category: Exclude<ProjectCategory, 'All'>;
  period: string;
  stack: string[];
  summary: string;
  highlights: string[];
  architectureNote: string;
  accentHex: string;
  impactMetric: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  summary: string;
  bullets: string[];
  stack: string[];
}

export interface SkillGroup {
  id: string;
  category: 'Languages' | 'Backend' | 'Frontend' | 'Databases' | 'Cloud & DevOps' | 'Tools';
  label: string;
  description: string;
  items: string[];
}

export interface CertificationItem {
  title: string;
  issuer: string;
  focus: string;
}

export const PROFILE = {
  firstName: 'Upendra',
  lastName: 'Verma',
  fullName: 'Upendra Verma',
  role: 'Software Engineer',
  headlineRole: 'Backend & Full-Stack Engineer',
  location: 'Noida, India',
  email: 'upendraverma9161@gmail.com',
  phone: '+91 6378190793',
  phoneHref: 'tel:+916378190793',
  photoUrl: portraitImg,
  cvPdfUrl: cvPdfAsset,
  links: {
    github: 'https://github.com/upendra-verma19',
    leetcode: 'https://leetcode.com/u/upendra_02/',
    linkedin: 'https://www.linkedin.com/in/upendra-verma/',
  },
  summary:
    'Software Engineer with experience building backend and full-stack applications using Node.js, Express.js, TypeScript, React, Next.js and Python FastAPI. Experienced in developing REST APIs, role-based access control, data-intensive workflows and database integrations across SQL and NoSQL platforms. Contributed to enterprise healthcare software, production deployments, application reliability and AI-assisted application capabilities.',
  heroTraits: [
    'BACKEND & FULL-STACK ARCHITECTURE',
    'RBAC, SQL WORKFLOWS & FASTAPI',
    'AWS, DOCKER & PRODUCTION RELIABILITY',
  ],
  metrics: [
    {
      value: '1,000+',
      label: 'Daily API requests supported',
      context: 'Node.js & Express.js services at TCS',
    },
    {
      value: '99.9%',
      label: 'Production service uptime',
      context: 'Monitored AWS EC2 & Docker workloads',
    },
    {
      value: '8.3 / 10',
      label: 'B.E. Computer Science GPA',
      context: 'Cloud Computing · Chandigarh University',
    },
    {
      value: '3×',
      label: 'Verified engineering credentials',
      context: 'AWS Cloud Practitioner, Solutions Architect & MERN',
    },
  ],
} as const;

export const PROJECTS: ProjectItem[] = [
  {
    id: 'obis-healthcare',
    title: 'OBIS',
    subtitle: 'Healthcare Data Management & Analytics Platform',
    organization: 'Rhombuz.io',
    category: 'Enterprise',
    period: 'Nov 2025 – Present',
    stack: ['Next.js', 'TypeScript', 'Python', 'FastAPI', 'SQLAlchemy', 'SQL Server', 'Azure', 'RHEL'],
    summary:
      'Enterprise healthcare analytics platform supporting clinical metric frameworks such as Disciplinary Care with multi-partner data isolation, configurable SQL workflows, and executive reporting.',
    highlights: [
      'Contributed to a healthcare analytics platform supporting multiple clinical metric frameworks like Disciplinary Care, with integrated multi-partner data management, analytics, and reporting workflows.',
      'Developed dynamic metric management, configurable SQL query workflows, interactive visualizations, filters, and metric-level drilldowns.',
      'Implemented role-based permissions, partner-level data isolation, multi-stage upload and approval workflows, and audit tracking.',
      'Contributed to AI-assisted capabilities and improvements to application development workflows.',
      'Supported production deployment on Azure and RHEL, resolving troubleshooting and database compatibility issues across client environments.',
    ],
    architectureNote:
      'Multi-tenant RBAC boundary enforcing partner-level SQL isolation, staged approval pipelines, and audit trails across Next.js and FastAPI.',
    accentHex: '#EA580C',
    impactMetric: 'Multi-partner clinical analytics & approval governance',
  },
  {
    id: 'analytics-dashboard',
    title: 'Analytics Dashboard',
    subtitle: 'Internal Check-In & Activity Telemetry Services',
    organization: 'Santos, Tata Consultancy Services',
    category: 'Backend',
    period: 'Jun 2024 – Nov 2025',
    stack: ['Node.js', 'Express.js', 'MongoDB', 'JWT', 'AWS'],
    summary:
      'High-availability backend services powering an internal check-in platform with JWT session tracking, real-time check-in status, and aggregated login trend reporting.',
    highlights: [
      'Built backend services for an internal check-in system with JWT authentication, session tracking, and real-time check-in status.',
      'Developed REST APIs and optimized MongoDB aggregation queries for login trends, check-in reports, and daily user activity.',
      'Designed clean route validation and stateless token verification supporting concurrent daily organizational traffic.',
    ],
    architectureNote:
      'Stateless JWT session pipeline paired with indexed MongoDB aggregation stages for low-latency daily activity rollups.',
    accentHex: '#1D4ED8',
    impactMetric: '1,000+ daily requests at 99.9% uptime',
  },
  {
    id: 'blog-application',
    title: 'Blog Application',
    subtitle: 'Full-Stack Publishing & OAuth Platform',
    organization: 'Independent Project',
    category: 'Full-Stack',
    period: '2024',
    stack: ['React', 'Node.js', 'Express.js', 'MySQL', 'JWT', 'OAuth'],
    summary:
      'Full-stack publishing platform featuring a rich-text editor, image upload pipeline, user-scoped post management, and dual JWT/OAuth authentication.',
    highlights: [
      'Built a full-stack blogging platform with a rich-text editor, image uploads, and user-specific post management.',
      'Implemented JWT and OAuth authentication alongside middleware-based route authorization.',
      'Designed a normalized relational MySQL schema covering users, posts, media references, and nested comments.',
    ],
    architectureNote:
      'Relational MySQL schema with foreign-key integrity and Express middleware guards enforcing ownership on every mutation.',
    accentHex: '#0F766E',
    impactMetric: 'End-to-end auth, media upload & relational schema',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'rhombuz',
    role: 'Software Engineer',
    company: 'Rhombuz.io',
    period: 'Nov 2025 – Present',
    location: 'Enterprise Healthcare & Analytics',
    summary:
      'Building and scaling enterprise web applications and clinical data management platforms with Next.js, TypeScript, Python FastAPI, and SQL Server.',
    bullets: [
      'Develop and maintain enterprise web applications using Next.js, TypeScript, Python, FastAPI, and relational databases.',
      'Contribute to OBIS, a healthcare data management and analytics platform supporting clinical quality metrics, multi-partner workflows, and reporting.',
      'Build and enhance REST APIs, configurable data workflows, dynamic SQL-driven features, and interactive dashboard components.',
      'Implement and maintain role-based access control (RBAC), partner-level data access restrictions, approval workflows, and audit logging.',
      'Support application deployment and production troubleshooting across Linux and Windows environments, including API, database, and reverse-proxy issues.',
      'Contribute to the integration of AI-assisted capabilities into application workflows and use AI development tools to accelerate implementation and debugging.',
    ],
    stack: ['Next.js', 'TypeScript', 'Python', 'FastAPI', 'SQLAlchemy', 'SQL Server', 'Linux', 'RHEL'],
  },
  {
    id: 'tcs',
    role: 'Backend Developer',
    company: 'Santos, Tata Consultancy Services',
    period: 'Jun 2024 – Nov 2025',
    location: 'Cloud & Backend Services',
    summary:
      'Engineered reliable Node.js and Express.js REST services, optimized SQL/NoSQL queries, and automated cloud deployments on AWS EC2 and Docker.',
    bullets: [
      'Developed RESTful APIs using Node.js and Express.js, supporting 1,000+ daily requests with 99.9% uptime.',
      'Optimized MongoDB and PostgreSQL queries and implemented secure JWT-based authentication using TypeScript.',
      'Supported application deployments on AWS EC2 and Docker and contributed to CI/CD automation.',
      'Managed enterprise software deployment and patching activities using SCCM.',
    ],
    stack: ['Node.js', 'Express.js', 'TypeScript', 'PostgreSQL', 'MongoDB', 'AWS EC2', 'Docker', 'CI/CD', 'SCCM'],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'languages',
    category: 'Languages',
    label: 'Core Languages',
    description: 'Strongly typed application logic, asynchronous services, and relational querying.',
    items: ['JavaScript (ES6+)', 'TypeScript', 'Python', 'SQL', 'Java (familiar)'],
  },
  {
    id: 'backend',
    category: 'Backend',
    label: 'Backend & APIs',
    description: 'High-throughput REST interfaces, real-time sockets, ORM modeling, and auth boundaries.',
    items: ['Node.js', 'Express.js', 'FastAPI', 'REST APIs', 'JWT', 'WebSockets', 'SQLAlchemy'],
  },
  {
    id: 'frontend',
    category: 'Frontend',
    label: 'Frontend Systems',
    description: 'Accessible, responsive interfaces and data-heavy analytics dashboards.',
    items: ['React.js', 'Next.js', 'HTML', 'CSS'],
  },
  {
    id: 'databases',
    category: 'Databases',
    label: 'Data & Caching',
    description: 'Normalized transactional schemas, document stores, and low-latency caching layers.',
    items: ['PostgreSQL', 'MySQL', 'SQL Server', 'MongoDB', 'Redis'],
  },
  {
    id: 'cloud',
    category: 'Cloud & DevOps',
    label: 'Cloud & Infrastructure',
    description: 'Containerized delivery, reverse-proxy tuning, Linux administration, and AWS workloads.',
    items: ['AWS (EC2, S3, Lambda, API Gateway)', 'Docker', 'CI/CD', 'Linux', 'Nginx', 'PM2'],
  },
  {
    id: 'tools',
    category: 'Tools',
    label: 'Engineering Tooling',
    description: 'Version control, API verification, enterprise patching, and AI-assisted workflows.',
    items: ['Git', 'GitHub', 'Postman', 'Cursor', 'Claude', 'SCCM'],
  },
];

export const EDUCATION = {
  institution: 'Chandigarh University',
  degree: 'B.E. in Computer Science (Cloud Computing)',
  period: 'Aug 2020 – Jun 2024',
  gpa: '8.3 / 10',
  coursework: [
    'Object-Oriented Programming',
    'Database Systems',
    'Data Structures and Algorithms',
    'Cloud Computing (AWS / Azure)',
    'Web Development',
  ],
};

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: 'AWS Certified Cloud Practitioner',
    issuer: 'Amazon Web Services',
    focus: 'Cloud architecture fundamentals, IAM security, billing & core AWS services',
  },
  {
    title: 'AWS Cloud Solutions Architect Professional',
    issuer: 'Coursera',
    focus: 'High-availability architectures, distributed systems, VPC networking & resilience',
  },
  {
    title: 'MERN Full Stack Development',
    issuer: 'Udemy',
    focus: 'End-to-end MongoDB, Express.js, React & Node.js application engineering',
  },
];
