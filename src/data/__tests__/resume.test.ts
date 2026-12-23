import {
  personalInfo,
  highlights,
  experiences,
  skills,
  featuredSkills,
} from "@/data/resume";

describe("resume data", () => {
  it("has non-empty personal info", () => {
    expect(personalInfo.name.trim().length).toBeGreaterThan(0);
    expect(personalInfo.title.trim().length).toBeGreaterThan(0);
    expect(personalInfo.contactLinks.length).toBeGreaterThan(0);
  });

  it("has non-empty sections", () => {
    expect(highlights.length).toBeGreaterThan(0);
    expect(experiences.length).toBeGreaterThan(0);
    expect(skills.languages.length).toBeGreaterThan(0);
    expect(skills.frameworks.length).toBeGreaterThan(0);
    expect(skills.tools.length).toBeGreaterThan(0);
    expect(featuredSkills.length).toBeGreaterThan(0);
  });
});

describe("current career information", () => {
  it("distinguishes incoming employment from completed internship and mentorship", () => {
    expect(experiences.find((e) => e.role === "Incoming Specialist Programmer")?.duration).toBe("Incoming");
    expect(experiences.find((e) => e.role === "Software Engineering Intern")?.duration).toBe("Summer 2026");
    expect(experiences.find((e) => e.role === "Director")?.duration).toBe("Fall 2026");
    expect(personalInfo.summary).toContain("May 2027");
    expect(experiences.find((e) => e.company.includes("Kori"))?.description.join(" ")).toContain("Best Use of Gemini API by MLH");
    expect(highlights.some((h) => h.label.includes("MLH API Award"))).toBe(true);
    expect(experiences.some((e) => e.company.includes("Fundthesis"))).toBe(true);
  });
});
