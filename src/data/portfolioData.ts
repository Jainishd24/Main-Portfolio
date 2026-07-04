export interface Profile {
  name: string;
  title: string;
  tagline: string;
  email: string;
  phone: string;
  linkedin: string;
  github: string;
  resume: string;
  summary: string;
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
}

export interface Project {
  title: string;
  description: string;
  tech: string[];
  github: string;
  live: string | null;
  featured: boolean;
  role: string; // Recruiter focus: highlight what he built
  stats?: { stars?: number; forks?: number }; // Simulated stats if needed
}

export interface Education {
  school: string;
  degree: string;
  period: string;
  location: string;
  gpa?: string;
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
  title: 'Full Stack & Backend Developer',
  tagline: 'Building scalable web applications, RESTful API systems, and secure cloud infrastructures with modern JavaScript, Node.js, and React.',
  email: 'jainishdevpura24@gmail.com',
  phone: '+91 9588914854',
  linkedin: 'https://www.linkedin.com/in/jainish-devpura/',
  github: 'https://github.com/Jainishd24',
  resume: '/Jainish_Devpura_Resume.pdf',
  summary:
    'Computer Science undergraduate with hands-on experience developing scalable full-stack web applications using the MERN stack (MongoDB, Express, React, Node) and cloud technologies. Strong foundation in backend systems engineering, RESTful API design, database schemas, and clean responsive frontends. Proven track record of delivering clean code and collaborating in remote, fast-paced environments.',
};

export const skills: SkillCategory[] = [
  {
    category: 'Languages',
    items: ['C++', 'Python', 'JavaScript (ES6+)', 'TypeScript', 'HTML5', 'CSS3'],
  },
  {
    category: 'Frameworks & Libraries',
    items: ['React.js', 'Next.js', 'Node.js', 'Express.js', 'Tailwind CSS', 'Framer Motion'],
  },
  {
    category: 'Databases & Storage',
    items: ['MongoDB', 'SQL', 'Mongoose ODM', 'Redis (Caching)'],
  },
  {
    category: 'Cloud & DevOps',
    items: ['AWS (S3, EC2)', 'Vercel', 'Netlify', 'Render', 'Git & GitHub'],
  },
  {
    category: 'Tools & Architecture',
    items: ['Postman', 'VS Code', 'RESTful APIs', 'JWT Auth', 'MVC Architecture', 'Zod (Validation)'],
  },
];

export const experience: JobExperience[] = [
  {
    company: 'Webito Infotech',
    role: 'Node.js Development Intern',
    period: 'Jan 2026 – Mar 2026',
    location: 'Remote',
    highlights: [
      'Designed and architected production-ready RESTful APIs using Node.js and Express.js, boosting backend scalability.',
      'Implemented robust secure JWT authentication and role-based access control (RBAC) layers for APIs.',
      'Refactored legacy codebases into highly modular design patterns, reducing code duplication and enhancing maintainability.',
      'Optimized MongoDB schemas, indexes, and aggregation pipelines, yielding faster query execution times.',
      'Collaborated closely with frontend engineers to integrate APIs and resolve end-to-end bugs using Postman.',
    ],
  },
  {
    company: 'Trio India (AWS Partner)',
    role: 'Web Development Intern',
    period: 'May 2025 – Jun 2025',
    location: 'Remote',
    highlights: [
      'Developed high-fidelity, responsive web interfaces leveraging modern HTML, CSS, JavaScript, and CSS utility frameworks.',
      'Deployed static and dynamic web solutions using AWS services (S3 and CloudFront CDN), configuring SSL and custom routing.',
      'Analyzed and optimized core web vitals, enhancing page load speed and cross-browser compatibility.',
      'Participated in daily standups and sprint planning sessions, contributing to agile product delivery timelines.',
    ],
  },
];

export const projects: Project[] = [
  {
    title: 'Scalable Task Management API',
    role: 'Backend Engineer',
    description:
      'A production-ready task management API featuring secure JWT authentication, granular role-based authorization, modular MVC structure, and optimized MongoDB CRUD operations with pagination, sorting, and search filtering.',
    tech: ['Node.js', 'Express.js', 'MongoDB', 'JWT', 'Mongoose'],
    github: 'https://github.com/Jainishd24/Scalable-Task-Management-API-System',
    live: null,
    featured: true,
  },
  {
    title: 'Mental Vital Index (MVI)',
    role: 'Full Stack Developer',
    description:
      'A comprehensive application built to assess, monitor, and visualize mental vitality. Features a highly responsive React frontend with interactive real-time score calculation and detailed analytics dashboards. Deployed on Vercel.',
    tech: ['React.js', 'TypeScript', 'Tailwind CSS', 'Vercel', 'Recharts'],
    github: 'https://github.com/Jainishd24/NXTWave',
    live: 'https://mvicalculator.vercel.app',
    featured: true,
  },
  {
    title: 'Tasky Application',
    role: 'Frontend Developer',
    description:
      'An interactive, web-based task tracking application utilizing local storage caching, visual task categories, drag-and-drop mechanics, and custom color-coded layouts to optimize productivity and task workflows.',
    tech: ['JavaScript', 'HTML5', 'Tailwind CSS', 'Local Storage'],
    github: 'https://github.com/Jainishd24/Tasky-Application',
    live: 'https://jainishd24.github.io/Tasky-Application/', // Standard GitHub Pages naming pattern
    featured: true,
  },
  {
    title: 'Book Record Management System',
    role: 'Software Engineer',
    description:
      'A database management tool designed to track and store book inventories. It features comprehensive search mechanics, database index optimizations, and a clean administrative control board for database operations.',
    tech: ['Node.js', 'Express.js', 'MongoDB', 'Bootstrap'],
    github: 'https://github.com/Jainishd24/Book-Record-Management',
    live: null,
    featured: false,
  },
  {
    title: 'Assignment & Review Dashboard',
    role: 'Frontend Developer',
    description:
      'A TypeScript-focused administrative dashboard for managing classroom assignments and student reviews. Includes responsive tabular views, search filters, state-driven search forms, and modern card layouts.',
    tech: ['React.js', 'TypeScript', 'CSS modules'],
    github: 'https://github.com/Jainishd24/Assignment-and-Review-Dashboard',
    live: null,
    featured: false,
  },
  {
    title: 'UIDAI Hackathon Portal',
    role: 'Full Stack Developer',
    description:
      'A project built for the national UIDAI Hackathon. Focuses on an accessible, user-centric design with localized interfaces, secure authentication concepts, and high performance.',
    tech: ['React.js', 'Tailwind CSS', 'Vercel'],
    github: 'https://github.com/Jainishd24/UIDAI-Hackathon',
    live: 'https://uidai-hackathon-puce.vercel.app',
    featured: false,
  },
  {
    title: 'Zomato Landing Clone',
    role: 'UI Developer',
    description:
      'A high-fidelity clone of the Zomato landing page designed to demonstrate advanced CSS, responsiveness, modern flexbox/grid alignments, and smooth hover micro-animations.',
    tech: ['HTML5', 'CSS3', 'JavaScript'],
    github: 'https://github.com/Jainishd24/Zomato_Landing_Clone_Page',
    live: 'https://jainishd24.github.io/Zomato_Landing_Clone_Page/',
    featured: false,
  },
];

export const education: Education[] = [
  {
    school: 'SVKM NMIMS Mukesh Patel School of Technology and Management',
    degree: 'B.Tech in Computer Science',
    period: '2023 – 2027',
    location: 'Shirpur, Maharashtra',
  },
  {
    school: "A's Steward Morris School",
    degree: 'CBSE Higher Secondary Education (12th Grade)',
    period: '2008 – 2023',
    location: 'Bhilwara, Rajasthan',
  },
];

export const certifications: Certification[] = [
  {
    name: 'McKinsey Forward Program',
    issuer: 'McKinsey & Company',
    date: 'Dec 2025',
    detail: 'Leadership, problem-solving, digital skills, and business communication strategies.',
  },
  {
    name: 'GenAI Buildathon Developer',
    issuer: 'NXTWave',
    date: 'Aug 2025',
    detail: 'Prompt engineering, LLM integration, and application design using AI APIs.',
  },
  {
    name: 'AWS Cloud Simulation Certificate',
    issuer: 'Forage (sponsored by AWS)',
    date: 'Apr 2025',
    detail: 'Practical AWS cloud architecture, serverless deployment, VPC configuration, and S3 management.',
  },
  {
    name: 'Prompt Design in Vertex AI',
    issuer: 'Google Cloud',
    date: 'May 2024',
    detail: 'Generative AI concepts, Vertex AI Studio, and model tuning parameters.',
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
