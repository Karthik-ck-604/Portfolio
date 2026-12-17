export interface Education {
  degree: string;
  specialization: string;
  institution: string;
  duration: string;
  graduationYear: string;
  metric: string;
}

export interface MetricStat {
  value: string;
  label: string;
}

export interface ServiceCategory {
  id: "fullstack" | "analytics";
  eyebrow: string;
  title: string;
  description: string;
  capabilities: string[];
}

export interface Profile {
  name: string;
  brandMark: string;
  title: string;
  heroHeading: string;
  heroTitle: string;
  expertiseIndicator: string;
  tagline: string;
  description: string;
  intro: string;
  resumeUrl: string;
  aboutParagraphs: string[];
  focusAreas: string[];
  education: Education;
  metrics: MetricStat[];
  whatIDo: ServiceCategory[];
}

export const profile: Profile = {
  name: "Karthikeyan C",
  brandMark: "KC.",
  title: "Full Stack Developer | Data Analyst",
  heroHeading: "Hi, I'm Karthikeyan.",
  heroTitle: "Full Stack Developer & Data Analyst",
  expertiseIndicator: "FULL STACK DEVELOPMENT | DATA ANALYTICS | SQL | PYTHON",
  tagline: "Building Applications. Analyzing Data. Delivering Solutions.",
  description:
    "I build responsive web applications, develop backend solutions, and transform raw data into meaningful insights through SQL, Python, and data visualization.",
  intro:
    "I build modern web applications and transform complex datasets into meaningful insights. With an interest in full-stack engineering and data analytics, I enjoy developing practical digital solutions, working with databases, and creating data-driven applications that solve real-world problems.",
  resumeUrl: "/assets/Karthikeyan_C_Resume.pdf",
  aboutParagraphs: [
    "I am a Computer Science Engineering graduate with a strong interest in Full Stack Development and Data Analytics.",
    "My technical interests span frontend and backend development, database management, SQL querying, data processing, and interactive dashboards.",
    "I enjoy working across the complete development lifecycle, from designing user interfaces and developing backend services to analyzing datasets and presenting actionable insights.",
    "I continuously work on practical projects to strengthen my technical knowledge, problem-solving abilities, and understanding of real-world business requirements.",
    "My goal is to build reliable software applications and transform data into insights that help organizations make better decisions.",
  ],
  focusAreas: [
    "Full Stack Web Development",
    "Frontend Development",
    "Backend Development",
    "Database Management",
    "SQL and Data Analytics",
    "Python Programming",
    "Data Visualization",
    "Business Intelligence",
  ],
  education: {
    degree: "Bachelor of Engineering – Computer Science Engineering",
    specialization: "IoT including Blockchain Technology",
    institution: "SNS College of Engineering",
    duration: "2022 – 2026",
    graduationYear: "2026",
    metric: "CGPA: 7.2 / 10",
  },
  metrics: [
    { value: "4", label: "Internships" },
    { value: "15+", label: "Certifications" },
    { value: "2", label: "Publications" },
    { value: "2026", label: "Graduate" },
  ],
  whatIDo: [
    {
      id: "fullstack",
      eyebrow: "Category A",
      title: "Full Stack Development",
      description:
        "Building responsive, functional, and scalable web applications using modern frontend and backend technologies.",
      capabilities: [
        "Frontend Development",
        "Responsive Web Design",
        "Backend API Development",
        "REST API Integration",
        "Database Design and Management",
        "Authentication and Authorization",
        "Application Deployment",
        "Full Stack Application Development",
      ],
    },
    {
      id: "analytics",
      eyebrow: "Category B",
      title: "Data Analytics",
      description:
        "Exploring, cleaning, transforming, and analyzing datasets to discover patterns and generate meaningful business insights.",
      capabilities: [
        "Data Cleaning and Preparation",
        "Exploratory Data Analysis",
        "SQL Querying and Data Extraction",
        "Excel-Based Data Analysis",
        "Python Data Analysis",
        "Data Visualization",
        "Interactive Dashboard Development",
        "Business Intelligence Reporting",
      ],
    },
  ],
};
