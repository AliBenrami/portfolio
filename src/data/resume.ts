import { IconType } from "react-icons";
import {
  SiTypescript,
  SiReact,
  SiNextdotjs,
  SiNodedotjs,
  SiPython,
  SiPostgresql,
  SiTailwindcss,
  SiGit,
  SiDocker,
  SiFastapi,
  SiPrisma,
  SiElectron,
  SiGo,
  SiCplusplus,
  SiLinux,
  SiProxmox,
  SiTailscale,
  SiRaspberrypi,
  SiEspressif,
} from "react-icons/si";
import { HiMail, HiGlobeAlt } from "react-icons/hi";
import { FaGithub, FaLinkedin, FaJava, FaAws } from "react-icons/fa";

export interface PersonalInfo {
  name: string;
  title: string;
  summary: string;
  contactLinks: {
    label: string;
    href: string;
    icon: IconType;
  }[];
}

export interface Highlight {
  value: string;
  label: string;
}

export interface Skill {
  name: string;
  icon: IconType;
}

export interface SkillsData {
  languages: Skill[];
  frameworks: Skill[];
  tools: Skill[];
}

export interface Experience {
  role: string;
  company: string;
  duration: string;
  description: string[];
}

export interface EducationInfo {
  degree: string;
  school: string;
  year: string;
  details?: string;
}

export const personalInfo: PersonalInfo = {
  name: "Ali Benrami",
  title: "Software Engineer | Backend & Systems",
  summary:
    "Computer Science student at UT Dallas, graduating May 2027. I build backend systems, cloud infrastructure, applied AI, and software for connected devices.",
  contactLinks: [
    {
      label: "Email",
      href: "mailto:abenrami06@gmail.com",
      icon: HiMail,
    },
    {
      label: "GitHub",
      href: "https://github.com/AliBenrami",
      icon: FaGithub,
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/ali-benrami-232b05248/",
      icon: FaLinkedin,
    },
    {
      label: "Portfolio",
      href: "https://alibenrami.com",
      icon: HiGlobeAlt,
    },
  ],
};

export const highlights: Highlight[] = [
  { value: "2027", label: "Expected Graduation" },
  { value: "2026", label: "AIM Director" },
  { value: "Gemini", label: "MLH API Award · HackUTD 2025" },
  { value: "3rd", label: "Place AIM Night" },
];

export const experiences: Experience[] = [
  {
    role: "Incoming Specialist Programmer",
    company: "Infosys",
    duration: "Incoming",
    description: ["Accepted a full-time software engineering role following graduation."],
  },
  {
    role: "Software Engineering Intern",
    company: "Infosys",
    duration: "Summer 2026",
    description: ["Worked on robotics and cloud-connected software. Project implementation details are not published."],
  },
  {
    role: "Director",
    company: "Artificial Intelligence Mentorship, UT Dallas",
    duration: "Fall 2026",
    description: [
      "Coordinated the mentorship program and technical project milestones.",
      "Established reproducible Docker-based project submission and build validation requirements.",
    ],
  },
  {
    role: "Software Engineer & NLP Engineer",
    company: "Kori - HackUTD 2025",
    duration: "2025",
    description: [
      "Built Kori with Hasnain Niazi, Khoa Bùi Mình, and Emil Draganov. Won Best Use of Gemini API by MLH at HackUTD 2025.",
      "Developed Electron + Express.js interface and backend, React Native mobile app, and sensor integration (BME280, microphone, camera modules)",
      "Integrated Gemini API for emotion and environment-driven insights to help users optimize study efficiency",
      "Created real-time data collection system tracking sound, temperature, air quality, and emotional cues via Raspberry Pi",
    ],
  },
  {
    role: "Technical Co-Mentor",
    company: "Fundthesis - Artificial Intelligence Mentorship",
    duration: "Fall 2025",
    description: [
      "Mentored a team of 6 developers over 10 weeks to build Fundthesis, a web app simplifying stock investing for retail investors using NLP and forecasting",
      "Architected the complete backend infrastructure and NLP pipeline, mapping out system design and technical roadmap",
      "Designed the frontend vision and user experience, guiding the team through implementation of sentiment analysis using FinBERT",
      "Mentored team members on web scraping with Finance news APIs and RSS feeds, achieving 3rd place victory at AIM Night",
    ],
  },
];

export const skills: SkillsData = {
  languages: [
    { name: "TypeScript", icon: SiTypescript },
    { name: "Python", icon: SiPython },
    { name: "Go", icon: SiGo },
    { name: "C/C++", icon: SiCplusplus },
    { name: "Java", icon: FaJava },
  ],
  frameworks: [
    { name: "React", icon: SiReact },
    { name: "Next.js", icon: SiNextdotjs },
    { name: "Node.js", icon: SiNodedotjs },
    { name: "FastAPI", icon: SiFastapi },
    { name: "Electron", icon: SiElectron },
    { name: "Tailwind CSS", icon: SiTailwindcss },
  ],
  tools: [
    { name: "PostgreSQL", icon: SiPostgresql },
    { name: "Prisma", icon: SiPrisma },
    { name: "Docker", icon: SiDocker },
    { name: "Git", icon: SiGit },
    { name: "AWS", icon: FaAws },
    { name: "Linux", icon: SiLinux },
    { name: "Proxmox", icon: SiProxmox },
    { name: "Tailscale", icon: SiTailscale },
    { name: "Raspberry Pi", icon: SiRaspberrypi },
    { name: "ESP32", icon: SiEspressif },
  ],
};

export const featuredSkills: Skill[] = [
  { name: "Python", icon: SiPython },
  { name: "Go", icon: SiGo },
  { name: "TypeScript", icon: SiTypescript },
  { name: "FastAPI", icon: SiFastapi },
  { name: "PostgreSQL", icon: SiPostgresql },
  { name: "Docker", icon: SiDocker },
  { name: "AWS", icon: FaAws },
  { name: "Linux", icon: SiLinux },
  { name: "ESP32", icon: SiEspressif },
];

export const education: EducationInfo = {
  degree: "Bachelor's Degree in Computer Science",
  school: "University of Texas at Dallas",
  year: "May 2027",
  details: "Focused on backend systems, applied AI, and software engineering",
};
