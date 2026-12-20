import { additionalProjects, featuredProjects, projects } from "@/data/projects";

describe("projects data", () => {
  it("has unique URL-safe project IDs and complete content", () => {
    expect(new Set(projects.map(({ id }) => id)).size).toBe(projects.length);
    for (const project of projects) {
      expect(project.id).toMatch(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
      expect(project.title.trim()).not.toBe("");
      expect(project.description.trim()).not.toBe("");
      expect(project.tags.length).toBeGreaterThan(0);
      expect(project.tags.every((tag) => tag.trim())).toBe(true);
      for (const link of [project.github, project.devpost, project.live]) {
        if (link) expect(new URL(link).protocol).toBe("https:");
      }
      if (project.study) {
        expect(Object.values(project.study).every((field) => field.trim())).toBe(true);
      }
    }
  });

  it("features the core engineering work and keeps older work separate", () => {
    expect(featuredProjects.map(({ id }) => id)).toEqual(expect.arrayContaining([
      "robotics-internship", "cyberdrive", "nmc3", "kori", "asktemoc", "fundthesis", "adaptive-calendar",
    ]));
    expect(additionalProjects.length).toBeGreaterThan(0);
    expect([...featuredProjects, ...additionalProjects]).toHaveLength(projects.length);
    expect(additionalProjects.every((p) => !p.featured)).toBe(true);
  });

  it("labels unfinished work and avoids exposing private internship links", () => {
    expect(projects.find((p) => p.id === "adaptive-calendar")?.status).toBe("In development");
    const internship = projects.find((p) => p.id === "robotics-internship");
    expect(internship?.github).toBeUndefined();
    expect(internship?.live).toBeUndefined();
    expect(internship?.devpost).toBeUndefined();
  });
});
