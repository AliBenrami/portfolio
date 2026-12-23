import { render, screen } from "@testing-library/react";
import ProjectCard from "@/components/ProjectCard";
import { projects, type Project } from "@/data/projects";

describe("ProjectCard", () => {
  it("renders a case study, status, and real external links", () => {
    const project = projects.find((p) => p.id === "cyberdrive")!;
    render(<ProjectCard project={project} />);
    expect(screen.getByRole("heading", { name: "Cyberdrive" })).toBeInTheDocument();
    expect(screen.getByText("Prototype")).toBeInTheDocument();
    expect(screen.getByText("Engineering details").closest("details")).toBeInTheDocument();
    expect(screen.getByText(project.study!.architecture)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Devpost" })).toHaveAttribute("href", project.devpost);
    expect(screen.getByRole("link", { name: "Code" })).toHaveAttribute("rel", "noopener noreferrer");
  });

  it("does not render placeholder links for in-development projects", () => {
    const project: Project = {
      id: "unpublished-prototype",
      title: "Unpublished prototype",
      description: "A work in progress.",
      tags: ["Python"],
      status: "In development",
      featured: false,
    };
    render(<ProjectCard project={project} />);
    expect(screen.getByText("In development")).toBeInTheDocument();
    expect(screen.queryByRole("link")).not.toBeInTheDocument();
    expect(screen.queryByText("Engineering details")).not.toBeInTheDocument();
  });
});
