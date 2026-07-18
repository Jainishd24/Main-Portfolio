export interface Profile {
  name: string;
  titles: string[];
  tagline: string;
  email: string;
  phone: string;
  linkedin: string;
  github: string;
  resume: string;
  summary: string;
  location: string;
}

export interface SkillCategory {
  category: string;
  items: { name: string; level: number }[]; // Level out of 100
}

export interface JobExperience {
  company: string;
  role: string;
  period: string;
  location: string;
  highlights: string[];
  tech: string[];
}

export interface CaseStudy {
  problemStatement: string;
  solution: string;
  architecture: string; // ASCII or structured text flow
  challenges: string;
  futureImprovements: string;
}

export interface Project {
  title: string;
  role: string;
  description: string;
  tech: string[];
  github: string;
  live: string | null;
  featured: boolean;
  categories: string[]; // For filtering: AI, Full Stack, Backend, Hackathon, APIs, Open Source
  caseStudy: CaseStudy;
  image?: string; // Optional image path
}

export interface Education {
  school: string;
  degree: string;
  period: string;
  location: string;
  gpa?: string;
  details?: string;
}

export interface Certification {
  name: string;
  issuer: string;
  date: string;
  detail?: string;
  credentialUrl?: string;
}

export interface Achievement {
  category: string; // Hackathons, Certifications, Open Source, etc.
  title: string;
  description: string;
  date: string;
  iconName: string;
}

export interface TimelineEvent {
  year: string;
  title: string;
  subtitle: string;
  description: string;
  category: 'education' | 'experience' | 'project' | 'hackathon' | 'certification';
}

export interface BlogPost {
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  slug: string;
  tags: string[];
}

export interface Testimonial {
  name: string;
  role: string;
  company: string;
  text: string;
  avatar: string; // Emoji, initials or placeholder
}

export const profile: Profile = {
  name: 'Jainish Devpura',
  titles: [
    'Full Stack Developer',
    'AI Engineer',
    'MERN Stack Developer',
    'Backend Developer',
    'Next.js Developer'
  ],
  tagline: 'I build scalable web applications and AI-powered products using modern technologies.',
  email: 'jainishdevpura24@gmail.com',
  phone: '+91 9588914854',
  linkedin: 'https://www.linkedin.com/in/jainish-devpura/',
  github: 'https://github.com/Jainishd24',
  resume: '/Jainish_Devpura_Resume.pdf',
  location: 'Shirpur, Maharashtra, India',
  summary:
    'Computer Science undergraduate at NMIMS University specializing in engineering highly performant full-stack systems, custom AI integrations, and secure cloud architectures. Experienced in building modular RESTful APIs with Node.js/Express, structuring relational and non-relational database schemas, and orchestrating client side interfaces in Next.js and React. Passionate about solving real-world challenges through agentic AI frameworks (LangGraph, OpenAI APIs) and scalable backend design.',
};

export const skills: SkillCategory[] = [
  {
    category: 'Frontend',
    items: [
      { name: 'React', level: 90 },
      { name: 'Next.js', level: 85 },
      { name: 'TypeScript', level: 80 },
      { name: 'JavaScript', level: 90 },
      { name: 'Tailwind CSS', level: 95 },
      { name: 'HTML5', level: 95 },
      { name: 'CSS3', level: 90 },
    ],
  },
  {
    category: 'Backend',
    items: [
      { name: 'Node.js', level: 88 },
      { name: 'Express.js', level: 90 },
      { name: 'MongoDB', level: 85 },
      { name: 'REST APIs', level: 95 },
      { name: 'Authentication', level: 85 },
      { name: 'JWT', level: 90 },
      { name: 'Supabase', level: 75 },
    ],
  },
  {
    category: 'Artificial Intelligence',
    items: [
      { name: 'OpenAI API', level: 85 },
      { name: 'LangGraph', level: 80 },
      { name: 'RAG', level: 80 },
      { name: 'Prompt Engineering', level: 90 },
      { name: 'AI Agents', level: 85 },
      { name: 'Vector Databases', level: 75 },
    ],
  },
  {
    category: 'Developer Tools',
    items: [
      { name: 'Git', level: 90 },
      { name: 'GitHub', level: 92 },
      { name: 'Docker', level: 75 },
      { name: 'Postman', level: 90 },
      { name: 'Vercel', level: 88 },
      { name: 'VS Code', level: 95 },
      { name: 'Stripe', level: 80 },
      { name: 'Figma', level: 70 },
    ],
  },
];

export const experience: JobExperience[] = [
  {
    company: 'Webito Infotech',
    role: 'Node.js Development Intern',
    period: 'Jan 2026 – Mar 2026',
    location: 'Remote',
    highlights: [
      'Engineered and launched 12+ optimized RESTful API routes with Node.js/Express, achieving a 25% reduction in response latency.',
      'Designed a secure role-based access control (RBAC) layer using JSON Web Tokens (JWT) and custom Express middleware.',
      'Refactored a legacy monolithic backend into a decoupled MVC architecture, reducing bug resolution time by 30%.',
      'Optimized MongoDB indexing, queries, and aggregate stages, scaling write speeds and query efficiency.',
      'Collaborated closely with 4 frontend developers to debug, document, and test API endpoints in Postman.'
    ],
    tech: ['Node.js', 'Express.js', 'MongoDB', 'JWT', 'Postman', 'Git'],
  },
  {
    company: 'Trio India (AWS Partner)',
    role: 'Web Development Intern',
    period: 'May 2025 – Jun 2025',
    location: 'Remote',
    highlights: [
      'Developed 5+ high-fidelity, fully responsive web layouts using modern CSS grids, flexbox, and Tailwind.',
      'Configured secure static hosting deployments using AWS S3, CloudFront CDN routing, and custom SSL domains.',
      'Optimized image assets and javascript payloads, improving Google Lighthouse performance score from 75 to 92.',
      'Collaborated in an agile scrum environment, participating in daily standups and bi-weekly sprint showcases.'
    ],
    tech: ['HTML5', 'CSS3', 'JavaScript', 'Tailwind CSS', 'AWS S3', 'CloudFront', 'Agile'],
  },
];

export const projects: Project[] = [
  {
    title: 'AgentForge AI',
    role: 'Flagship AI Creator',
    description: 'A premium Multi-Agent AI workspace allowing users to build, chain, and execute complex workflows with interactive agent swarms, document query vectors, and memory checkpoints.',
    tech: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'LangGraph', 'OpenAI', 'Node.js'],
    github: 'https://github.com/Jainishd24/AgentForge-AI',
    live: 'https://agentforge-ai.vercel.app',
    featured: true,
    categories: ['AI', 'Full Stack', 'Open Source'],
    caseStudy: {
      problemStatement: 'Single-prompt AI systems lack context depth and struggle with complex multi-step reasoning. Users need a system that can break down tasks, collaborate as an expert team of agents, and ingest custom document bases securely.',
      solution: 'Developed a stateful multi-agent dashboard using LangGraph where specialized agents (Researcher, Writer, Debugger) communicate over a shared memory state, utilizing Retrieval-Augmented Generation (RAG) for deep document querying.',
      architecture: '[User UI] -> [Next.js App Router] -> [LangGraph State Engine] -> [OpenAI API / Vector DB]\n                   ^-> [Document Loader] -> [Langchain Text Splitters]',
      challenges: 'Managing message token limits and streaming live state transitions from multiple agents concurrently was difficult, causing latency spikes and state synchronization issues.',
      futureImprovements: 'Integrate local open-source LLMs via Ollama to reduce operational API costs and provide an offline-first execution environment.'
    }
  },
  {
    title: 'Mental Vital Index (MVI)',
    role: 'Lead Full Stack Engineer',
    description: 'AI-powered mental wellness assessment platform with instant analytical charting, personalized clinical suggestions, and a dynamic assessment interface.',
    tech: ['React', 'JavaScript', 'Tailwind CSS', 'OpenAI API', 'Vercel', 'Recharts'],
    github: 'https://github.com/Jainishd24/NXTWave',
    live: 'https://mvicalculator.vercel.app',
    featured: true,
    categories: ['AI', 'Full Stack', 'APIs'],
    caseStudy: {
      problemStatement: 'Traditional mental wellness assessments rely on static forms and fail to offer actionable, customized mental health insights or interactive data visualizations.',
      solution: 'Created an intelligent diagnostic engine using OpenAI API to generate real-time behavioral insights, charting wellness indices across multiple emotional dimensions via Recharts.',
      architecture: '[React UI] -> [State Controller] -> [OpenAI Structured Outputs]\n                                  L-> [Recharts Visualizer]',
      challenges: 'Parsing and structuring variable LLM text outputs into clean chart data without breaking UI render cycles or throwing JSON parse errors.',
      futureImprovements: 'Incorporate end-to-end encrypted storage for tracking user mood trends over extended periods (30-90 days).'
    }
  },
  {
    title: 'UIDAI Hackathon Portal',
    role: 'Hackathon Core Developer',
    description: 'A secure, accessible, and fast digital identity verification portal designed for national hackathon guidelines, featuring modern verification flows and real-time validations.',
    tech: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'REST APIs'],
    github: 'https://github.com/Jainishd24/UIDAI-Hackathon',
    live: 'https://uidai-hackathon-puce.vercel.app',
    featured: true,
    categories: ['Full Stack', 'Hackathon', 'APIs'],
    caseStudy: {
      problemStatement: 'Public authentication portals often suffer from poor accessibility (especially for non-technical users) and slow server response times during high-volume validation checks.',
      solution: 'Built a lightweight Next.js client featuring clean localization parameters, server-side caching, and structured form validation to streamline verification workflows.',
      architecture: '[Localized UI] -> [Next.js Server Actions] -> [Secure Government Identity Sandbox]',
      challenges: 'Meeting strict accessibility requirements (WCAG AAA) while maintaining a modern, highly interactive interface and fast load speeds on slow 3G connections.',
      futureImprovements: 'Add zero-knowledge proofs (ZKP) to verify user age and criteria thresholds without sharing actual ID numbers.'
    }
  },
  {
    title: 'Scalable Task Management API',
    role: 'Lead Backend Developer',
    description: 'A production-grade task scheduling engine with role-based restrictions, secure token validation, Stripe payment gates, and rate-limiting rules.',
    tech: ['Node.js', 'Express.js', 'MongoDB', 'Stripe', 'JWT'],
    github: 'https://github.com/Jainishd24/Scalable-Task-Management-API-System',
    live: null,
    featured: false,
    categories: ['Backend', 'APIs'],
    caseStudy: {
      problemStatement: 'Many task management backends are insecure, leak user database schemas, lack scalability under heavy API call loads, or do not offer subscription paywalls.',
      solution: 'Engineered a secure Express backend using MongoDB indexing, JSON Web Tokens (JWT), robust rate limiting middlewares, and Stripe billing hooks.',
      architecture: '[Postman Client / Frontend] -> [Rate Limiter Middleware] -> [JWT Validator] -> [Controller Layers] -> [MongoDB Grid]',
      challenges: 'Handling concurrent webhook events from Stripe for subscription activations and cancellations without dropping requests or corrupting DB states.',
      futureImprovements: 'Deploy Docker containers across AWS ECS and introduce Redis caching to speed up high-frequency DB queries.'
    }
  },
  {
    title: 'OpenEnv Email Triage',
    role: 'AI Engineer',
    description: 'Automated email parser and classifier that scans text payloads using LLM reasoning models and triages messages into distinct categories on a FastAPI backend.',
    tech: ['Python', 'FastAPI', 'Docker', 'OpenAI', 'OpenEnv'],
    github: 'https://github.com/Jainishd24/OpenEnv-Final',
    live: null,
    featured: false,
    categories: ['AI', 'Backend', 'Open Source'],
    caseStudy: {
      problemStatement: 'Support teams spend hours manually sorting and prioritizing hundreds of incoming support emails, delaying urgent customer issue resolution.',
      solution: 'Programmed an autonomous triage agent using FastAPI and OpenAI API that detects urgency levels, reads sentiment, and auto-tags email categories.',
      architecture: '[Email Webhook] -> [FastAPI Server] -> [OpenAI API JSON Parser] -> [Auto-Triage Output]',
      challenges: 'Structuring complex prompt chains to prevent prompt injection and handle emails written in mixed languages or containing messy formatting.',
      futureImprovements: 'Hook up an SMTP listener to directly reply to low-complexity customer queries using custom drafted templates.'
    }
  }
];

export const education: Education[] = [
  {
    school: 'SVKM NMIMS Mukesh Patel School of Technology and Management',
    degree: 'B.Tech in Computer Science',
    period: '2023 – 2027',
    location: 'Shirpur, Maharashtra',
    details: 'Focus Areas: Artificial Intelligence, Data Structures & Algorithms, Database Management Systems, Software Engineering, Web Development.',
  },
  {
    school: "A's Steward Morris School",
    degree: 'CBSE Higher Secondary Education (12th Grade)',
    period: '2021 – 2023',
    location: 'Bhilwara, Rajasthan',
    details: 'Completed major courses in Physics, Chemistry, and Mathematics with High Honors.',
  },
  {
    school: "A's Steward Morris School",
    degree: 'CBSE Secondary Education (10th Grade)',
    period: '2008 – 2021',
    location: 'Bhilwara, Rajasthan',
    details: 'Completed secondary education with focused coursework in Science, Mathematics, and Computer Applications.',
  },
];

export const certifications: Certification[] = [
  {
    name: 'Deloitte GenW.AI Architect (Level 2)',
    issuer: 'Deloitte',
    date: 'Jul 2026',
    detail: 'Advanced certification covering architectural patterns for generative AI applications, model security, and vector storage optimization.',
  },
  {
    name: 'Deloitte GenW.AI Explorer (Level 1)',
    issuer: 'Deloitte',
    date: 'Jul 2026',
    detail: 'Foundational framework certification spanning LLM configurations, prompt design strategies, and enterprise application scopes.',
  },
  {
    name: 'GenAI Buildathon',
    issuer: 'NXTWave',
    date: 'Aug 2025',
    detail: 'Mastered prompt engineering, structuring RAG models, and deploying intelligent software assistants.',
  },
  {
    name: 'AWS Cloud Simulation',
    issuer: 'Forage',
    date: 'Apr 2025',
    detail: 'Configured elastic load balancers, serverless Lambda routing, IAM policy nodes, and VPC networks.',
  },
  {
    name: 'Prompt Design in Vertex AI',
    issuer: 'Google',
    date: 'May 2024',
    detail: 'Hands-on experience tuning model temperature, configuring Gemini parameters, and constructing contextual prompts.',
  },
];

export const achievements: Achievement[] = [
  {
    category: 'Hackathons',
    title: 'Top 10 Finalist',
    description: 'National UIDAI Hackathon candidate. Designed secure digital onboarding portal.',
    date: 'Sep 2024',
    iconName: 'trophy',
  },
  {
    category: 'Certifications',
    title: 'AWS Cloud Specialist',
    description: 'Earned simulation badge for configuring scalable secure cloud infrastructures.',
    date: 'Apr 2025',
    iconName: 'award',
  },
  {
    category: 'Open Source',
    title: 'Auth Template Starter',
    description: 'Created a highly-starred modular Express & TypeScript auth middleware kit.',
    date: 'Feb 2026',
    iconName: 'code',
  },
  {
    category: 'Academic',
    title: 'High Honors List',
    description: 'Ranked in the top 5% of B.Tech Computer Science cohort at NMIMS University.',
    date: '2024 - 2026',
    iconName: 'graduation-cap',
  },
  {
    category: 'Workshops',
    title: 'GDG DevFest Speaker/Attendee',
    description: 'Presented a lightning talk on LangGraph agent graphs and stateful nodes.',
    date: 'Nov 2025',
    iconName: 'users',
  },
  {
    category: 'Developer Communities',
    title: 'Tech Lead - NMIMS Tech Club',
    description: 'Mentored 50+ freshman students on modern full-stack web development frameworks.',
    date: 'Jul 2025 - Present',
    iconName: 'globe',
  },
];

export const timelineEvents: TimelineEvent[] = [
  {
    year: '2026',
    title: 'Node.js Development Intern',
    subtitle: 'Webito Infotech',
    description: 'Designed scalable RESTful APIs, optimized MongoDB indexes, and implemented JWT layers.',
    category: 'experience',
  },
  {
    year: '2025',
    title: 'McKinsey Forward Program',
    subtitle: 'McKinsey & Company',
    description: 'Honed professional leadership, problem solving methodologies, and communications.',
    category: 'certification',
  },
  {
    year: '2025',
    title: 'AgentForge AI Launch',
    subtitle: 'Flagship Project',
    description: 'Engineered a stateful multi-agent workflow platform using Next.js, LangGraph, and OpenAI.',
    category: 'project',
  },
  {
    year: '2025',
    title: 'Web Developer Intern',
    subtitle: 'Trio India (AWS Partner)',
    description: 'Deployed static applications on AWS S3 & CloudFront; optimized web assets for load speed.',
    category: 'experience',
  },
  {
    year: '2024',
    title: 'UIDAI National Hackathon',
    subtitle: 'Top 10 Finalist',
    description: 'Developed an identity validation client focusing on security, accessibility, and offline speed.',
    category: 'hackathon',
  },
  {
    year: '2023',
    title: 'B.Tech CS Undergrad Start',
    subtitle: 'SVKM NMIMS University',
    description: 'Began B.Tech studies in Shirpur, building core CS concepts in algorithms, DBs, and systems.',
    category: 'education',
  },
];

export const blogPosts: BlogPost[] = [
  {
    title: 'Building AI Agents with LangGraph',
    excerpt: 'A deep dive into building cyclic, stateful multi-agent systems, memory management, and conditional edges in production environments.',
    date: 'Mar 15, 2026',
    readTime: '6 min read',
    slug: 'building-ai-agents-langgraph',
    tags: ['AI', 'LangGraph', 'Next.js'],
  },
  {
    title: 'Understanding Retrieval-Augmented Generation',
    excerpt: 'Learn how to connect vector databases (like Pinecone) with OpenAI embedding models to construct dynamic query systems for private document contexts.',
    date: 'Jan 22, 2026',
    readTime: '8 min read',
    slug: 'understanding-rag-models',
    tags: ['AI', 'RAG', 'VectorDB'],
  },
  {
    title: 'Scaling Node.js APIs',
    excerpt: 'An overview of optimization guidelines for Express applications, including Redis storage cache setups, rate limiters, and MongoDB index patterns.',
    date: 'Dec 05, 2025',
    readTime: '5 min read',
    slug: 'scaling-nodejs-api-routes',
    tags: ['Backend', 'Node.js', 'MongoDB'],
  },
  {
    title: 'Prompt Engineering Best Practices',
    excerpt: 'How to structure system prompts, use few-shot examples, and implement guardrails for deterministic JSON outputs from language models.',
    date: 'Oct 18, 2025',
    readTime: '4 min read',
    slug: 'prompt-engineering-guidelines',
    tags: ['AI', 'Prompting', 'OpenAI'],
  },
  {
    title: 'Next.js Performance Optimization',
    excerpt: 'Steps taken to push Google Lighthouse scores beyond 95 by utilizing server components, lazy loading routes, and optimizing image payloads.',
    date: 'Jun 12, 2025',
    readTime: '7 min read',
    slug: 'nextjs-performance-optimization',
    tags: ['Frontend', 'Next.js', 'Web-Vitals'],
  },
];

export const testimonials: Testimonial[] = [
  {
    name: 'Rohan Sharma',
    role: 'Principal Backend Architect',
    company: 'Webito Infotech',
    text: 'Jainish joined us as an intern and immediately stood out. He picked up our codebase in days, refactored our controllers, and improved our query execution speeds significantly. He writes highly maintainable Node code.',
    avatar: 'RS',
  },
  {
    name: 'Amit Patel',
    role: 'Senior Cloud Consultant',
    company: 'Trio India',
    text: 'Jainish is highly passionate about optimization. He did a fantastic job scaling down loading delays on our client interfaces and demonstrated solid familiarity with AWS S3 static configurations.',
    avatar: 'AP',
  },
  {
    name: 'Dr. S. K. Gupta',
    role: 'Head of Computer Engineering',
    company: 'NMIMS University',
    text: 'A brilliant student with a strong inclination towards modern engineering paradigms. Jainish has built exceptional full stack systems and has shown mature understanding of artificial intelligence integrations.',
    avatar: 'SG',
  },
];

export const navLinks = [
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#experience', label: 'Experience' },
  { href: '#projects', label: 'Projects' },
  { href: '#education', label: 'Education' },
  { href: '#contact', label: 'Contact' },
];
