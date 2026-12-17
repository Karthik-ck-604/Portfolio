export type ProjectDomain = "Full Stack Development" | "Data Analytics";

export interface WorkflowStep {
  step: string;
  detail: string;
}

export interface Project {
  id: string;
  name: string;
  title: string;
  domain: ProjectDomain;
  category: string;
  featured?: boolean;
  featuredLabel?: string;
  status: "Completed" | "Planned";
  year: string;
  shortDescription: string;
  overview: string;
  problem: string;
  objective: string;
  architecture?: string;
  challenges: string;
  solutions: string;
  technologies: string[];
  features: string[];
  technicalHighlights?: string[];
  workflowSteps?: WorkflowStep[];
  githubUrl?: string;
  liveUrl?: string;
}

export const projects: Project[] = [
  {
    id: "datapilot",
    name: "DataPilot",
    title: "DataPilot – SQL & Data Analytics Platform",
    domain: "Data Analytics",
    category: "Data Analytics | SQL | Database Management",
    featured: true,
    featuredLabel: "Featured Data Analytics Project",
    status: "Completed",
    year: "2026",
    shortDescription:
      "DataPilot is an interactive SQL and data analytics platform designed to simplify dataset exploration, query execution, and data analysis through a unified workspace. Users can upload or select datasets, execute SQL queries, analyze structured results, visualize data, and maintain dataset-specific query histories.",
    overview:
      "DataPilot brings dataset management, an interactive SQL workspace, tabular query output, visual charting, and dataset-scoped query history together in one unified analytics interface.",
    problem:
      "Exploring uploaded CSV, Excel, or JSON datasets, writing SQL queries, inspecting tabular outputs, and charting trends often requires switching between separate disconnected tools.",
    objective:
      "Provide an accessible, centralized environment for working with datasets, practicing read-only analytical SQL, and performing structured data exploration.",
    architecture:
      "React + TypeScript + Monaco Editor frontend connected to Node.js/Express API and Python FastAPI analytics service running an isolated DuckDB SQL engine with SQLite/PostgreSQL metadata persistence.",
    challenges:
      "Keeping query histories strictly separated per dataset while validating read-only SQL execution and displaying clear schema types and error feedback.",
    solutions:
      "Scoped persisted query histories to individual dataset identifiers, enforced single-statement read-only SELECT and WITH (CTE) validation via DuckDB, and mapped Pandas column dtypes to SQL types.",
    technologies: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "DuckDB",
      "Python",
      "FastAPI",
      "PostgreSQL",
      "Recharts",
      "Monaco Editor",
      "Node.js",
      "Express",
      "Pandas",
      "SQLite",
      "SQLAlchemy",
    ],
    features: [
      "Dataset Management: Upload CSV, Excel, or JSON files, select active datasets, and maintain isolated contexts.",
      "Interactive SQL Editor: Write and execute read-only SELECT and WITH (CTE) SQL queries against the active dataset.",
      "Query Result Management: View structured tabular results with column names, mapped SQL types, empty-state handling, and clear error feedback.",
      "Data Visualization: Explore query outputs with interactive Recharts visualizations and analytical summaries.",
      "Dataset-Specific Query History: Persist executed SQL queries per dataset so histories never mix when switching datasets.",
      "Unified Analytics Workspace: Combine dataset selection, SQL editor, results table, visualization, and query reuse in one view.",
    ],
    technicalHighlights: [
      "Read-only DuckDB analytical SQL query execution (SELECT and WITH CTEs)",
      "Isolated dataset management across CSV, multi-sheet XLSX/XLS, and JSON",
      "Structured tabular query result processing with SQL type mapping",
      "Interactive chart visualization and analytical reporting",
      "Persistent dataset-specific SQL query history",
    ],
    workflowSteps: [
      {
        step: "Dataset Upload",
        detail: "Ingest CSV, multi-sheet Excel, or JSON files into isolated dataset storage.",
      },
      {
        step: "Dataset Selection",
        detail: "Activate a dataset and load its registered table schema and dedicated context.",
      },
      {
        step: "SQL Query Execution",
        detail: "Run validated read-only SELECT or WITH queries in the integrated SQL editor.",
      },
      {
        step: "Result Analysis",
        detail: "Inspect structured rows, column types, empty states, or clear SQL error messages.",
      },
      {
        step: "Data Visualization",
        detail: "Render query results into interactive charts for pattern and metric analysis.",
      },
      {
        step: "Query History",
        detail: "Store and restore executed SQL queries scoped strictly to the active dataset.",
      },
    ],
  },
  {
    id: "social-publisher",
    name: "Social Publisher",
    title: "Social Publisher – Social Media Management Platform",
    domain: "Full Stack Development",
    category: "Full Stack Development | OAuth & APIs",
    status: "Completed",
    year: "2025",
    shortDescription:
      "A social media management platform designed to simplify content publishing workflows and manage connected social media accounts through a centralized dashboard.",
    overview:
      "Centralized full-stack dashboard enabling creators and teams to connect social accounts securely via OAuth and streamline multi-step content publishing workflows.",
    problem:
      "Managing multiple social media accounts and repetitive publishing tasks across separate platforms slows down content operations.",
    objective:
      "Build a unified full-stack web dashboard with secure account authentication and streamlined content publishing APIs.",
    challenges:
      "Coordinating third-party OAuth token flows securely while keeping account connection states reliable across backend APIs and deployment.",
    solutions:
      "Implemented server-side OAuth authentication endpoints, structured REST APIs in Express.js, and production deployment configuration.",
    technologies: ["React.js", "Node.js", "Express.js", "REST APIs", "OAuth"],
    features: [
      "Social account integrations through a centralized dashboard",
      "OAuth-based authentication for connected accounts",
      "Streamlined content publishing workflows",
      "Social media account management interface",
      "Express.js backend REST API development",
      "Production deployment and domain configuration",
    ],
  },
  {
    id: "voice-to-task",
    name: "Voice-to-Task",
    title: "Voice-to-Task – AI-Powered Task Management",
    domain: "Full Stack Development",
    category: "Full Stack Development | Workflow Automation",
    status: "Completed",
    year: "2025",
    shortDescription:
      "A voice-enabled task management application designed to convert spoken instructions into structured employee tasks and synchronize task information with Google Sheets.",
    overview:
      "Voice-first productivity workflow that captures spoken instructions, transcribes audio, extracts structured task fields, identifies assignees, and syncs records directly to Google Sheets.",
    problem:
      "Verbal task assignments during quick check-ins are easily forgotten or require manual entry into tracking spreadsheets.",
    objective:
      "Convert spoken voice notes into structured, assignee-mapped task rows automatically synchronized with Google Sheets.",
    challenges:
      "Translating unstructured spoken audio into clean, structured task fields mapped to the right employee record.",
    solutions:
      "Combined audio recording and upload with speech transcription, AI-assisted task extraction, and Google Sheets synchronization.",
    technologies: ["Speech Transcription", "AI Task Extraction", "Google Sheets API", "Web Audio"],
    features: [
      "In-app voice recording and audio file upload",
      "Automated speech-to-text transcription",
      "AI-based extraction of structured task items",
      "Employee identification from spoken instructions",
      "Direct synchronization with Google Sheets",
      "Structured employee task tracking view",
    ],
  },
  {
    id: "employee-data-analysis",
    name: "Employee Data Analysis",
    title: "Employee Data Analysis – Excel",
    domain: "Data Analytics",
    category: "Data Analytics | Microsoft Excel",
    status: "Completed",
    year: "2025",
    shortDescription:
      "An Excel-based data analysis project focused on exploring employee information, evaluating salary distributions, analyzing experience, and generating useful summaries through Excel functions.",
    overview:
      "Structured spreadsheet analytics workbook cleaning employee records and extracting compensation, tenure, and ranking insights using core Excel formulas and functions.",
    problem:
      "Raw workforce spreadsheets often contain inconsistent formatting and lack clear compensation or tenure summaries.",
    objective:
      "Standardize employee data and build formula-driven summaries for salary distribution, experience tiers, and top/bottom rankings.",
    challenges:
      "Ensuring dynamic lookup and conditional summaries remain accurate across filtered and sorted workforce views.",
    solutions:
      "Applied structured data formatting, conditional aggregations, lookup formulas, and LARGE/SMALL ranking calculations.",
    technologies: ["Microsoft Excel"],
    features: [
      "Data formatting and spreadsheet standardization",
      "Data cleaning across employee records",
      "Salary distribution and experience analysis",
      "Multi-column sorting and filtering",
      "Conditional and lookup Excel functions",
      "Ranking using LARGE and SMALL with summary calculations",
    ],
  },
  {
    id: "business-sales-analysis",
    name: "Business Sales Analysis",
    title: "Business Sales Analysis – Planned BI Concept",
    domain: "Data Analytics",
    category: "Data Analytics | Business Intelligence (Planned)",
    status: "Planned",
    year: "Upcoming",
    shortDescription:
      "Planned future project: An interactive business intelligence project designed to analyze sales performance, revenue trends, product categories, and regional performance through an interactive dashboard.",
    overview:
      "Suggested upcoming Business Intelligence dashboard concept focused on retail revenue trends, product category performance, and regional breakdowns. Not yet completed.",
    problem:
      "Decision-makers need consolidated views across product categories, time periods, and regions to spot revenue trends.",
    objective:
      "Design an interactive Power BI and SQL reporting dashboard once the target dataset and model are finalized.",
    challenges:
      "Upcoming scope — awaiting dataset selection and DAX data model implementation.",
    solutions:
      "Planned implementation using Power Query transformations, DAX measures, and interactive Power BI visuals.",
    technologies: ["Power BI", "Power Query", "DAX", "Excel", "SQL"],
    features: [
      "Planned: Sales performance and revenue trend analysis",
      "Planned: Product category and regional performance breakdown",
      "Planned: Interactive Business Intelligence dashboard visuals",
    ],
  },
];
