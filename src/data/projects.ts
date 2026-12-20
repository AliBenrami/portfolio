export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  status: "Prototype" | "In development" | "Project" | "Hackathon winner" | "Mentorship project";
  featured: boolean;
  study?: { contribution: string; architecture: string; tradeoff: string };
  github?: string;
  live?: string;
  devpost?: string;
}

export const projects: Project[] = [
  {
    id: "robotics-internship",
    title: "Robotics & Cloud Engineering",
    description: "Software engineering internship at Infosys, focused on robotics and cloud-connected software. Implementation details and code are not shared publicly.",
    tags: ["Robotics", "Cloud Infrastructure", "Backend Engineering"],
    status: "Project",
    featured: true,
  },
  {
    id: "cyberdrive",
    title: "Cyberdrive",
    description: "An AR golf prototype built at HackUTD 2026 that connects a sensor-equipped club to an augmented reality experience.",
    tags: ["ESP32", "IMU", "Augmented Reality", "Mobile Development"],
    status: "Prototype",
    featured: true,
    study: {
      contribution: "Built the mobile companion and transmitted swing angles from the ESP32-equipped club to the AR headset.",
      architecture: "Club-mounted IMU → ESP32 → mobile companion → AR headset.",
      tradeoff: "Sensor calibration and reliable telemetry are important to interpreting a swing; game feedback is not a validated measurement of ball flight.",
    },
    github: "https://github.com/AliBenrami/HackUTD-2026",
    devpost: "https://devpost.com/software/cyberdrive-6txk09",
  },
  {
    id: "nmc3",
    title: "NMC3",
    description: "An AI agent orchestration platform built at HackTX 2026 with persistent conversations, access controls, and a human approval workflow.",
    tags: ["Go", "PostgreSQL", "S3", "Agent Orchestration"],
    status: "Prototype",
    featured: true,
    study: {
      contribution: "Implemented persistent agent threads, role-based access, approval prompts, and file attachments.",
      architecture: "Agent orchestration service → PostgreSQL for conversation state; S3-compatible storage for attachments.",
      tradeoff: "Persistent state and approval checkpoints make agent actions easier to review, at the cost of additional workflow complexity.",
    },
    github: "https://github.com/khangdoan514/hacktx-2026",
    devpost: "https://devpost.com/software/nmc3",
  },
  {
    id: "kori",
    title: "Kori.Study",
    description: "A first-place HackUTD 2025 project: a Raspberry Pi-powered study companion that connects physical sensors with a mobile and desktop experience.",
    tags: ["Raspberry Pi", "Express", "WebSockets", "React Native", "Electron", "Python"],
    status: "Hackathon winner",
    featured: true,
    study: {
      contribution: "Worked on the software stack, including the desktop interface, backend, mobile app, and sensor integration.",
      architecture: "Raspberry Pi sensors and camera → local software and Express backend → connected desktop and mobile interfaces.",
      tradeoff: "Local sensing and real-time communication provide immediate feedback, while sensor quality constrains the reliability of inferred signals.",
    },
    github: "https://github.com/DuckyDaBucky/Kori.Study",
    live: "https://kori.study",
  },
  {
    id: "asktemoc",
    title: "AskTemoc",
    description: "A campus-focused retrieval-augmented assistant that helps UT Dallas students find university resources.",
    tags: ["Python", "FastAPI", "Pinecone", "Ollama", "LangChain", "RAG"],
    status: "Project",
    featured: true,
    study: {
      contribution: "Collaborated on the backend retrieval pipeline, including document parsing, embeddings, and retrieval.",
      architecture: "Campus documents → OCR and parsing → embeddings and vector index → retrieval and reranking → generated response.",
      tradeoff: "Document quality and retrieval relevance matter as much as the language model; reranking adds processing cost but can improve relevance.",
    },
    github: "https://github.com/Conwenu/AskTemoc_Backend",
    live: "https://asktemoc.vercel.app/",
  },
  {
    id: "fundthesis",
    title: "Fundthesis",
    description: "A mentorship project exploring financial analytics and investing education through sentiment analysis and forecasting.",
    tags: ["Python", "FastAPI", "PostgreSQL", "FinBERT", "Forecasting", "Next.js"],
    status: "Mentorship project",
    featured: true,
    study: {
      contribution: "Co-mentored the team and guided the backend architecture, NLP pipeline, and technical roadmap.",
      architecture: "Financial news and market data → sentiment and forecasting pipeline → backend → web dashboard.",
      tradeoff: "Market uncertainty limits predictive claims; the system is an educational analytics prototype, not investment advice.",
    },
    github: "https://github.com/Fundthesis/Fundthesis",
  },
  {
    id: "adaptive-calendar",
    title: "Adaptive Calendar Assistant",
    description: "Exploring reinforcement learning to personalize scheduling decisions while respecting availability and calendar constraints.",
    tags: ["Python", "Reinforcement Learning", "Scheduling"],
    status: "In development",
    featured: true,
  },
  {
    id: "ragtime",
    title: "RagTimeAPI",
    description: "A backend API for experimenting with retrieval-augmented generation and vector search.",
    tags: ["Python", "FastAPI", "ChromaDB"],
    status: "Project",
    featured: false,
    github: "https://github.com/AliBenrami/RagTimeAPI",
  },
  {
    id: "yfdashboard",
    title: "YFDashboard",
    description: "A dashboard for exploring stock and cryptocurrency data using Yahoo Finance.",
    tags: ["Next.js", "TypeScript", "Market Data"],
    status: "Project",
    featured: false,
    github: "https://github.com/AliBenrami/yfdashboard",
  },
  {
    id: "adsett",
    title: "Adsett",
    description: "An application built with a separate backend and frontend, exploring database and object storage integration.",
    tags: ["Next.js", "FastAPI", "PostgreSQL", "S3"],
    status: "Project",
    featured: false,
    github: "https://github.com/AliBenrami/Adsett",
  },
];

export const featuredProjects = projects.filter((project) => project.featured);
export const additionalProjects = projects.filter((project) => !project.featured);
