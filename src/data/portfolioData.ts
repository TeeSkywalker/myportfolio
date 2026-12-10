export type ProjectCategory =
  | 'Mobile & Python'
  | 'Software & APIs'
  | 'Systems & Linux'
  | 'Creative & Editorial';

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProjectItem {
  id: string;
  visualType: 'myglooco' | 'jhub-backend' | 'supreme-court-ict' | 'picturebook';
  title: string;
  category: ProjectCategory;
  organization: string;
  year: string;
  role: string;
  timeline: string;
  summary: string;
  challenge: string;
  solution: string;
  deliverables: string[];
  metrics: ProjectMetric[];
  accentColor: string;
}

export interface SkillGroup {
  number: string;
  title: string;
  summary: string;
  items: string[];
  context: string;
}

export interface ExperienceItem {
  period: string;
  role: string;
  company: string;
  location: string;
  highlights: string[];
}

export interface CertificationItem {
  title: string;
  issuer: string;
  focus: string;
}

export interface ReferenceItem {
  name: string;
  role: string;
  organization: string;
  email?: string;
  phone: string;
}

export const PROFILE = {
  name: 'Terry Mutheu Salee',
  shortName: 'Terry Salee',
  headlineRole: 'Junior Software Engineer · BSc Computer Science',
  location: 'Juja, Kiambu, Kenya',
  phone: '+254 702 438 464',
  email: 'saleeterry2@gmail.com',
  linkedinLabel: 'LinkedIn Profile',
  cvPdfPath: '/assets/aistudio/Terry_Salee_Junior_Software_Engineer_CV_86a8161a.pdf',
  summary:
    'I am a Computer Science graduate with hands-on experience developing data-driven software applications, working in Linux environments, and solving complex technical problems using Python and modern software engineering practices.',
  extendedBio:
    'I have experience designing scalable database systems, optimizing application performance, and integrating multiple software components to deliver reliable solutions. Strong analytical, debugging, and collaboration skills allow me to adapt quickly across evolving engineering stacks.',
};

export const PROOF_METRICS = [
  { value: '150+', label: 'ICT Assets Upgraded & Verified' },
  { value: '30+', label: 'Support Requests Resolved' },
  { value: '15+', label: 'Windows & Linux Workstations' },
  { value: '2026', label: 'BSc Computer Science · JKUAT' },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'myglooco-diabetes-app',
    visualType: 'myglooco',
    title: 'MyGlooCo — Diabetes Management Application',
    category: 'Mobile & Python',
    organization: 'Health Tech Product Build',
    year: '2025',
    role: 'Software & Data Contributor',
    timeline: 'FlutterFlow · Firebase · Python',
    summary:
      'A mobile application for physical activity tracking and blood glucose monitoring combining responsive FlutterFlow screens, Firebase data sync, and Python-based analytical logic.',
    challenge:
      'Patients managing daily blood glucose levels needed a unified companion that connects physical activity trends with actionable risk indicators rather than isolated raw log entries.',
    solution:
      'Contributed to structured Firebase data management and Python-driven insight logic to compute activity trends, glucose insights, risk indicators, and personalized exercise recommendations.',
    deliverables: [
      'Firebase Data Management',
      'Activity & Glucose Trend Logic',
      'Risk Indicator Computation',
      'Exercise Recommendation Engine',
    ],
    metrics: [
      { value: 'Python', label: 'Core Analytics & Risk Logic' },
      { value: 'Firebase', label: 'Real-Time Cloud Data Layer' },
      { value: 'FlutterFlow', label: 'Cross-Platform Mobile UI' },
    ],
    accentColor: '#2563EB',
  },
  {
    id: 'jhub-software-engineering',
    visualType: 'jhub-backend',
    title: 'JHUB Africa — Full-Stack Features, SQL & API Integration',
    category: 'Software & APIs',
    organization: 'JHUB Africa',
    year: '2024 — 2026',
    role: 'Software / IT Intern',
    timeline: 'Apr 2024 – Sep 2026',
    summary:
      'End-to-end feature development, SQL database work, REST API integration, and systematic software testing within an active innovation hub.',
    challenge:
      'Multi-component application modules required reliable data validation across backend services, relational SQL schemas, and user-facing interfaces under iterative sprint releases.',
    solution:
      'Built and tested application features and interfaces, debugged defects across backend services and SQL queries, validated incoming data, and maintained clean version history via Git and GitHub.',
    deliverables: [
      'Application Features & Interfaces',
      'SQL Database & API Integration',
      'Data Validation & QA Testing',
      'Git / GitHub Version Control',
    ],
    metrics: [
      { value: 'SQL & APIs', label: 'Backend Service Integration' },
      { value: '2+ yrs', label: 'Continuous Engineering Tenure' },
      { value: 'Git/GitHub', label: 'Collaborative Release Workflow' },
    ],
    accentColor: '#1D4ED8',
  },
  {
    id: 'supreme-court-ict-ops',
    visualType: 'supreme-court-ict',
    title: 'Supreme Court of Kenya — Virtual Court & ICT Infrastructure',
    category: 'Systems & Linux',
    organization: 'Supreme Court of Kenya',
    year: '2025',
    role: 'ICT Intern',
    timeline: 'May 2025 – Aug 2025',
    summary:
      'Systems administration across Windows and Linux workstations, secure VPN connectivity, hardware upgrades, asset verification, and virtual court multimedia operations.',
    challenge:
      'High-availability judicial proceedings and multi-department staff relied on uninterrupted workstation stability, secure VPN tunnels, and reliable live virtual court multimedia.',
    solution:
      'Maintained Windows and Linux environments across 15+ workstations, resolved 30+ hardware, software, and network tickets, verified 150+ ICT assets during upgrades, and supported virtual court sessions.',
    deliverables: [
      'Windows & Linux Administration',
      'VPN & Network Troubleshooting',
      '150+ Asset Verification Audit',
      'Virtual Court Multimedia Support',
    ],
    metrics: [
      { value: '150+', label: 'ICT Assets Verified & Upgraded' },
      { value: '30+', label: 'Support Tickets Resolved' },
      { value: '15+', label: 'Workstations Maintained' },
    ],
    accentColor: '#0F172A',
  },
  {
    id: 'picturebook-storytelling',
    visualType: 'picturebook',
    title: 'Picturebook and Children’s Book Project',
    category: 'Creative & Editorial',
    organization: 'Creative Collaboration',
    year: '2025',
    role: 'Creative & Technical Collaborator',
    timeline: 'Collaborative Concept',
    summary:
      'A cross-disciplinary creative collaboration exploring visual art, children’s book storytelling, narrative pacing, and structural directions for an original picturebook.',
    challenge:
      'Translating educational and imaginative themes for young readers requires harmonious balance between visual rhythm, concise storytelling, and clear page-by-page progression.',
    solution:
      'Collaborated on narrative structure, artistic direction, and thematic exploration to shape compelling concepts and adaptable visual storytelling formats.',
    deliverables: [
      'Storytelling Direction',
      'Visual Art Exploration',
      'Concept Structuring',
      'Collaborative Critique',
    ],
    metrics: [
      { value: 'Editorial', label: 'Narrative & Visual Pacing' },
      { value: 'Co-Design', label: 'Cross-Disciplinary Collaboration' },
      { value: 'Concept', label: 'Storybook Art Direction' },
    ],
    accentColor: '#78716C',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    number: '01.',
    title: 'Languages & Software Engineering',
    summary:
      'Writing maintainable, data-driven code grounded in algorithms, object-oriented design, and systematic debugging.',
    items: ['Python', 'Java', 'SQL', 'Object-Oriented Programming', 'Data Structures & Algorithms', 'Git & GitHub'],
    context: 'Applied across JHUB Africa backend features, MyGlooCo logic, and University of Helsinki Java coursework.',
  },
  {
    number: '02.',
    title: 'Databases, APIs & Cloud Data',
    summary:
      'Designing scalable relational schemas, validating data integrity, and connecting backend services with mobile and web clients.',
    items: ['MySQL', 'SQL Query Optimization', 'Firebase', 'REST APIs', 'Data Validation', 'IBM Data Fundamentals'],
    context: 'Hands-on database design and testing across SQL backends and Firebase real-time collections.',
  },
  {
    number: '03.',
    title: 'Systems, Linux & Infrastructure',
    summary:
      'Operating confidently in Linux and Windows workstation environments, troubleshooting networks, and supporting mission-critical operations.',
    items: ['Ubuntu Linux', 'Windows Administration', 'Networking & VPN Connectivity', 'Hardware & IT Support', 'Digital Records Management', 'Virtual Court Multimedia'],
    context: 'Proven at the Supreme Court of Kenya across 15+ workstations and 150+ verified ICT assets.',
  },
  {
    number: '04.',
    title: 'Collaboration & Engineering Discipline',
    summary:
      'Combining analytical problem-solving with structured communication, time management, and fast adoption of emerging tools.',
    items: ['Problem-Solving & Critical Thinking', 'Leadership & Collaboration', 'Time Management', 'Adaptability & Flexibility', 'Attention to Detail', 'Microsoft Office'],
    context: 'Developed through multidisciplinary university team projects, hub internships, and stakeholder support.',
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    period: 'May 2025 — Aug 2025',
    role: 'ICT Intern',
    company: 'Supreme Court of Kenya',
    location: 'Kenya',
    highlights: [
      'Maintained Windows and Linux systems, troubleshooting hardware, software, and network issues across 15+ workstations and resolving 30+ support requests.',
      'Assisted with VPN connectivity, ICT upgrades, verification of 150+ assets, and multimedia support for virtual court proceedings.',
    ],
  },
  {
    period: 'Apr 2024 — Sep 2026',
    role: 'Software / IT Intern',
    company: 'JHUB Africa',
    location: 'Juja, Kenya',
    highlights: [
      'Developed and tested application features and interfaces, debugged software, and worked with SQL databases, APIs, and backend services.',
      'Maintained Git/GitHub version control workflows, validated application data, and improved feature reliability through structured testing.',
    ],
  },
];

export const EDUCATION = {
  degree: 'BSc Computer Science',
  period: 'Sep 2022 — Jun 2026',
  institution: 'Jomo Kenyatta University of Agriculture and Technology (JKUAT)',
  location: 'Juja, Kiambu, Kenya',
  coursework: [
    'Data Structures and Algorithms',
    'Artificial Intelligence',
    'Software Engineering',
    'Operating Systems',
    'Networks',
    'Databases',
    'Object-Oriented Programming',
  ],
};

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: 'Java Programming',
    issuer: 'University of Helsinki',
    focus: 'Object-oriented software architecture, data structures, and algorithmic problem-solving in Java.',
  },
  {
    title: 'IBM Data Fundamentals',
    issuer: 'IBM',
    focus: 'Core data management, relational analysis, and data-driven engineering principles.',
  },
];

export const REFERENCES: ReferenceItem[] = [
  {
    name: 'Janet Kadenyi',
    role: 'ICT Officer / Technical Support',
    organization: 'Supreme Court of Kenya',
    phone: '+254 721 812 573',
  },
  {
    name: 'Isaack Nyabisa Oteyo',
    role: 'Lecturer, Computer Science',
    organization: 'JKUAT',
    email: 'isaacoteyo@jkuat.ac.ke',
    phone: '+254 726 719 609',
  },
  {
    name: 'Dr. Lawrence Nderu',
    role: 'Chairman, Computing Department',
    organization: 'JKUAT',
    email: 'lnderu@jkuat.ac.ke',
    phone: '+254 721 292 202',
  },
];
