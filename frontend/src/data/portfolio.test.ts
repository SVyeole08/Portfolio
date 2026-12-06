// Runtime validation coverage for portfolio identity and featured project links.
import { describe, expect, it } from "vitest";
import { projects, siteConfig } from "./portfolio";

describe("portfolio data", () => {
  it("provides the site identity and contact information", () => {
    expect(siteConfig.name).toBe("Sarvadnya Yeole");
    expect(siteConfig.email).toContain("@");
    expect(siteConfig.resumePath).toMatch(/^\/.+\.pdf$/);
  });

  it("provides featured projects with usable destinations", () => {
    const featuredProjects = projects.filter((project) => project.featured);

    expect(featuredProjects.length).toBeGreaterThan(0);
    for (const project of featuredProjects) {
      expect(project.title).not.toBe("");
      expect(project.github).toMatch(/^https:\/\//);
      expect(project.demo).toMatch(/^https:\/\//);
    }
  });
});
