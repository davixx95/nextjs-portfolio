import { describe, expect, it } from "vitest";
import experienceData from "./experience.json";
import projectsData from "./projects.json";
import skillsData from "./skills.json";
import metricsData from "./metrics.json";
import howIWorkData from "./how-i-work.json";
import profileData from "./profile.json";
import type {
  HowIWork,
  Metric,
  Profile,
  Project,
  SkillCategory,
  WorkExperience,
} from "@/types";

// JSON imports aren't checked against the interfaces at build time, so these
// tests are the guard rail for content edits.
const experiences = experienceData as WorkExperience[];
const projects = projectsData as Project[];
const skills = skillsData as SkillCategory[];
const metrics = metricsData as Metric[];
const howIWork = howIWorkData as HowIWork;
const profile = profileData as Profile;

const unique = (values: string[]) => new Set(values).size === values.length;

describe("site content", () => {
  it("has exactly one current role", () => {
    expect(experiences.filter((e) => e.isCurrent)).toHaveLength(1);
  });

  it("uses unique ids", () => {
    expect(unique(experiences.map((e) => e.id))).toBe(true);
    expect(unique(projects.map((p) => p.id))).toBe(true);
    expect(unique(metrics.map((m) => m.id))).toBe(true);
  });

  it("gives every skill a valid tier, with no duplicates", () => {
    const all = skills.flatMap((c) => c.skills);
    for (const skill of all) {
      expect(["core", "working", "familiar"]).toContain(skill.tier);
    }
    expect(unique(all.map((s) => s.name))).toBe(true);
  });

  it("only includes case-study fields that have content", () => {
    for (const project of projects) {
      for (const value of Object.values(project.caseStudy ?? {})) {
        expect(value.trim().length).toBeGreaterThan(0);
      }
    }
  });

  it("derives the years metric instead of hard-coding it", () => {
    const years = metrics.find((m) => m.id === "years");
    expect(years?.computed).toBe("yearsOfExperience");
  });

  it("has four principles and a loop that ends in CI and merge", () => {
    expect(howIWork.principles).toHaveLength(4);
    expect(howIWork.loop.at(-2)).toMatch(/CI/);
  });

  it("links to the canonical LinkedIn profile over https", () => {
    expect(profile.links.linkedin).toBe(
      "https://www.linkedin.com/in/davide-fedele/",
    );
    for (const url of [
      profile.links.github,
      profile.links.repo,
      ...projects.flatMap((p) => [p.githubUrl, p.liveUrl]).filter(Boolean),
    ]) {
      expect(url).toMatch(/^https:\/\//);
    }
  });
});
