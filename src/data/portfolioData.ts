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
  items: string[];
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
  categories: string[]; // For filtering: AI, Full Stack, Backend, Hackathon, APIs
  caseStudy: CaseStudy;
  image?: string;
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

export const profile: Profile = {
  name: 'Jainish Devpura',
  titles: [
    'Full Stack Developer',
    'Backend Developer',
    'AI Developer',
    'Node.js Developer',
    'Next.js Developer',
  ],
  tagline:
    'I build scalable backends, full stack web apps, and RAG-powered AI projects.',
  email: 'jainishdevpura24@gmail.com',
  phone: '+91 9588914854',
  linkedin: 'https://www.linkedin.com/in/jainish-devpura/',
  github: 'https://github.com/Jainishd24',
  resume: '/Jainish_Devpura_Resume.pdf',
  location: 'Shirpur, Maharashtra, India',
  summary:
    'Final-year B.Tech Computer Science student at NMIMS MPSTME, Shirpur. I build RESTful APIs with Node.js, Express.js and MongoDB, full stack apps with React and Next.js, and applied AI projects using Python, scikit-learn and retrieval-augmented generation (RAG). I interned as a Node.js developer at Webito Infotech, working on a multi-tenant task management backend with JWT authentication, role-based access control and Stripe payments.',
};

export const skills: SkillCategory[] = [
  {
    category: 'Languages',
    items: ['Python', 'JavaScript', 'TypeScript', 'C++', 'SQL'],
  },
  {
    category: 'Frontend',
    items: ['React.js', 'Next.js', 'Tailwind CSS', 'HTML/CSS'],
  },
  {
    category: 'Backend',
    items: [
      'Node.js',
      'Express.js',
      'RESTful APIs',
      'JWT Authentication',
      'RBAC',
      'Stripe',
      'Joi',
    ],
  },
  {
    category: 'Databases',
    items: ['MongoDB (Mongoose)', 'SQL', 'DBMS'],
  },
  {
    category: 'Artificial Intelligence',
    items: [
      'Scikit-learn',
      'NLP',
      'LangChain',
      'OpenRouter API',
      'RAG',
      'Prompt Engineering',
      'Pandas',
      'NumPy',
      'Streamlit',
    ],
  },
  {
    category: 'Developer Tools',
    items: ['Git', 'GitHub', 'Postman', 'Vercel', 'VS Code'],
  },
];

export const experience: JobExperience[] = [
  {
    company: 'Webito Infotech',
    role: 'Node.js Development Intern',
    period: 'Jan 2026 – Mar 2026',
    location: 'Remote',
    highlights: [
      'Engineered RESTful APIs with Node.js, Express.js and MongoDB (Mongoose) for a multi-tenant task management platform across 10 modules, including companies, users, projects, tasks, comments and activity logs.',
      'Implemented JWT authentication, bcrypt password hashing and role-based access control (super-admin, admin, user) with reusable middleware to secure endpoints and scope data by company.',
      'Integrated Stripe Checkout and signature-verified webhooks to activate company subscription plans, with plan-based user and project limits and automatic expiry.',
      'Built a modular codebase (routes, controllers, services, models) with Joi request validation, pagination and centralized error handling.',
      'Tested and debugged APIs with Postman and worked with frontend developers to finalize request/response contracts.',
    ],
    tech: ['Node.js', 'Express.js', 'MongoDB', 'JWT', 'Stripe', 'Joi', 'Postman'],
  },
  {
    company: 'Trio India (AWS)',
    role: 'Web Development Intern',
    period: 'May 2025 – Jun 2025',
    location: 'Remote',
    highlights: [
      'Developed responsive, user-friendly web interfaces using HTML, CSS and JavaScript.',
      'Deployed web applications using AWS services, gaining hands-on experience with cloud-based hosting.',
      'Optimized UI performance and cross-browser compatibility.',
      'Collaborated in an agile environment to deliver project features within deadlines.',
    ],
    tech: ['HTML', 'CSS', 'JavaScript', 'AWS'],
  },
];

export const projects: Project[] = [
  {
    title: 'AgentForge AI',
    role: 'Full Stack & AI Developer',
    description:
      'An AI document chat workspace. Upload a PDF and chat with it through a retrieval-augmented generation (RAG) pipeline that sends only the most relevant chunks to the LLM, with streaming responses, multi-chat and chat export.',
    tech: [
      'Next.js 16',
      'React 19',
      'TypeScript',
      'LangChain',
      'OpenRouter',
      'Tailwind CSS',
      'Zustand',
    ],
    github: 'https://github.com/Jainishd24/AgentForge-AI',
    live: 'https://multi-agent-ai-rust.vercel.app/',
    featured: true,
    categories: ['AI', 'Full Stack'],
    caseStudy: {
      problemStatement:
        'Sending an entire document to an LLM for every question is wasteful and makes answers less focused on the document.',
      solution:
        'Uploaded PDFs are parsed on the server, split into chunks, and only the chunks relevant to the question are sent to the LLM as context. Responses are streamed back to the chat interface.',
      architecture: `[ PDF Upload ]
      │
      ▼
[ pdf2json parsing ]
      │
      ▼
[ LangChain Recursive Character Text Splitter ]
      │
      ▼
[ In-memory chunks ]  ◄── question ── [ Chat UI (Zustand) ]
      │
      ▼
[ Relevant chunks → OpenRouter LLM ]
      │
      ▼
[ Streamed response ]`,
      challenges:
        'Keeping retrieval lightweight without a vector database means chunks are held in memory and are not persisted across server restarts.',
      futureImprovements:
        'Vector database integration, persistent chat history, authentication, multiple file uploads, OCR for scanned PDFs, and citations with source references.',
    },
  },
  {
    title: 'Scalable Task Management API',
    role: 'Backend Developer',
    description:
      'A multi-tenant SaaS backend for task management with company-based subscription plans, JWT authentication, role-based access control, and Stripe Checkout with signature-verified webhooks.',
    tech: ['Node.js', 'Express.js', 'MongoDB', 'JWT', 'Stripe', 'Joi'],
    github: 'https://github.com/Jainishd24/Scalable-Task-Management-API-System',
    live: null,
    featured: true,
    categories: ['Backend', 'APIs'],
    caseStudy: {
      problemStatement:
        'A task management product serving many companies needs data isolation per company, role-based permissions, and a way to limit usage by subscription plan.',
      solution:
        'A modular Express API where a super-admin creates plans and companies, companies pay through Stripe Checkout, and a webhook activates them. Middleware checks the JWT, the company plan expiry and the user role on every request.',
      architecture: `[ Client ]
    │
    ▼
[ Auth middleware: JWT + plan expiry check ]
    │
    ▼
[ RBAC middleware: super-admin / admin / user ]
    │
    ▼
[ Routes → Controllers → Services → MongoDB ]

[ Stripe Checkout ] ──► [ Webhook (signature verified) ] ──► [ Activate company + plan expiry ]`,
      challenges:
        'Verifying Stripe webhook signatures requires access to the raw request body alongside normal JSON parsing, so the server captures the raw body for the webhook route.',
      futureImprovements:
        'Expose the remaining task routes, add authentication to the payment route, switch to recurring Stripe subscriptions, add Swagger documentation, rate limiting and automated tests.',
    },
  },
  {
    title: 'Judgment Law AI',
    role: 'Final Year Group Project',
    description:
      'A machine learning application that predicts bail outcomes (Granted or Rejected) from judicial case data, with an interactive Streamlit interface for case exploration and prediction.',
    tech: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'Streamlit', 'Joblib'],
    github: 'https://github.com/Jainishd24/Final-Year-Project',
    live: 'https://judgment-law-ai.streamlit.app/',
    featured: true,
    categories: ['AI'],
    caseStudy: {
      problemStatement:
        'Judicial case records are unstructured text, which makes it hard to explore patterns in past bail decisions.',
      solution:
        'Case data is cleaned and processed with Python, a scikit-learn pipeline is trained and saved with Joblib, and a Streamlit app loads the pipeline to predict an outcome from the case text, court and other inputs.',
      architecture: `[ Case dataset (CSV) ]
      │
      ▼
[ Cleaning & preprocessing (Pandas, regex) ]
      │
      ▼
[ scikit-learn pipeline → saved with Joblib ]
      │
      ▼
[ Streamlit app ] ──► [ Predicted outcome ]`,
      challenges:
        'A small dataset limits how far the model can be trusted, and using attributes such as gender as inputs raises fairness concerns that need careful evaluation.',
      futureImprovements:
        'Documented evaluation metrics, explainability for predictions, a larger dataset, and a review of bias in the input features.',
    },
  },
  {
    title: 'Mental Vital Index (MVI)',
    role: 'Full Stack Developer',
    description:
      'A web application that calculates and monitors mental vitality from structured user inputs and scoring logic, with real-time score updates in a responsive, accessible interface.',
    tech: ['React', 'JavaScript', 'TypeScript', 'Vercel'],
    github: 'https://github.com/Jainishd24/NXTWave',
    live: 'https://mvicalculator.vercel.app',
    featured: false,
    categories: ['Full Stack'],
    caseStudy: {
      problemStatement:
        'Self-assessment forms usually give a static result, with no instant feedback as answers change.',
      solution:
        'Structured inputs feed a scoring function, and React state updates the displayed score in real time as the user changes their answers.',
      architecture: `[ User inputs ]
      │
      ▼
[ React state management ]
      │
      ▼
[ Scoring logic ]
      │
      ▼
[ Live score display ]`,
      challenges:
        'Keeping the score display in sync with every input change while keeping the components reusable.',
      futureImprovements:
        'Saving score history for returning users and adding trend views over time.',
    },
  },
  {
    title: 'UIDAI Hackathon Portal',
    role: 'Developer',
    description:
      'A project built for the UIDAI Hackathon, focused on an accessible, user-centric interface.',
    tech: ['Web', 'Vercel'],
    github: 'https://github.com/Jainishd24/UIDAI-Hackathon',
    live: 'https://uidai-hackathon-puce.vercel.app',
    featured: false,
    categories: ['Hackathon', 'Full Stack'],
    caseStudy: {
      problemStatement:
        'Hackathon challenge from UIDAI that called for a clear, accessible user experience.',
      solution:
        'A web application built and deployed for the hackathon. See the repository for implementation details.',
      architecture: `[ Web client ] ──► [ Deployed on Vercel ]`,
      challenges: 'Building and shipping a working prototype within hackathon time limits.',
      futureImprovements: 'Expanding features and documenting the architecture in the repository README.',
    },
  },
];

export const education: Education[] = [
  {
    school: 'NMIMS Mukesh Patel School of Technology, Management and Engineering',
    degree: 'B.Tech in Computer Science',
    period: '2023 – 2027',
    location: 'Shirpur, Maharashtra',
  },
  {
    school: "A's Steward Morris School",
    degree: 'Class XII (CBSE)',
    period: '2023',
    location: 'Bhilwara, Rajasthan',
  },
];

export const certifications: Certification[] = [
  {
    name: 'Deloitte GenW.AI Architect (Level 2)',
    issuer: 'Deloitte',
    date: 'Jul 2026',
  },
  {
    name: 'Deloitte GenW.AI Explorer (Level 1)',
    issuer: 'Deloitte',
    date: 'Jul 2026',
  },
  {
    name: 'GenAI Buildathon',
    issuer: 'NxtWave',
    date: 'Aug 2025',
  },
  {
    name: 'AWS Cloud Simulation',
    issuer: 'Forage',
    date: 'Apr 2025',
  },
  {
    name: 'Prompt Design in Vertex AI',
    issuer: 'Google',
    date: 'May 2024',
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
