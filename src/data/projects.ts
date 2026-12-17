export interface Project {
  title: string;
  description: string;
  tags: string[];
  github?: string;
  live?: string;
  devpost?: string;
}

export const projects: Project[] = [
  {
    title: "Cyberdrive",
    description:
      "AR golf prototype built at HackUTD 2026. I built the mobile companion and sent swing angles from an ESP32-equipped club to the AR headset.",
    tags: ["ESP32", "IMU", "Augmented Reality", "Mobile Development"],
    devpost: "https://devpost.com/software/cyberdrive-6txk09",
  },
  {
    title: "NMC3",
    description:
      "Internal AI agent orchestration platform built at HackTX 2026. I implemented persistent agent threads, role-based access, approval prompts, and file attachments backed by PostgreSQL and S3-compatible storage.",
    tags: ["Go", "PostgreSQL", "S3", "Agent Orchestration"],
    github: "https://github.com/khangdoan514/hacktx-2026",
    devpost: "https://devpost.com/software/nmc3",
  },
  {
    title: "Fundthesis",
    description:
      "A web app simplifying stock investing for retail investors using NLP and forecasting",
    tags: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Prisma",
      "PostgreSQL",
      "Shadcn/ui",
    ],
    github: "https://github.com/Fundthesis/Fundthesis",
  },
  {
    title: "Kori.Study",
    description:
      "An AI-powered focus and productivity platform that won first place at HackUTD",
    tags: [
      "React Native",
      "Electron",
      "Express",
      "Raspberry Pi",
      "Gemini API",
      "Python",
      "FastAPI",
      "Docker",
    ],
    github: "https://github.com/DuckyDaBucky/Kori.Study",
    live: "https://kori.study",
  },
  {
    title: "AskTemoc_Backend",
    description:
      "A RAG-enhanced agentic chatbot that answers questions and helps with tasks related to UTD resources",
    tags: [
      "Python",
      "FastAPI",
      "Ollama",
      "Docker",
      "RAG",
      "Vectorstore",
      "Agentic",
      "Langchain",
    ],
    github: "https://github.com/Conwenu/AskTemoc_Backend",
    live: "https://asktemoc.vercel.app/",
  },
];
