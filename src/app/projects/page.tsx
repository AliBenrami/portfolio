import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import ProjectCard from "@/components/ProjectCard";
import Button from "@/components/Button";
import { featuredProjects, additionalProjects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Projects | Ali Benrami",
  description: "Selected projects in backend engineering, infrastructure, applied AI, and embedded systems.",
};

export default function ProjectsPage() {
  return (
    <>
      <PageHeader title="Projects" subtitle="Backend systems, applied AI, and connected devices." />

      <section className="pb-20 px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="mb-6 text-2xl font-semibold">Featured engineering projects</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
          <h2 className="mt-14 mb-6 text-2xl font-semibold">Additional projects</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {additionalProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </section>

      <section className="pb-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-apple-text-secondary">
            Want to see more? Check out my GitHub for additional projects.
          </p>
          <div className="mt-6">
            <Button href="https://github.com/AliBenrami" external>
              View GitHub Profile
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
