export interface Project {
  id: string;
  title: string;
  year: string;
  tagline: string;
  description: string;
  impact?: string;
  category: 'AI & ML' | 'Data Viz' | 'Full-Stack';
  tech: string[];
  link?: string;
  github?: string;
  featured?: boolean;
  metrics?: { label: string; value: string }[];
}

export interface Publication {
  title: string;
  venue: string;
  year: string;
  description: string;
  arxivUrl: string;
  tech: string[];
  caseStudies: string[];
}

export interface Experience {
  role: string;
  organization: string;
  period: string;
  type: 'work' | 'education';
  location?: string;
  description: string;
  achievements: string[];
  tech: string[];
}

export interface SkillCategory {
  category: string;
  skills: { name: string; level?: 'Expert' | 'Advanced' | 'Proficient'; icon?: string }[];
}

export const portfolioData = {
  personal: {
    name: 'Ahmad Abdou',
    title: 'Software Engineer | AI & Data Science',
    location: 'Växjö, Sweden',
    email: 'ahmadabdou963@gmail.com',
    phone: '+46 720 283 884',
    github: 'https://github.com/Ahmad-abdou',
    linkedin: 'https://www.linkedin.com/in/ahmad-abdou/',
    bioHeadline: 'Bridging Applied AI, Scientific Visualization & Full-Stack Systems',
    bio: `Software engineer with a focus on applied AI and explainable AI (XAI), especially in research and scientific contexts. At InfraVis, I worked with researchers across various Swedish universities to build tools they actually use, including GenomeLens, now part of Sweden's national e-science infrastructure. My bachelor's thesis, published on arXiv, applied explainable AI methods to real-world trajectory data. I'm comfortable across the full stack, write code meant to be tested and maintained, and I'm currently pursuing my Master's in Computer Science while looking for a role where I can keep working at the intersection of AI and research.`,
    status: 'Open for AI & Software Engineering Roles',
  },

  languages: [
    { name: 'English', proficiency: 'Fluent', level: 95 },
    { name: 'Arabic', proficiency: 'Fluent (Native)', level: 100 },
    { name: 'Swedish', proficiency: 'Advanced', level: 85 },
  ],

  publications: [
    {
      title: 'A Visual Analytics Tool for Taxonomy-Based Trajectory Data Exploration',
      venue: "Bachelor's Thesis, published on arXiv",
      year: '2025',
      description:
        'Built an accompanying interactive dashboard where machine learning models group moving objects into behavioral categories, validated with statistical indicators across two real-world case studies: Arctic fox movement and tropical cyclone tracks.',
      arxivUrl: 'https://arxiv.org/abs/2507.22899',
      tech: ['Python', 'Flask', 'D3.js', 'Deck.gl', 'Pandas', 'Scikit-learn', 'XAI'],
      caseStudies: ['Arctic Fox Movement Tracking', 'Tropical Cyclone Trajectories'],
    }
  ] as Publication[],

  projects: [
    {
      id: 'genomelens',
      title: 'GenomeLens',
      year: '2024 – 2025',
      category: 'Data Viz',
      tagline: 'Interactive comparative genomics visual analytics for Swedish e-science',
      description:
        'An interactive visualization tool designed for interactive comparative genomics, supporting researchers across nine Swedish universities. Built during work at InfraVis, now deployed as part of Sweden\'s national research infrastructure.',
      impact: 'Adopted and actively used by researchers across 5 Swedish universities.',
      tech: ['JavaScript', 'D3.js', 'Gosling.js', 'Node.js', 'Data Visualization'],
      link: 'https://infravis.se/genomelens/',
      featured: true,
      metrics: [
        { label: 'Universities Using Tool', value: '5+' },
        { label: 'Infrastructure', value: 'National e-Science' },
        { label: 'Data Type', value: 'Genomic Sequences' }
      ]
    },
    {
      id: 'interactive-ai',
      title: 'Interactive AI',
      year: '2026',
      category: 'AI & ML',
      tagline: 'Dynamic visual communication layer replacing static chatbot responses',
      description:
        'Built a modern web application that replaces standard text chatbots with live, interactive visualizations embedded directly inside the conversation stream via real-time WebSocket communication and LLM tool calling.',
      tech: ['TypeScript', 'React', 'LLMs', 'WebSockets', 'REST APIs', 'Interactive UI'],
      featured: true,
      metrics: [
        { label: 'Latency', value: 'Real-time WebSocket' },
        { label: 'Format', value: 'Embedded Visuals' },
        { label: 'Architecture', value: 'Event-driven' }
      ]
    },
    {
      id: 'trajectory-xai',
      title: 'Trajectory Visual Analytics & XAI',
      year: '2025',
      category: 'AI & ML',
      tagline: 'Explainable AI clustering for multi-agent spatio-temporal trajectories',
      description:
        'Interactive analytics engine and dashboard implementing explainable AI taxonomy models on spatial movement datasets (Arctic wildlife and extreme weather cyclones). Accompanying tool to arXiv publication.',
      tech: ['Python', 'Deck.gl', 'D3.js', 'Scikit-learn', 'Flask', 'XAI'],
      link: 'https://arxiv.org/abs/2507.22899',
      featured: true,
      metrics: [
        { label: 'Paper Status', value: 'Published on arXiv' },
        { label: 'Validation', value: '2 Case Studies' },
        { label: 'Model Focus', value: 'Explainable ML' }
      ]
    },
    {
      id: 'foodi',
      title: 'Foodi Platform',
      year: '2022',
      category: 'Full-Stack',
      tagline: 'Enterprise full-stack restaurant order and menu management system',
      description:
        'Built an end-to-end restaurant management web application featuring a robust Spring Boot microservice architecture, JPA data persistence, email notification pipelines, secure file uploads, and a sleek React frontend.',
      tech: ['Java 8', 'Spring Boot', 'JPA', 'MySQL', 'REST APIs', 'Maven', 'React'],
      featured: false,
      metrics: [
        { label: 'Backend', value: 'Spring Boot + JPA' },
        { label: 'Database', value: 'MySQL' },
        { label: 'Architecture', value: 'RESTful API' }
      ]
    }
  ] as Project[],

  experience: [
    {
      role: 'Application Expert',
      organization: 'InfraVis – National Research Infrastructure',
      period: '2024 – 2025',
      type: 'work',
      location: 'Sweden',
      description:
        'Worked as an Application Expert in Sweden’s national research infrastructure, supporting researchers across nine Swedish universities in building interactive visualizations from scientific data.',
      achievements: [
        'Built GenomeLens, an interactive comparative genomics tool now used at five universities.',
        'Collaborated directly with domain scientists across 9 Swedish universities to translate complex biological datasets into intuitive visual exploration tools.',
        'Engineered high-performance graphics pipelines using D3.js and Gosling.js.'
      ],
      tech: ['JavaScript', 'D3.js', 'Gosling.js', 'Node.js', 'Scientific Computing']
    },
    {
      role: 'Teaching Assistant – Computer Science',
      organization: 'Linnaeus University',
      period: '2023 – 2024',
      type: 'work',
      location: 'Växjö, Sweden',
      description:
        'Mentored 100+ undergraduate computer science students across 4 core academic disciplines.',
      achievements: [
        'Guided students in Database Technology, Operating Systems, Python, and Project CS.',
        'Conducted code reviews, debugged concurrent systems and SQL databases, and led hands-on lab sessions.'
      ],
      tech: ['Python', 'Java', 'JavaFX', 'MySQL', 'Operating Systems', 'Algorithms']
    },
    {
      role: 'Full-stack Developer (Internship)',
      organization: 'Pixelpappa',
      period: 'Apr 2022 – Aug 2022',
      type: 'work',
      location: 'Sweden',
      description:
        'Developed full-stack web applications with enterprise Java and modern React architecture.',
      achievements: [
        'Implemented secure REST APIs using Spring Boot, Spring Security, JWT authentication, and JPA persistence.',
        'Designed interactive frontend interfaces with React and integrated Swagger API documentation.'
      ],
      tech: ['Java', 'Spring Boot', 'Spring Security', 'React', 'MySQL', 'JPA', 'JWT', 'Swagger']
    }
  ] as Experience[],

  education: [
    {
      degree: 'MSc in Computer Science',
      institution: 'Linnaeus University',
      location: 'Växjö, Sweden',
      period: '2025 – Present',
      focus: 'Machine Learning, Deep Learning, Explainable AI (XAI), Data Mining, Parallel Computing (C++ / CUDA)',
      highlight: 'Advanced research in AI architectures and high-performance computing.'
    },
    {
      degree: 'BSc in Computer Science',
      institution: 'Linnaeus University',
      location: 'Växjö, Sweden',
      period: '2022 – 2025',
      focus: 'Machine Learning, Software Development, IoT, and Web Development',
      highlight: 'Authored arXiv-published research thesis on Visual Analytics for Trajectory Data.'
    },
    {
      degree: 'Diploma in Full-Stack Development',
      institution: 'Lexicon – Vocational Programme',
      location: 'Sweden',
      period: '2021 – 2022',
      focus: 'Java, Spring Boot, JPA/Hibernate, JDBC, React, MySQL, Software Testing, Agile Methodologies',
      highlight: 'Intensive industry-aligned software engineering diploma.'
    }
  ],

  skills: {
    'AI & ML': [
      'PyTorch',
      'TensorFlow',
      'Transformers',
      'Explainable AI (XAI)',
      'Hugging Face',
      'Scikit-learn',
      'FastAPI',
      'Keras',
      'CNN / RNN',
      'LLM Tool Calling'
    ],
    'Data Visualization': [
      'D3.js',
      'Gosling.js',
      'Deck.gl',
      'Plotly',
      'Dash',
      'Canvas API',
      'Scientific Visual Analytics'
    ],
    'Web & Full-Stack': [
      'React.js',
      'TypeScript',
      'Node.js',
      'Spring Boot',
      'Flask',
      'REST APIs',
      'WebSockets',
      'Microservices',
      'Tailwind CSS'
    ],
    'DevOps & Tools': [
      'Git / GitHub',
      'Docker',
      'AWS (EC2, S3)',
      'Maven / Gradle',
      'JUnit & Mockito',
      'TDD',
      'MySQL',
      'GitHub Actions'
    ],
    'Programming Languages': [
      'Python',
      'Java',
      'TypeScript / JavaScript',
      'C++ / CUDA',
      'SQL'
    ]
  },

  stats: [
    { label: 'Universities Supported', value: '9+' },
    { label: 'Students Mentored', value: '100+' },
    { label: 'arXiv Publications', value: '1' },
    { label: 'Years of Dev Experience', value: '4+' }
  ]
};
