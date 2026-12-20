import { render, screen } from "@testing-library/react";
import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/data/projects";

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
    const project = projects.find((p) => p.id === "adaptive-calendar")!;
    render(<ProjectCard project={project} />);
    expect(screen.getByText("In development")).toBeInTheDocument();
    expect(screen.queryByRole("link")).not.toBeInTheDocument();
    expect(screen.queryByText("Engineering details")).not.toBeInTheDocument();
  });
});
