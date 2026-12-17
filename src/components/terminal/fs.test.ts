import { describe, expect, it } from "vitest";
import experienceData from "@/data/experience.json";
import projectsData from "@/data/projects.json";
import howIWorkData from "@/data/how-i-work.json";
import { buildFs, formatPath, getNode, resolvePath, slugify } from "./fs";

const fs = buildFs();

const read = (path: string) => {
  const node = getNode(fs, resolvePath([], path));
  if (!node || node.type !== "file") throw new Error(`no file at ${path}`);
  return node.content;
};

describe("terminal filesystem", () => {
  it("has a file for every experience entry and project", () => {
    for (const e of experienceData) {
      expect(read(`experience/${slugify(e.company)}.md`)).toContain(e.company);
    }
    for (const p of projectsData) {
      expect(read(`projects/${slugify(p.title)}.md`)).toContain(p.title);
    }
  });

  it("renders case studies into project files", () => {
    const gleater = projectsData.find((p) => p.id === "gleater")!;
    const content = read(`projects/${slugify(gleater.title)}.md`);
    expect(content).toContain("## Problem");
    expect(content).toContain(gleater.caseStudy!.approach);
  });

  it("builds how-i-work.md from the same data as the page", () => {
    const content = read("how-i-work.md");
    for (const principle of howIWorkData.principles) {
      expect(content).toContain(principle.title);
    }
  });

  it("fills in years of experience in about.md", () => {
    const about = read("about.md");
    expect(about).not.toContain("{years}");
    expect(about).toMatch(/\d+\+ years/);
  });
});

describe("resolvePath", () => {
  it("resolves relative, home and absolute paths", () => {
    expect(resolvePath(["projects"], "../skills")).toEqual(["skills"]);
    expect(resolvePath(["projects"], "~")).toEqual([]);
    expect(resolvePath([], "/home/davide/experience")).toEqual(["experience"]);
  });

  it("never climbs above home", () => {
    expect(resolvePath([], "../../..")).toEqual([]);
    expect(formatPath(resolvePath(["a"], "../.."))).toBe("~");
  });
});
