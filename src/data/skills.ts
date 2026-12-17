export interface SkillCategory {
  id: string;
  title: string;
  iconName: string;
  description: string;
  skills: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: "frontend",
    title: "Frontend Development",
    iconName: "Layout",
    description: "Responsive interfaces and modern component architecture.",
    skills: [
      "HTML5",
      "CSS3",
      "JavaScript ES6+",
      "React.js",
      "Bootstrap",
      "Tailwind CSS",
      "Vite",
    ],
  },
  {
    id: "backend",
    title: "Backend Development",
    iconName: "Server",
    description: "REST APIs, business logic, and server-side services.",
    skills: ["Node.js", "Express.js", "Python", "Django", "FastAPI"],
  },
  {
    id: "database",
    title: "Database Management",
    iconName: "Database",
    description: "Structured schemas, querying, and reliable persistence.",
    skills: ["SQL", "MySQL", "MongoDB", "Database Design", "CRUD Operations"],
  },
  {
    id: "analytics",
    title: "Data Analytics",
    iconName: "BarChart3",
    description: "Dataset cleaning, exploration, querying, and statistical insight.",
    skills: [
      "Microsoft Excel",
      "SQL",
      "Python",
      "Pandas",
      "NumPy",
      "Data Cleaning",
      "Exploratory Data Analysis",
      "Statistical Analysis",
    ],
  },
  {
    id: "visualization",
    title: "Data Visualization",
    iconName: "PieChart",
    description: "Turning structured metrics into clear visual reporting.",
    skills: [
      "Power BI",
      "Chart.js",
      "Excel Charts",
      "Interactive Dashboards",
      "Data Reporting",
    ],
  },
  {
    id: "tools",
    title: "Development Tools",
    iconName: "Wrench",
    description: "Version control, API verification, and cloud hosting.",
    skills: ["Git", "GitHub", "VS Code", "Postman", "Vercel", "Netlify"],
  },
];
