import { featuredProjects, projects } from "@/data/projects";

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

  it("curates exactly the four strongest public projects", () => {
    expect(featuredProjects.map(({ id }) => id)).toEqual([
      "cyberdrive", "nmc3", "kori", "asktemoc",
    ]);
    expect(featuredProjects).toEqual(projects);
    expect(projects.every((project) => !!project.github || !!project.devpost)).toBe(true);
  });

  it("uses precise award wording and the current AskTemoc repository stack", () => {
    const kori = projects.find((project) => project.id === "kori");
    expect(kori?.description).toContain("Best Use of Gemini API by MLH");
    expect(kori?.devpost).toBe("https://devpost.com/software/kori");
    const asktemoc = projects.find((project) => project.id === "asktemoc");
    expect(asktemoc?.tags).toContain("ChromaDB");
    expect(asktemoc?.tags).not.toContain("Pinecone");
    expect(asktemoc?.github).toBe("https://github.com/davis118/AskTemoc_Backend");
  });
});
