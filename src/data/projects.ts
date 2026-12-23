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
    id: "cyberdrive",
    title: "Cyberdrive",
    description: "An AR golf prototype built at HackUTD 2026 that connects a sensor-equipped club to an augmented reality experience.",
    tags: ["ESP32", "IMU", "Augmented Reality", "Mobile Development"],
    status: "Prototype",
    featured: true,
    study: {
      contribution: "Built the mobile companion and implemented ESP32 swing-angle telemetry, calculating pitch, roll, and yaw relative to the club’s initial pose.",
      architecture: "Club-mounted IMU → ESP32 → BLE telemetry → AR headset, with a separate mobile companion for scorekeeping.",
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
    description: "A Raspberry Pi-powered study companion connecting physical sensors to mobile and desktop experiences. Won Best Use of Gemini API by MLH at HackUTD 2025.",
    tags: ["Raspberry Pi", "Express", "WebSockets", "React Native", "Electron", "Python"],
    status: "Hackathon winner",
    featured: true,
    study: {
      contribution: "Built with Hasnain Niazi, Khoa Bùi Mình, and Emil Draganov; contributed to desktop, backend, mobile, and sensor integration.",
      architecture: "Raspberry Pi sensors and camera → local software and Express backend → connected desktop and mobile interfaces.",
      tradeoff: "Local sensing and real-time communication provide immediate feedback, while sensor quality constrains the reliability of inferred signals.",
    },
    github: "https://github.com/DuckyDaBucky/Kori.Study",
    devpost: "https://devpost.com/software/kori",
  },
  {
    id: "asktemoc",
    title: "AskTemoc",
    description: "A campus-focused retrieval-augmented assistant that helps UT Dallas students find university resources.",
    tags: ["Python", "FastAPI", "ChromaDB", "RAG"],
    status: "Project",
    featured: true,
    study: {
      contribution: "Collaborated on the backend retrieval pipeline, including document parsing, embeddings, and retrieval.",
      architecture: "Campus documents → OCR and parsing → embeddings and ChromaDB vector index → retrieval and reranking → generated response.",
      tradeoff: "Document quality and retrieval relevance matter as much as the language model; reranking adds processing cost but can improve relevance.",
    },
    github: "https://github.com/davis118/AskTemoc_Backend",
    live: "https://asktemoc.vercel.app/",
  },
];

export const featuredProjects = projects.filter((project) => project.featured);
