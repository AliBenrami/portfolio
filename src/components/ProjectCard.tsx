import Card from "./Card";
import Tag from "./Tag";
import { SiGithub } from "react-icons/si";
import { HiExternalLink } from "react-icons/hi";
import type { Project } from "@/data/projects";

interface ProjectCardProps {
  project: Project;
  className?: string;
}

export default function ProjectCard({ project, className }: ProjectCardProps) {
  return (
    <Card className={`flex flex-col ${className ?? ""}`}>
      <p className="mb-2 text-xs font-medium text-apple-text-secondary">{project.status}</p>
      <h3 className="text-xl font-semibold text-apple-text">{project.title}</h3>
      <p className="mt-3 text-apple-text-secondary text-sm leading-relaxed flex-grow">
        {project.description}
      </p>

      <div className="mt-4 flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <Tag key={tag}>{tag}</Tag>
        ))}
      </div>

      {project.study && (
        <details className="mt-5 text-sm text-apple-text-secondary">
          <summary className="cursor-pointer font-medium text-apple-accent">Engineering details</summary>
          <dl className="mt-3 space-y-3">
            <div><dt className="font-semibold text-apple-text">Contribution</dt><dd>{project.study.contribution}</dd></div>
            <div><dt className="font-semibold text-apple-text">Architecture</dt><dd>{project.study.architecture}</dd></div>
            <div><dt className="font-semibold text-apple-text">Engineering trade-off</dt><dd>{project.study.tradeoff}</dd></div>
          </dl>
        </details>
      )}

      <div className="mt-6 flex flex-wrap gap-3">
        {project.github && (
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm text-apple-accent hover:underline"
          >
            <SiGithub className="w-4 h-4" />
            Code
          </a>
        )}
        {project.devpost && (
          <a
            href={project.devpost}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm text-apple-accent hover:underline"
          >
            <HiExternalLink className="w-4 h-4" />
            Devpost
          </a>
        )}
        {project.live && (
          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm text-apple-accent hover:underline"
          >
            <HiExternalLink className="w-4 h-4" />
            Live Demo
          </a>
        )}
      </div>
    </Card>
  );
}
