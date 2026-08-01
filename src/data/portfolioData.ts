export interface Project {
  id: string;
  slug: string;
  index: string;
  title: string;
  subtitle: string;
  category: string;
  period: string;
  description: string;
  techStack: string[];
  cvBullets: string[];
  honestReflection: string;
  image: string;
  liveUrl?: string;
  githubUrl?: string;
  hasFullCaseStudy: boolean;
  signatureInteraction: string;
  architectureDecision: string;
  problemStatement: string;
}

export interface SkillCategory {
  id: string;
  name: string;
  description: string;
  skills: { name: string; level?: string; highlight?: boolean }[];
}

export interface Milestone {
  id: string;
  year: string;
  title: string;
  institution: string;
  description: string;
  badge?: string;
  type: 'education' | 'training' | 'experience' | 'certification';
}

export interface VolunteeringItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  description: string;
}

export interface SoftSkill {
  name: string;
  description: string;
}

export const PERSONAL_INFO = {
  name: 'AHMED MABROUK',
  title: 'Front-End Developer | React.js Specialist',
  location: 'Beni Suef, Egypt',
  phone: '+20 112 495 3930',
  email: 'ahmed.mabrouk2003a@gmail.com',
  linkedin: 'https://www.linkedin.com/in/ahmed-mabrouk-7a7313309',
  github: 'https://github.com/ahmed-mabrouk22as/portfolio',
  grade: 'Excellent with First Class Honors (امتياز مع مرتبة الشرف)',
  summary:
    'Front-End Developer with 2 years of freelance experience building responsive, high-performance web applications using React.js, with a strong eye for modern UI/UX, smooth animations, and polished visual detail. Graduated with an overall grade of Excellent with First Class Honors (امتياز مع مرتبة الشرف) in Artificial Intelligence from Beni Suef National University. Skilled in translating UI/UX designs into clean, reusable components, integrating REST APIs, and elevating interfaces with motion (Framer Motion), Glassmorphism effects, and well-implemented Dark Mode. Trained through intensive technical programs at ITI and NTI, backed by several international certifications and 8 years of community volunteering and leadership.',
};

export const PROJECTS: Project[] = [
  {
    id: 'ecommerce',
    slug: 'e-commerce-platform',
    index: '01',
    title: 'Full E-Commerce Website',
    subtitle: 'React.js · Redux Toolkit · Tailwind CSS · REST API · Framer Motion',
    category: 'E-Commerce & State Architecture',
    period: '2024',
    description: 'Engineered a complete e-commerce platform — homepage, product catalog with filtering/sorting, product details, cart, and multi-step checkout — with centralized Redux state across 100+ dynamic products.',
    image: '/assets/ecommerce.png',
    techStack: ['React.js', 'Redux Toolkit', 'Tailwind CSS', 'REST API', 'Framer Motion'],
    githubUrl: 'https://github.com/ahmed-mabrouk22as/portfolio',
    cvBullets: [
      'Engineered a complete e-commerce platform — homepage, product catalog with filtering/sorting, product details, cart, and multi-step checkout — with centralized Redux state across 100+ dynamic products.',
      'Architected the UI around a component-based structure with memoization to minimize unnecessary re-renders, and integrated Framer Motion transitions for a polished, modern shopping experience.'
    ],
    honestReflection: 'Would move filtering logic into RTK Query selectors and server-side pagination today instead of manual client-side thunks.',
    hasFullCaseStudy: true,
    signatureInteraction: 'Instant multi-filter re-sorting with zero lag across 100+ items',
    architectureDecision: 'Normalized Redux store slice structure preventing unnecessary re-renders across product lists',
    problemStatement: 'Client needed an ultra-responsive e-commerce platform capable of handling complex catalog filtering without full page reloads or UI jank on low-end mobile devices.'
  },
  {
    id: 'realestate',
    slug: 'real-estate-search',
    index: '02',
    title: 'Real Estate Property Website',
    subtitle: 'React.js · React Router · REST API · Dark Mode',
    category: 'Search Engine & Routing',
    period: '2024',
    description: 'Built a full property listings website with homepage, advanced search/filtering by price and location, listing detail pages, and a contact/inquiry flow for agents.',
    image: '/assets/realestate.png',
    techStack: ['React.js', 'React Router v6', 'REST API', 'Tailwind CSS', 'Dark Mode'],
    githubUrl: 'https://github.com/ahmed-mabrouk22as/portfolio',
    cvBullets: [
      'Built a full property listings website with homepage, advanced search/filtering by price and location, listing detail pages, and a contact/inquiry flow for agents.',
      'Integrated a fully functional Dark Mode with Tailwind CSS, and optimized image loading to keep page-load times fast despite media-heavy listings.'
    ],
    honestReflection: 'Would migrate to server-driven search parameters and map-based geospatial view for enhanced property discovery.',
    hasFullCaseStudy: false,
    signatureInteraction: 'Seamless URL-synced multi-filter updates with zero layout shift',
    architectureDecision: 'URL search query parameters as the single source of truth for view state',
    problemStatement: 'Real estate listings required deep-linkable search filter states so users could bookmark and share exact property search criteria.'
  },
  {
    id: 'analytics',
    slug: 'admin-analytics-dashboard',
    index: '03',
    title: 'Admin Analytics Dashboard System',
    subtitle: 'React.js · Chart.js · REST API · Context API',
    category: 'Analytics & Data Visualization',
    period: '2024',
    description: 'Architected a full internal dashboard system with login-protected access, sortable data tables, and complete CRUD management for users, products, and orders.',
    image: '/assets/analytics.png',
    techStack: ['React.js', 'Chart.js', 'Context API', 'REST API', 'Tailwind CSS'],
    githubUrl: 'https://github.com/ahmed-mabrouk22as/portfolio',
    cvBullets: [
      'Architected a full internal dashboard system with login-protected access, sortable data tables, and complete CRUD management for users, products, and orders.',
      'Integrated Chart.js to visualize live sales and user-activity trends, and optimized large-table rendering with pagination and memoization to keep the dashboard responsive.'
    ],
    honestReflection: 'Would replace Chart.js with lightweight SVG/Visx components to shrink bundle size by ~45KB.',
    hasFullCaseStudy: false,
    signatureInteraction: 'Live chart re-rendering with smooth dataset transitions on filter selection',
    architectureDecision: 'Decoupled data transformation layer from UI presentation components for clean re-usability',
    problemStatement: 'Administrators needed immediate visual clarity over complex business metrics without navigating cluttered sub-menus.'
  },
  {
    id: 'taskmanager',
    slug: 'task-project-management-platform',
    index: '04',
    title: 'Task & Project Management Platform',
    subtitle: 'React.js · Context API · react-beautiful-dnd · REST API',
    category: 'Interactive Application & DnD',
    period: '2024',
    description: 'Developed a full Trello-style project management platform with multiple boards, category filtering, and state synced to a backend API.',
    image: '/assets/taskmanager.png',
    techStack: ['React.js', 'Context API', 'react-beautiful-dnd', 'REST API', 'Framer Motion'],
    githubUrl: 'https://github.com/ahmed-mabrouk22as/portfolio',
    cvBullets: [
      'Developed a full Trello-style project management platform with multiple boards, category filtering, and state synced to a backend API.',
      'Integrated the react-beautiful-dnd library to implement smooth, accessible drag-and-drop task reordering across boards, with state managed centrally through the Context API.'
    ],
    honestReflection: 'Would rewrite using HTML5 native Drag & Drop API or dnd-kit for cleaner accessibility keyboard control.',
    hasFullCaseStudy: true,
    signatureInteraction: 'Fluid drag-and-drop card reordering across multi-column task boards',
    architectureDecision: 'Optimistic local state reconciliation with fallback rollback on API failure',
    problemStatement: 'Teams needed a responsive, drag-and-drop task organization tool that felt as instantaneous as a desktop native application.'
  },
  {
    id: 'saas',
    slug: 'saas-dashboard-auth',
    index: '05',
    title: 'SaaS Dashboard with Authentication',
    subtitle: 'React.js · React Router · Context API · Protected Routes',
    category: 'Architecture & Security',
    period: '2024',
    description: 'Created a full SaaS-style web app with secure login/register and a personalized user dashboard.',
    image: '/assets/saas.png',
    techStack: ['React.js', 'React Router v6', 'Context API', 'Protected Routes', 'REST API'],
    githubUrl: 'https://github.com/ahmed-mabrouk22as/portfolio',
    cvBullets: [
      'Created a full SaaS-style web app with secure login/register and a personalized user dashboard.',
      'Architected a reusable Protected Route wrapper component with React Router and Context API to guard authenticated pages, and optimized session persistence with token storage and automatic redirect handling.'
    ],
    honestReflection: 'Would implement Refresh Token auto-sliding session logic and HttpOnly cookie auth for enhanced security.',
    hasFullCaseStudy: false,
    signatureInteraction: 'Seamless route guarding with instant authentication state checks',
    architectureDecision: 'Context-driven Auth Provider wrapping React Router outlet for zero-flicker protection',
    problemStatement: 'SaaS portal required robust client-side route protection and auth state handling across page refreshes.'
  },
  {
    id: 'aistudio',
    slug: 'ai-code-studio-ide',
    index: '06',
    title: 'AI Code Studio & Prompt Workbench IDE',
    subtitle: 'React.js · TypeScript · Monaco Editor · OpenAI API · Tailwind CSS',
    category: 'AI Integration & Developer Tools',
    period: '2024',
    description: 'Designed and developed an AI-powered code generation & refactoring studio featuring live Monaco Code Editor integration, AST syntax parsing, diff comparison, and real-time streaming completions.',
    image: '/assets/aistudio.png',
    techStack: ['React.js', 'TypeScript', 'Monaco Editor', 'OpenAI API', 'Tailwind CSS', 'Framer Motion'],
    githubUrl: 'https://github.com/ahmed-mabrouk22as/portfolio',
    cvBullets: [
      'Engineered an interactive AI developer workbench with live Monaco Editor syntax parsing, snippet export, and streaming token responses.',
      'Implemented client-side AST tokenization and customizable prompt presets for automatic code refactoring, bug fixing, and unit test generation.'
    ],
    honestReflection: 'Would implement Web Workers for offline AST code analysis and WebAssembly-based language server protocol (LSP) handling.',
    hasFullCaseStudy: true,
    signatureInteraction: 'Real-time side-by-side AST code diff viewer with live AI prompt completion',
    architectureDecision: 'Decoupled streaming reader chunk processor into custom React hook with zero frame drops during heavy token streams',
    problemStatement: 'Developers required a clean, distraction-free environment to generate, test, and compare AI-suggested code snippets without leaving their React workflow.'
  },
  {
    id: 'fintech',
    slug: 'fintech-realtime-terminal',
    index: '07',
    title: 'FinTech Real-Time Crypto & Stock Market Terminal',
    subtitle: 'React.js · WebSocket API · Lightweight Charts · Redux Toolkit · Tailwind CSS',
    category: 'Real-Time Data & FinTech',
    period: '2024',
    description: 'Built a high-frequency financial terminal with live WebSocket ticker feeds, interactive candlestick charts, watchlists, portfolio PnL calculator, and dark glassmorphic UI.',
    image: '/assets/fintech.png',
    techStack: ['React.js', 'WebSocket API', 'Redux Toolkit', 'Lightweight Charts', 'Tailwind CSS'],
    githubUrl: 'https://github.com/ahmed-mabrouk22as/portfolio',
    cvBullets: [
      'Architected a real-time market data dashboard streaming live WebSocket prices across 50+ currency pairs with sub-50ms render latency.',
      'Integrated Lightweight Charts for interactive candlestick data visualization, technical indicators, and dynamic interval switching (1m, 1h, 1d).'
    ],
    honestReflection: 'Would use RxJS observables for WebSocket stream multiplexing and canvas-based orderbook rendering.',
    hasFullCaseStudy: true,
    signatureInteraction: 'Sub-50ms WebSocket price updates with color-flashing gain/loss animations',
    architectureDecision: 'Throttled WebSocket tick updates using requestAnimationFrame batching to preserve 60fps chart rendering',
    problemStatement: 'Traders required a zero-lag financial terminal to monitor live crypto and forex prices without browser tab slowdowns.'
  },
  {
    id: 'telehealth',
    slug: 'telehealth-medical-platform',
    index: '08',
    title: 'Telehealth & Electronic Health Records (EHR) Portal',
    subtitle: 'React.js · WebRTC · Redux Toolkit · Tailwind CSS · REST API',
    category: 'Healthcare & Real-Time Video',
    period: '2024',
    description: 'Engineered a HIPAA-compliant medical portal for virtual doctor consultations, live WebRTC video calling, online appointment scheduling, and patient health record management.',
    image: '/assets/telehealth.png',
    techStack: ['React.js', 'WebRTC', 'Redux Toolkit', 'Tailwind CSS', 'REST API'],
    githubUrl: 'https://github.com/ahmed-mabrouk22as/portfolio',
    cvBullets: [
      'Architected a telehealth patient portal with secure WebRTC video room integration, online prescription viewer, and automated appointment reminders.',
      'Integrated encrypted client-side health data storage and responsive scheduling calendar with multi-timezone support.'
    ],
    honestReflection: 'Would implement Socket.io signaling servers with TURN fallback relays for low-latency peer connections on strict firewalls.',
    hasFullCaseStudy: true,
    signatureInteraction: 'Instant peer-to-peer WebRTC video room initiation with live doctor chat',
    architectureDecision: 'Separated WebRTC peer connection manager into an isolated singleton service outside React component state',
    problemStatement: 'Patients required a secure, instant video consultation platform that loaded medical histories without screen lag on mobile devices.'
  },
  {
    id: 'lms',
    slug: 'ai-lms-learning-platform',
    index: '09',
    title: 'Interactive AI Learning Management System (LMS)',
    subtitle: 'React.js · TypeScript · Video.js · Tailwind CSS · Context API',
    category: 'EdTech & Interactive Video',
    period: '2024',
    description: 'Created a modern online learning portal featuring video course streaming, interactive quiz engines, automated certificate generation, and AI lesson summarization.',
    image: '/assets/lms.png',
    techStack: ['React.js', 'TypeScript', 'Video.js', 'Tailwind CSS', 'Context API', 'Framer Motion'],
    githubUrl: 'https://github.com/ahmed-mabrouk22as/portfolio',
    cvBullets: [
      'Developed a video learning platform with interactive video playback tracking, quiz state persistence, and dynamic certificate downloads.',
      'Implemented AI-powered transcript search allowing students to jump directly to specific timestamps within video lectures.'
    ],
    honestReflection: 'Would use HLS.js adaptive bitrate streaming to auto-adjust video resolution based on network speed.',
    hasFullCaseStudy: true,
    signatureInteraction: 'Clickable AI transcript timestamps jumping directly to video keyframes',
    architectureDecision: 'Normalized course curriculum state tree allowing instant lesson switching with progress autosave',
    problemStatement: 'Students needed an engaging learning experience that remembered video progress and allowed quick searching through long lectures.'
  },
  {
    id: 'travel',
    slug: 'smart-travel-booking-engine',
    index: '10',
    title: 'Smart Travel & Flight Booking Experience',
    subtitle: 'React.js · Redux Toolkit · Mapbox GL · Tailwind CSS · REST API',
    category: 'Travel & Geospatial Search',
    period: '2024',
    description: 'Built an end-to-end travel booking platform featuring interactive Mapbox destination discovery, flight search comparison, seat selection, and hotel reservation flows.',
    image: '/assets/travel.png',
    techStack: ['React.js', 'Redux Toolkit', 'Mapbox GL', 'Tailwind CSS', 'REST API'],
    githubUrl: 'https://github.com/ahmed-mabrouk22as/portfolio',
    cvBullets: [
      'Designed a responsive flight & hotel booking engine with custom Mapbox GL interactive cluster maps and multi-city search filters.',
      'Integrated an interactive visual seat selection matrix and multi-currency pricing converter.'
    ],
    honestReflection: 'Would implement server-sent events (SSE) for live fare drop notifications and price trend predictions.',
    hasFullCaseStudy: true,
    signatureInteraction: 'Interactive 3D Mapbox cluster markers updating filtered hotel cards instantly on map drag',
    architectureDecision: 'Debounced map viewport bounds listener syncing active bounds with Redux search slice',
    problemStatement: 'Travelers required a fast, map-centric booking portal to compare flight prices and hotel locations on an interactive canvas.'
  }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'core',
    name: 'Core Languages',
    description: 'Fundamental web programming standards',
    skills: [
      { name: 'JavaScript (ES6+)', highlight: true },
      { name: 'TypeScript', highlight: true },
      { name: 'HTML5' },
      { name: 'CSS3' }
    ]
  },
  {
    id: 'frameworks',
    name: 'Frameworks & Libraries',
    description: 'Component architecture & global state',
    skills: [
      { name: 'React.js', highlight: true },
      { name: 'Redux / Redux Toolkit', highlight: true },
      { name: 'Context API' },
      { name: 'React Router' }
    ]
  },
  {
    id: 'styling',
    name: 'Styling & Design',
    description: 'Responsive design tokens & layout',
    skills: [
      { name: 'Tailwind CSS', highlight: true },
      { name: 'Bootstrap' },
      { name: 'Sass / SCSS' },
      { name: 'Responsive & Mobile-First' }
    ]
  },
  {
    id: 'integration',
    name: 'Integration & APIs',
    description: 'RESTful endpoints & data protocols',
    skills: [
      { name: 'RESTful APIs', highlight: true },
      { name: 'Axios' },
      { name: 'Fetch API' },
      { name: 'JSON' }
    ]
  },
  {
    id: 'tools',
    name: 'Tools & Workflow',
    description: 'Developer environment & UI handoff',
    skills: [
      { name: 'Git & GitHub', highlight: true },
      { name: 'Vite' },
      { name: 'Webpack' },
      { name: 'npm / yarn' },
      { name: 'Chrome DevTools' },
      { name: 'Figma (UI handoff)' }
    ]
  },
  {
    id: 'motion',
    name: 'UI/UX & Animation',
    description: 'Polished visual effects & micro-interactions',
    skills: [
      { name: 'Framer Motion', highlight: true },
      { name: 'Glassmorphism', highlight: true },
      { name: 'Dark Mode Implementation', highlight: true },
      { name: 'Micro-interactions & Smooth Transitions' }
    ]
  },
  {
    id: 'mobile',
    name: 'Mobile / Cross-Platform',
    description: 'Cross-platform app interfaces',
    skills: [
      { name: 'React Native', highlight: true },
      { name: 'Expo' },
      { name: 'Cross-Platform UI Design' }
    ]
  }
];

export const SOFT_SKILLS: SoftSkill[] = [
  { name: 'Leadership & Team Coordination', description: 'Experienced in guiding and organizing teams toward shared goals.' },
  { name: 'Effective Communication', description: 'Confident communication with clients, teammates, and stakeholders.' },
  { name: 'Problem-Solving & Critical Thinking', description: 'Analytical approach to debugging and technical challenges.' },
  { name: 'Time Management', description: 'Reliable delivery of multiple projects under tight deadlines.' },
  { name: 'Adaptability & Fast Learning', description: 'Quick to pick up new tools and project requirements.' },
  { name: 'Attention to Detail', description: 'Strong focus on pixel-perfect, polished UI execution.' },
  { name: 'Teamwork & Collaboration', description: 'Comfortable working within cross-functional teams.' },
  { name: 'Initiative & Self-Motivation', description: 'Proactive, self-driven approach to work and learning.' },
  { name: 'Responsibility & Reliability', description: 'Consistent track record of following through on commitments.' }
];

export const MILESTONES: Milestone[] = [
  {
    id: 'degree',
    year: '2020–2024',
    title: "Bachelor's Degree in Artificial Intelligence (Excellent with Honors)",
    institution: 'Faculty of Computers and Artificial Intelligence, Beni Suef National University',
    description: 'Graduated with overall Grade of Excellent with First Class Honors (امتياز مع مرتبة الشرف). Served as Batch Leader (Student Representative): official leader and link between students and faculty, organizing study groups and batch-wide technical logistics.',
    badge: 'Excellent with Honors',
    type: 'education'
  },
  {
    id: 'freelance',
    year: '2024–Present',
    title: 'Front-End Developer (React.js)',
    institution: 'Freelance (2 Years Active)',
    description: 'Designed & developed responsive web applications, converted Figma mockups to pixel-perfect React components, integrated REST APIs, and delivered e-commerce, dashboard, and SaaS platforms end-to-end.',
    badge: '2 Years Freelance',
    type: 'experience'
  },
  {
    id: 'iti',
    year: '2024',
    title: 'Information Technology Institute (ITI)',
    institution: 'Front-End Web Development Track',
    description: 'Intensive professional training in modern JavaScript, React architecture, team Git workflows, component lifecycle optimization, and clean code principles.',
    badge: 'ITI Training',
    type: 'training'
  },
  {
    id: 'nti',
    year: '2023',
    title: 'National Telecommunication Institute (NTI)',
    institution: 'Web Development Training',
    description: 'Professional technical training focused on responsive layout grid systems, cross-browser compatibility, API integrations, and modern web standards.',
    badge: 'NTI Training',
    type: 'training'
  },
  {
    id: 'meta',
    year: '2024',
    title: 'Meta Front-End Developer Professional Certificate',
    institution: 'Coursera / Meta',
    description: 'Professional certificate program covering React Basics & Advanced, Version Control, UX/UI Principles, Principles of Software Engineering, and Capstone Project.',
    badge: 'Meta Certified',
    type: 'certification'
  },
  {
    id: 'udemy-react',
    year: '2024',
    title: 'React - The Complete Guide',
    institution: 'Udemy',
    description: 'Comprehensive mastery of React hooks, state management, Redux Toolkit, React Router, custom hooks, and component patterns.',
    badge: 'Udemy Certified',
    type: 'certification'
  },
  {
    id: 'udemy-js',
    year: '2024',
    title: 'The Complete JavaScript Course 2024',
    institution: 'Udemy',
    description: 'Deep dive into modern ES6+, asynchronous JavaScript (Promises/Async-Await), DOM manipulation, closures, and object-oriented JS.',
    badge: 'Udemy Certified',
    type: 'certification'
  },
  {
    id: 'fcc-js',
    year: '2023',
    title: 'JavaScript Algorithms and Data Structures',
    institution: 'freeCodeCamp',
    description: 'Algorithmic problem solving, object-oriented programming, functional programming, and data structures certification.',
    badge: 'freeCodeCamp',
    type: 'certification'
  },
  {
    id: 'fcc-responsive',
    year: '2023',
    title: 'Responsive Web Design',
    institution: 'freeCodeCamp',
    description: 'HTML5, CSS3, Flexbox, CSS Grid, and responsive media query design systems certification.',
    badge: 'freeCodeCamp',
    type: 'certification'
  }
];

export const VOLUNTEERING: VolunteeringItem[] = [
  {
    id: 'resala',
    role: 'Team Leader',
    organization: 'Resala Charity Organization',
    period: '2018–Present',
    description: 'Led a volunteer team in planning and executing community initiatives — delegating tasks, managing logistics, and coordinating members to achieve campaign goals.'
  },
  {
    id: 'lifemakers',
    role: 'Team Leader',
    organization: 'Life Makers',
    period: '2020–Present',
    description: 'Led and mentored a volunteer team across multiple community-development initiatives, strengthening leadership, decision-making, and cross-team communication skills.'
  },
  {
    id: 'ieee',
    role: 'Volunteer Member',
    organization: 'IEEE Student Branch',
    period: '2021–2024',
    description: 'Contributed to technical and community events as an active member, collaborating with cross-functional teams on planning and execution.'
  },
  {
    id: 'yly',
    role: 'HR Volunteer',
    organization: 'Young Leaders for Yourself (YLY)',
    period: '2021–2023',
    description: 'Supported HR-related activities including member recruitment, onboarding, and internal coordination, building strong organizational and people skills.'
  }
];

export const STATS = [
  { value: '2+', label: 'Years Freelance Experience' },
  { value: '5', label: 'Shipped Flagship Web Apps' },
  { value: '8', label: 'Years Community Volunteering' }
];
