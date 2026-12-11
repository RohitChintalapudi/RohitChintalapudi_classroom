export interface SocialLink {
  label: string;
  url: string | null; // null = unresolved from resume PDF; button hidden/disabled until supplied
  handle?: string;
}

export interface EducationItem {
  institution: string;
  degree: string;
  period: string;
  scoreLabel: string;
  scoreValue: string;
  note: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  shortTitle: string;
  color: string;
  summary: string;
  items: string[];
}

export interface ArchitectureStage {
  label: string;
  detail: string;
}

export interface ProjectExperiment {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  problem: string;
  solution: string;
  contributions: string[];
  technologies: string[];
  impact?: string;
  diagramType: 'nexora' | 'chatly' | 'learnflow';
  architectureStages: ArchitectureStage[];
  links: {
    live: string | null;
    github: string | null;
    frontend?: string | null;
    backend?: string | null;
  };
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  location: string;
  badge?: string;
  contributions: string[];
  stack: string[];
}

export interface AchievementItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  stamp: string;
}

export const PORTFOLIO_DATA = {
  brand: {
    title: "The Developer's Classroom",
    tagline: 'Every line of code is a lesson in creation.',
    owner: 'Rohit Chintalapudi',
    role: 'Software Engineer | Full-Stack Developer | Generative AI Engineer',
    location: 'Andhra Pradesh, India',
    email: 'rohit.chintalapudi.work@gmail.com',
    resumePath: '/resume.pdf',
  },

  // External links extracted from Rohit's LaTeX resume.
  socialLinks: {
    github: {
      label: 'GitHub',
      url: 'https://github.com/RohitChintalapudi',
    },
    linkedin: {
      label: 'LinkedIn',
      url: 'https://www.linkedin.com/in/rohit-chintalapudi-5454ba36a/',
    },
    leetcode: {
      label: 'LeetCode',
      url: 'https://leetcode.com/u/chintalapudi_rohit/',
    },
    codechapters: {
      label: 'CodeChapters',
      url: null, // Supply URL when available
    },
  } as Record<'github' | 'linkedin' | 'leetcode' | 'codechapters', SocialLink>,

  hero: {
    lessonAnnotation: "Today's lesson: Building the future.",
    greeting: "Hello, I'm",
    name: 'Rohit Chintalapudi',
    supportingText:
      'I build intelligent, scalable software systems that transform complex engineering problems into meaningful real-world solutions.',
    miniReport: [
      { value: '9.65', unit: '/ 10', label: 'CGPA at SRM University AP' },
      { value: '03', unit: '', label: 'Software Engineering Internships' },
      { value: '550+', unit: '', label: 'Coding Problems Solved' },
    ],
    awardHighlight: 'Best Intern of the Cohort',
    equations: [
      'Curiosity + Code = Creation',
      'Problem → Design → Build → Improve',
    ],
  },

  about: {
    paragraphs: [
      'Rohit Chintalapudi is a Computer Science and Engineering undergraduate at SRM University AP with a CGPA of 9.65/10.',
      'He has software engineering experience across three internships, with interests in full-stack development, backend engineering, REST APIs, scalable systems, and Generative AI.',
      'He enjoys solving complex problems, designing intelligent applications, and continuously improving his understanding of software engineering.',
    ],
    learningJourney: [
      'Curiosity',
      'Programming',
      'Full Stack',
      'Backend Engineering',
      'Generative AI',
      'Scalable Systems',
    ],
    education: [
      {
        institution: 'SRM University AP',
        degree: 'Bachelor of Technology in Computer Science and Engineering',
        period: '2024 – 2028',
        scoreLabel: 'CGPA',
        scoreValue: '9.65 / 10.00',
        note: 'Core CS, Systems, & Applied AI',
      },
      {
        institution: 'SR Junior College',
        degree: 'Intermediate, Class XII',
        period: '2022 – 2024',
        scoreLabel: 'Percentage',
        scoreValue: '97.9%',
        note: 'Mathematics, Physics & Chemistry',
      },
    ] as EducationItem[],
  },

  skills: [
    {
      id: 'languages',
      title: 'Programming Languages',
      shortTitle: 'Languages',
      color: '#EFD17C',
      summary: 'Systems, scripting, typed web, and relational query languages.',
      items: ['C++', 'C', 'Python', 'JavaScript', 'TypeScript', 'SQL'],
    },
    {
      id: 'frontend',
      title: 'Frontend and Mobile',
      shortTitle: 'Frontend & Mobile',
      color: '#9DC8DF',
      summary: 'Responsive web interfaces and cross-platform mobile apps.',
      items: [
        'React.js',
        'React Native',
        'Expo',
        'HTML5',
        'CSS3',
        'Tailwind CSS',
        'Vite',
      ],
    },
    {
      id: 'backend',
      title: 'Backend Engineering',
      shortTitle: 'Backend',
      color: '#A9C7B1',
      summary: 'High-throughput APIs, real-time sockets, auth, and documentation.',
      items: [
        'Node.js',
        'Express.js',
        'FastAPI',
        'REST APIs',
        'WebSockets',
        'OAuth 2.0',
        'Better Auth',
        'Swagger/OpenAPI',
      ],
    },
    {
      id: 'databases',
      title: 'Databases and Caching',
      shortTitle: 'Data & Caching',
      color: '#E5A0A5',
      summary: 'Relational, document, vector similarity, and in-memory stores.',
      items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'pgvector'],
    },
    {
      id: 'genai',
      title: 'Generative AI',
      shortTitle: 'Generative AI',
      color: '#EFD17C',
      summary: 'Stateful agentic workflows, retrieval pipelines, and observability.',
      items: [
        'LangChain',
        'LangGraph',
        'RAG',
        'OpenAI API',
        'Groq API',
        'Langfuse',
      ],
    },
    {
      id: 'cs',
      title: 'Computer Science Fundamentals',
      shortTitle: 'CS Core',
      color: '#F5F0DF',
      summary: 'Core algorithmic thinking, systems theory, and version control.',
      items: [
        'Data Structures and Algorithms',
        'OOP',
        'Operating Systems',
        'DBMS',
        'Git',
        'GitHub',
      ],
    },
  ] as SkillCategory[],

  projects: [
    {
      id: 'nexora',
      number: '01',
      title: 'Nexora',
      subtitle: 'AI-Powered Codebase Intelligence Platform',
      problem:
        'Onboarding onto unfamiliar GitHub repositories requires hours of manually tracing symbols, API routes, and cross-module dependencies.',
      solution:
        'Built an AI-powered codebase intelligence platform that parses repositories via Abstract Syntax Tree (AST) analysis and pairs semantic vector retrieval with LangGraph workflows to generate architecture documentation and onboarding insights.',
      contributions: [
        'Engineered AST-based code extraction to capture symbols, API routes, dependencies, and inter-module relationships from GitHub repositories.',
        'Architected a semantic code retrieval pipeline using vector embeddings, PostgreSQL/pgvector, RAG, and LangGraph.',
        'Generated context-aware architecture documentation, application flows, and developer onboarding insights.',
      ],
      technologies: [
        'React.js',
        'Node.js',
        'TypeScript',
        'PostgreSQL',
        'pgvector',
        'RAG',
        'LangGraph',
        'Groq',
        'GitHub OAuth',
      ],
      diagramType: 'nexora',
      architectureStages: [
        {
          label: 'GitHub Repository',
          detail: 'Authenticated repository ingestion via GitHub OAuth.',
        },
        {
          label: 'AST Analysis',
          detail: 'Parses source files into Abstract Syntax Trees.',
        },
        {
          label: 'Code Extraction',
          detail: 'Extracts symbols, API routes, and module dependencies.',
        },
        {
          label: 'Vector Embeddings',
          detail: 'Encodes semantic code chunks into dense vectors.',
        },
        {
          label: 'pgvector',
          detail: 'Stores and indexes embeddings in PostgreSQL.',
        },
        {
          label: 'RAG & LangGraph',
          detail: 'Orchestrates multi-step retrieval and synthesis.',
        },
        {
          label: 'Architecture Insights',
          detail: 'Produces application flows and onboarding docs.',
        },
      ],
      links: {
        live: 'https://nexora-codebase.vercel.app/',
        github: 'https://github.com/RohitChintalapudi/Nexora',
      },
    },
    {
      id: 'chatly',
      number: '02',
      title: 'Chatly',
      subtitle: 'Real-Time Communication Platform',
      problem:
        'Real-time voice rooms and chat applications suffer from noticeable latency and API overhead when payload serialization and socket events are unoptimized.',
      solution:
        'Developed a real-time communication platform combining WebRTC-based audio rooms with bidirectional messaging over WebSockets and Socket.IO, backed by indexed MongoDB persistence.',
      contributions: [
        'Implemented WebRTC-based audio rooms alongside bidirectional real-time messaging via WebSockets and Socket.IO.',
        'Optimized payload serialization, asynchronous socket event handling, and database indexing.',
      ],
      impact: '30% reduction in end-to-end latency and API overhead',
      technologies: [
        'React.js',
        'Node.js',
        'Express.js',
        'WebRTC',
        'Socket.IO',
        'WebSockets',
        'MongoDB',
        'C++',
      ],
      diagramType: 'chatly',
      architectureStages: [
        {
          label: 'Client A ↔ WebRTC Audio ↔ Client B',
          detail: 'Peer-to-peer low-latency audio streaming.',
        },
        {
          label: 'Clients ↔ Socket.IO Server ↔ MongoDB',
          detail: 'Async socket events, compact payloads, and indexed storage.',
        },
      ],
      links: {
        live: 'https://chatly-k5p7.onrender.com/',
        github: 'https://github.com/RohitChintalapudi/Chatly',
      },
    },
    {
      id: 'learnflow',
      number: '03',
      title: 'LearnFlow AI',
      subtitle: 'Context-Aware AI Learning Platform',
      problem:
        'Static study materials fail to adapt to individual learners, while naive LLM wrappers lack grounding, statefulness, and latency visibility.',
      solution:
        'Co-developed an end-to-end RAG and LangGraph learning platform that transforms unstructured documents into personalized explanations, mind maps, quizzes, simulations, and automated notes.',
      contributions: [
        'Architected a RAG pipeline processing 60+ unstructured documents into vector embeddings.',
        'Implemented 8+ stateful AI workflows using LangGraph and Groq API for context-aware learning.',
        'Deployed to 20+ active users with Langfuse integration for LLM observability and token usage monitoring.',
        'Applied multi-turn query optimization to support sub-second response latency.',
      ],
      impact: '60+ documents indexed · 8+ stateful workflows · 20+ active users · sub-second response latency',
      technologies: [
        'React.js',
        'Node.js',
        'Express.js',
        'Python',
        'RAG',
        'LangChain',
        'LangGraph',
        'pgvector',
        'MongoDB',
        'REST APIs',
      ],
      diagramType: 'learnflow',
      architectureStages: [
        {
          label: 'Learning Documents',
          detail: '60+ unstructured study documents ingested.',
        },
        {
          label: 'Document Processing',
          detail: 'Chunking and metadata normalization.',
        },
        {
          label: 'Embeddings',
          detail: 'Semantic vector representation.',
        },
        {
          label: 'Vector Database',
          detail: 'pgvector similarity index for fast lookup.',
        },
        {
          label: 'Retrieval',
          detail: 'Multi-turn query optimization for sub-second recall.',
        },
        {
          label: 'LangGraph Workflows',
          detail: '8+ stateful workflows via Groq API & Langfuse.',
        },
        {
          label: 'Personalized Learning',
          detail: 'Explanations, mind maps, quizzes, and simulations.',
        },
      ],
      links: {
        live: 'https://learnflow-ai-prod.vercel.app/',
        github: null,
        frontend: 'https://github.com/RohitChintalapudi/Learnflowai-frontend',
        backend: 'https://github.com/RohitChintalapudi/Learnflowai-backend',
      },
    },
  ] as ProjectExperiment[],

  experience: [
    {
      id: 'synexa',
      company: 'Synexa Global Pvt. Ltd. — NxtAgent AI',
      role: 'Associate Software Engineer Intern',
      period: 'October 2026 – December 2026',
      location: 'Remote',
      contributions: [
        'Engineered production full-stack features for vils.ai using FastAPI, PostgreSQL, React, and TypeScript.',
        'Delivered sales analytics, campaign scheduling, and creator payment workflows across 26 commits.',
        'Integrated YouTube and X publishing APIs with OAuth 2.0, resumable uploads, encrypted credentials, and Pytest automation.',
        'Led product discovery and user journey analysis for the Student Wellbeing platform.',
        'Transformed 100+ multi-university survey responses into interactive analytics dashboards.',
        'Redesigned role-based Admin, Manager, and Creator interfaces.',
      ],
      stack: ['FastAPI', 'PostgreSQL', 'React', 'TypeScript', 'OAuth 2.0', 'Pytest'],
    },
    {
      id: 'nighatech',
      company: 'NighaTech Global Pvt. Ltd.',
      role: 'Software Development Intern',
      period: 'June 2026 – July 2026',
      location: 'Remote',
      contributions: [
        'Developed EcoSmart, an IoT-integrated environmental application.',
        'Built full-stack web and cross-platform mobile capabilities using the MERN Stack, React Native, Expo, and QR code scanning.',
        'Implemented 30+ REST API endpoints.',
        'Integrated Redis caching and client-side performance optimizations.',
        'Collaborated using Git-based Agile development workflows.',
      ],
      stack: ['MERN Stack', 'React Native', 'Expo', 'Redis', 'REST APIs', 'Git'],
    },
    {
      id: 'ccc',
      company: 'CCC Digital India Pvt. Ltd.',
      role: 'AI Product Engineering Intern',
      period: 'May 2026 – July 2026',
      location: 'Remote',
      badge: 'Best Intern of the Cohort',
      contributions: [
        'Co-developed LearnFlow AI using the MERN Stack and Generative AI.',
        'Delivered personalized explanations, mind maps, quizzes, simulations, and automated notes to 20+ beta users.',
        'Built and deployed 30+ AI backend endpoints using LangChain, LangGraph, RAG, and Groq API.',
        'Integrated Langfuse for LLM observability, token tracking, and latency optimization.',
        'Presented system architecture to executive leadership.',
      ],
      stack: ['LangChain', 'LangGraph', 'RAG', 'Groq API', 'Langfuse', 'MERN Stack'],
    },
  ] as ExperienceItem[],

  reportCardMetrics: [
    { label: 'CGPA', value: '9.65 / 10' },
    { label: 'Intermediate Score', value: '97.9%' },
    { label: 'Software Engineering Internships', value: '3' },
    { label: 'Algorithmic Problems Solved', value: '550+' },
    { label: 'CodeChef Rating', value: '3-Star' },
  ],

  achievements: [
    {
      id: 'best-intern',
      title: 'Best Intern of the Cohort',
      subtitle: 'CCC Digital India Pvt. Ltd.',
      description:
        'Awarded Best Intern at CCC Digital India Pvt. Ltd. for AI Product Engineering contributions.',
      stamp: 'TOP HONORS',
    },
    {
      id: 'sih-2025',
      title: 'Smart India Hackathon 2025',
      subtitle: 'Rank 22 out of 422 Teams',
      description:
        'Secured Rank 22 out of 422 teams for designing scalable, high-availability system architecture.',
      stamp: 'RANK 22 / 422',
    },
    {
      id: 'cp',
      title: 'Competitive Programming',
      subtitle: 'LeetCode & CodeChef (3-Star)',
      description:
        'Solved 550+ algorithmic problems across LeetCode and CodeChef, covering Data Structures, Algorithms, Dynamic Programming, and Graph Algorithms.',
      stamp: '550+ SOLVED',
    },
    {
      id: 'gssoc',
      title: 'Open Source',
      subtitle: 'GirlScript Summer of Code 2026',
      description:
        'Contributed to GirlScript Summer of Code 2026 through peer-reviewed pull requests.',
      stamp: 'GSSoC 2026',
    },
  ] as AchievementItem[],

  engineeringPrinciples: [
    '01. Clarity beats cleverness — code is read far more often than it is written.',
    '02. Measure latency and token usage before optimizing; observability is non-negotiable.',
    '03. Design for failure modes: timeouts, retries, and clean fallbacks.',
    '04. Strong CS fundamentals turn unfamiliar frameworks into weekend reads.',
    '05. Every line of code is a lesson in creation.',
  ],
};
