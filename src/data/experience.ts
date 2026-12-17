export interface WorkExperience {
  role: string;
  company: string;
  duration: string;
  location?: string;
  website?: string;
  isCurrent?: boolean;
  technologies: string[];
  summary: string;
  achievements: string[];
  skillsGained: string[];
  certificateUrl: string;
}

export const experiences: WorkExperience[] = [
  {
    role: "Developer",
    company: "Evocaa Infotech",
    duration: "Aug 2026 – Nov 2026 (3 Months)",
    location: "Tamil Nadu, India",
    website: "https://www.evocaa.in",
    technologies: ["Software Development", "Testing", "Problem Solving", "Team Collaboration", "Git"],
    summary: "3-month Developer role building and testing client-facing software.",
    achievements: [
      "Built and improved web features for client requirements.",
      "Debugged issues and verified flows with the team.",
      "Shipped production code via standard Git and QA workflows."
    ],
    skillsGained: ["Production Development Workflows", "Requirements Analysis", "Quality Assurance", "Technical Collaboration"],
    certificateUrl: ""
  },
  {
    role: "Full Stack Developer Intern",
    company: "Webgen Tech Solutions",
    duration: "12th May 2025 - 30th June 2025",
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT", "Git"],
    summary: "Built MERN web apps, JWT auth flows, and REST integrations.",
    achievements: [
      "Developed modular MERN features and REST endpoints.",
      "Secured user sessions with JWT and HTTP-only cookies.",
      "Followed structured Git branching and PR code reviews."
    ],
    skillsGained: ["Full-Stack Architecture", "Token Security (JWT)", "REST API Integration", "Version Control System (Git)"],
    certificateUrl: "/assets/cert_webgen.png"
  },
  {
    role: "Frontend Development Internship",
    company: "Cognifyz Technologies",
    duration: "4th March 2025 - 30th March 2025",
    technologies: ["React.js", "Tailwind CSS", "JavaScript", "HTML5", "CSS3"],
    summary: "Built responsive React UIs and optimized component reuse.",
    achievements: [
      "Created 15+ responsive React components with Tailwind CSS.",
      "Connected UI views to REST APIs with error boundaries.",
      "Lazy-loaded heavy modules for faster page renders."
    ],
    skillsGained: ["Responsive Layout Design", "React Component Optimization", "State Integration", "Cross-Device QA"],
    certificateUrl: "/assets/cert_cognifyz.jpg"
  },
  {
    role: "MERN Stack Intern",
    company: "Nitroware Technologies",
    duration: "21st December 2024 - 10th January 2025",
    technologies: ["Node.js", "Express.js", "MongoDB", "Mongoose", "Postman"],
    summary: "Designed MongoDB schemas, validated CRUD APIs, and tuned queries.",
    achievements: [
      "Modeled MongoDB collections with Mongoose validation.",
      "Built and tested CRUD endpoints using Postman.",
      "Indexed frequent queries, cutting retrieval time by 15%."
    ],
    skillsGained: ["NoSQL Schema Modeling", "CRUD Architecture", "Backend Performance Tuning", "API Testing & Audit"],
    certificateUrl: "/assets/cert_nitroware.png"
  },
  {
    role: "Full Stack Development Intern",
    company: "Altitudes Technology",
    duration: "2nd July 2024 - 26th July 2024",
    technologies: ["Python", "Django", "SQLite", "Bootstrap", "Functional Testing"],
    summary: "Built Django views, responsive templates, and functional tests.",
    achievements: [
      "Developed Django controllers, templates, and SQLite models.",
      "Added functional test suites to catch release regressions.",
      "Implemented auth checks and protected route guards."
    ],
    skillsGained: ["Django Framework", "Unit & Functional Testing", "Template System Logic", "Routing Guards"],
    certificateUrl: "/assets/cert_altitudes.png"
  }
];
